export const feedSources = [
  {
    id: "techcabal",
    name: "TechCabal",
    url: "https://techcabal.com/feed/",
    siteUrl: "https://techcabal.com",
  },
  {
    id: "techpoint",
    name: "Techpoint Africa",
    url: "https://techpoint.africa/feed/",
    siteUrl: "https://techpoint.africa",
  },
  {
    id: "techcrunch",
    name: "TechCrunch",
    url: "https://techcrunch.com/feed/",
    siteUrl: "https://techcrunch.com",
  },
  {
    id: "techcity",
    name: "TechCity NG",
    url: "https://www.techcityng.com/feed/",
    siteUrl: "https://www.techcityng.com",
  },
] as const;

export type FeedSource = (typeof feedSources)[number];
export type FeedSourceId = FeedSource["id"];

export type FeedItem = {
  id: string;
  title: string;
  url: string;
  sourceId: FeedSourceId;
  sourceName: string;
  publishedAt: string;
};

const REVALIDATE_SECONDS = 300;
const REQUEST_TIMEOUT_MS = 15_000;
const MAX_AGE_DAYS = 30;
const MAX_ITEMS = 15;

function safeCodePoint(code: number): string {
  try {
    return String.fromCodePoint(code);
  } catch {
    return "";
  }
}

const namedEntities: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  hellip: "…",
  mdash: "—",
  ndash: "–",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
};

function decodeEntities(value: string): string {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) =>
      safeCodePoint(Number.parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_, decimal: string) =>
      safeCodePoint(Number.parseInt(decimal, 10)),
    )
    .replace(/&([a-z]+);/gi, (match, name: string) => {
      return namedEntities[name.toLowerCase()] ?? match;
    });
}

function clean(value: string): string {
  const withoutCdata = value.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
  return decodeEntities(withoutCdata.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function extractTag(block: string, tag: string): string | null {
  const pattern = new RegExp(
    `<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`,
    "i",
  );
  const match = block.match(pattern);
  if (!match) {
    return null;
  }

  const value = clean(match[1]);
  return value.length > 0 ? value : null;
}

function extractLink(block: string): string | null {
  const textLink = extractTag(block, "link");
  if (textLink && /^https?:\/\//i.test(textLink)) {
    return textLink;
  }

  const hrefMatch = block.match(
    /<link\b[^>]*\bhref=["']([^"']+)["'][^>]*>/i,
  );
  if (hrefMatch && /^https?:\/\//i.test(hrefMatch[1])) {
    return hrefMatch[1];
  }

  for (const tag of ["guid", "id"]) {
    const value = extractTag(block, tag);
    if (value && /^https?:\/\//i.test(value)) {
      return value;
    }
  }

  return null;
}

function extractDate(block: string): string | null {
  for (const tag of ["pubDate", "published", "updated", "dc:date"]) {
    const value = extractTag(block, tag);
    if (!value) {
      continue;
    }

    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) {
      return date.toISOString();
    }
  }

  return null;
}

function parseBlocks(
  xml: string,
  pattern: RegExp,
  source: FeedSource,
): FeedItem[] {
  const items: FeedItem[] = [];
  const cutoff = Date.now() - MAX_AGE_DAYS * 24 * 60 * 60 * 1000;

  for (const match of xml.matchAll(pattern)) {
    const block = match[1];
    const title = extractTag(block, "title");
    const url = extractLink(block);
    const publishedAt = extractDate(block);

    if (!title || title.length < 3 || !url || !publishedAt) {
      continue;
    }

    if (Date.parse(publishedAt) < cutoff) {
      continue;
    }

    items.push({
      id: `${source.id}-${url}`,
      title,
      url,
      sourceId: source.id,
      sourceName: source.name,
      publishedAt,
    });
  }

  return items;
}

function parseFeed(xml: string, source: FeedSource): FeedItem[] {
  const rssItems = parseBlocks(xml, /<item\b[^>]*>([\s\S]*?)<\/item>/gi, source);
  if (rssItems.length > 0) {
    return rssItems;
  }

  return parseBlocks(xml, /<entry\b[^>]*>([\s\S]*?)<\/entry>/gi, source);
}

async function fetchSource(source: FeedSource): Promise<FeedItem[]> {
  try {
    const response = await fetch(source.url, {
      headers: {
        Accept:
          "application/rss+xml, application/xml;q=0.9, text/xml;q=0.8, */*;q=0.5",
        "User-Agent":
          "Mozilla/5.0 (compatible; FrancisPrevailDavidSite/1.0; +https://francis-business-site.vercel.app)",
      },
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (!response.ok) {
      console.error(
        `Feed ${source.name} failed with status ${response.status}`,
      );
      return [];
    }

    const xml = await response.text();
    return parseFeed(xml, source);
  } catch (error) {
    console.error(`Feed ${source.name} could not be loaded`, error);
    return [];
  }
}

export async function getFeedItems(): Promise<FeedItem[]> {
  const results = await Promise.all(feedSources.map(fetchSource));
  const merged = results.flat();
  const seen = new Set<string>();
  const unique: FeedItem[] = [];

  for (const item of merged) {
    const key = item.url.replace(/#.*$/, "").replace(/\/$/, "");
    if (seen.has(key)) {
      continue;
    }

    seen.add(key);
    unique.push(item);
  }

  return unique
    .sort(
      (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
    )
    .slice(0, MAX_ITEMS);
}
