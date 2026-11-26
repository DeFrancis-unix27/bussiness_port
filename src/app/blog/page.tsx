import type { Metadata } from "next";

import { ArrowRightIcon, ExternalLinkIcon, RssIcon } from "@/components/icons";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { feedSources, getFeedItems } from "@/lib/feeds";
import { formatFeedDate } from "@/lib/utils";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "A live feed of technology and business headlines from TechCabal, Techpoint Africa, TechCrunch and TechCity NG. Headlines and links only.",
  alternates: {
    canonical: "/blog",
  },
};

export default async function BlogPage() {
  const items = await getFeedItems();

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="What I'm reading."
        description="A live feed from four tech and business publishers. I don't copy their articles — every headline links back to the original."
        aside={
          <div className="rounded-4xl border border-ink-900/10 bg-white/80 p-6 shadow-soft sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-200">
                <RssIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-lg font-semibold text-ink-950">
                  Sources
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
                  Refreshed every five minutes
                </p>
              </div>
            </div>

            <ul className="mt-5 flex flex-wrap gap-2">
              {feedSources.map((source) => (
                <li key={source.id}>
                  <a
                    href={source.siteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[2.5rem] items-center gap-1.5 rounded-full border border-ink-900/12 bg-white px-4 py-2 text-sm font-semibold text-ink-800 transition hover:-translate-y-0.5 hover:border-brand-400 hover:bg-brand-50 hover:text-brand-900"
                  >
                    {source.name}
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-5 border-t border-ink-900/10 pt-4 text-xs leading-5 text-ink-500">
              Headlines come from the publishers&apos; own public RSS feeds. If
              a feed is unavailable, the rest of the page still loads.
            </p>
          </div>
        }
      />

      <section className="section-space">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Latest"
              title="Recent headlines."
              description="Newest first, from the last 30 days. I don't rewrite or republish any of it."
            />
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
              {items.length} {items.length === 1 ? "headline" : "headlines"}
            </p>
          </div>

          {items.length > 0 ? (
            <ul className="mt-10 divide-y divide-ink-900/10 overflow-hidden rounded-4xl border border-ink-900/10 bg-white/70">
              {items.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-3 p-5 transition hover:bg-accent-50/60 sm:flex-row sm:items-center sm:justify-between sm:p-6"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-accent-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-accent-800 ring-1 ring-inset ring-accent-200">
                          {item.sourceName}
                        </span>
                        <time
                          dateTime={item.publishedAt}
                          className="text-xs font-semibold text-ink-500"
                        >
                          {formatFeedDate(item.publishedAt)}
                        </time>
                      </div>
                      <h2 className="mt-2 font-display text-lg font-semibold leading-snug tracking-tight text-ink-950 group-hover:text-brand-800 sm:text-xl">
                        {item.title}
                      </h2>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-brand-700">
                      Read on {item.sourceName}
                      <ExternalLinkIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-10 rounded-4xl border border-dashed border-ink-900/15 bg-white/60 p-8 text-center sm:p-12">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-200">
                <RssIcon className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight text-ink-950">
                No headlines came through this time.
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-ink-700">
                The feeds may be slow or down. You can still open any source
                directly from the list below.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {feedSources.map((source) => (
                  <a
                    key={source.id}
                    href={source.siteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink-900/15 bg-white px-4 py-2 text-sm font-semibold text-ink-800 transition hover:border-brand-400 hover:text-brand-900"
                  >
                    {source.name}
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <CtaBand
        title="Building something in tech?"
        description="If you need a website for a business, a product or an idea, message me on WhatsApp and tell me what you're working on."
      />
    </>
  );
}
