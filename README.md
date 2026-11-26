# Francis Prevail David — Business Website

A business-facing website for **Francis Prevail David**, a freelance web developer in Anambra, Nigeria. It is built for business owners who arrive from WhatsApp, mostly on a phone.

This is **not** the developer portfolio. The portfolio stays at <https://francisdave.vercel.app>.

The site has **no backend**. There is no database, ORM, auth, admin UI, API route, server action or third-party form service. Everything is static content, public data fetched at build/revalidation time, or a link that opens WhatsApp.

## Stack

- Next.js App Router (Next 16)
- TypeScript in strict mode
- Tailwind CSS
- zod (browser-side form validation only)
- Deploy target: Vercel

## Run it locally

```bash
cd francis-business-site
npm install
npm run dev
```

Open <http://localhost:3000>.

Useful checks:

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in what you need. Never commit `.env.local` or any secret.

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | No | `2347043118841` | WhatsApp number in international format, digits only. |
| `NEXT_PUBLIC_SITE_URL` | For production SEO | `https://francis-business-site.vercel.app` | Public site URL used for metadata, sitemap, robots and JSON-LD. |
| `NEXT_PUBLIC_DEV_PORTFOLIO_URL` | No | `https://francisdave.vercel.app` | Developer portfolio link. |
| `IMAGE_HOSTS` | Only if images use another host | `res.cloudinary.com` | Comma-separated hostnames allowed by `next/image`. |

`NEXT_PUBLIC_*` variables are visible in the browser. Do not put secrets in them.

## Where to edit things

| What | File |
| --- | --- |
| Name, phone, email, WhatsApp, site URL, social URLs, pricing fallback | `src/config.ts` |
| Curated projects, descriptions, notes, featured flags | `src/content/projects.ts` |
| Social links and their labels | `src/content/socials.ts` |
| Pricing cards | `src/content/pricing.ts` |
| Services, audiences, process, FAQ, skills | `src/lib/content.ts` |
| RSS feed sources and parsing | `src/lib/feeds.ts` |
| GitHub stats lookup | `src/lib/github.ts` |
| Things to confirm before launch | `CONTENT_TODO.md` |

## How the dynamic parts work

### Projects

The five projects in `src/content/projects.ts` are **curated by hand** and built at deploy time with `generateStaticParams`. They are all labelled `kind: "personal"`.

- Each project links to a live deployment. Most also link to a public GitHub repository; De Vibes Venture links to its live site only.
- Project detail pages are static. An unknown slug returns the 404 page (`dynamicParams = false`).
- Project images use real screenshots in `public/images/projects/`. If an image is missing, a gradient fallback with the project name is shown.
- Nothing is fetched from a backend, and no project, metric or claim is generated at runtime.

### Blog

`/blog` merges headlines from four public RSS feeds:

- TechCabal — <https://techcabal.com/feed/>
- Techpoint Africa — <https://techpoint.africa/feed/>
- TechCrunch — <https://techcrunch.com/feed/>
- TechCity NG — <https://www.techcityng.com/feed/>

Behaviour:

- The page is revalidated every 5 minutes (`revalidate = 300`).
- Each source is fetched in its own `try/catch`, so one failing feed cannot break the page.
- Only the headline, source name, date and outbound link are shown. Article text is never copied.
- Items are deduplicated, limited to the newest 15 from the last 30 days, and sorted newest first.
- If no items load, the page shows an empty state with direct links to each publisher.

Technext was intentionally excluded because its feed returned HTTP 403.

### GitHub proof

`src/lib/github.ts` reads the public GitHub profile for `DeFrancis-unix27`:

- Public repository count
- Follower count

The request is revalidated hourly. If GitHub is unavailable or rate-limits the request, the proof section shows `—` instead of inventing a number. The section also lists the public social accounts and the live deployments on the site.

### Social links

`src/components/social-links.tsx` renders every link as a pill chip with an inline SVG icon. Links are defined once in `src/content/socials.ts`.

The Vercel and Render chips point to **private project dashboards**. Visitors may be asked to sign in, and the site says so next to the chips. The public project deployments need no account.

## Motion and visual effects

The animations are genuine components from [React Bits](https://reactbits.dev), vendored into `src/components/reactbits/` from the official registry (`https://reactbits.dev/r/<Name>-TS-TW.json`). They are not local imitations. Two small compatibility patches are applied and noted in the files: `CountUp` renders its end value in server HTML, and `SpotlightCard` leaves surface styling to the site's `.card` class.

| Component | Used for |
| --- | --- |
| `FluxLines` | Animated line background in the home hero, page heroes and dark CTA band |
| `SplitText` | Word-by-word headline reveal |
| `ShinyText` | Animated gradient eyebrow text |
| `LogoLoop` | Scrolling strip of business types on the home page |
| `SpotlightCard` | Pointer-following highlight on project and pricing cards |
| `CountUp` | Proof stats that count up when scrolled into view |
| `TiltedCard` | Subtle 3D tilt on the home hero mockup |
| `ScrollReveal` | Section headings that settle into place on scroll |
| `StarBorder` | Animated border on the primary WhatsApp CTA |
| `ClickSpark` | Small pointer spark on click across the site |

Dependencies: `gsap`, `@gsap/react` and `motion`. Every effect honours `prefers-reduced-motion: reduce`, and the proof numbers render their real value without JavaScript. A `<noscript>` rule keeps `SplitText` headings visible when scripting is off.

## Colour palette

| Token | Hex | Used for |
| --- | --- | --- |
| `ink-950` | `#0F2A4A` | Headings, logo mark, dark sections |
| `accent-600` | `#FF7A1A` | Buttons, highlights and primary CTAs |
| `brand-500` | `#2D7FF9` | Links, icons and supporting accents |
| `paper-50` | cool off-white | Page backgrounds and cards |

The light theme is intentional. The palette is defined in `tailwind.config.ts` and consumed through semantic classes rather than raw hex values in components.

## Form behaviour

### Contact form

The contact form is entirely browser-side:

1. zod validates the fields in the browser.
2. If valid, the page opens `wa.me` with the details pre-filled.
3. It then shows a panel saying nothing has been sent yet, plus a fallback button.

It **never fakes success** and never posts to a server. The message is only delivered when the visitor presses send inside WhatsApp.

### Demo forms

The fictional hospital, school and motor parts forms validate in the browser and then show a locally generated reference number (`APT-####`, `ADM-####` or `PRT-####`).

- Every confirmation states that it is a **concept demo**.
- Nothing is booked, ordered, sent or stored.
- A reset button lets the visitor try the form again.

## Content rules

These rules are deliberate. Keep them when editing:

- No invented clients, testimonials, reviews, statistics, results, awards or project claims.
- Every published project is labelled as a personal project, not client work.
- The proof section shows only public, checkable links and live GitHub numbers.
- Missing GitHub numbers render as `—`, never as a made-up figure.
- The fictional concept demos are clearly labelled and marked `noindex`.
- Turnaround time, payment terms and support scope are not published until confirmed. See `CONTENT_TODO.md`.
- Project descriptions are rendered as plain text paragraphs. Raw HTML is never injected.

## SEO and quality

- Per-page metadata with canonical URLs.
- Open Graph and Twitter cards.
- `next/og` Open Graph image at `/opengraph-image`.
- `sitemap.xml` includes static pages, `/blog` and every project slug.
- `robots.txt`, favicon at `/icon.svg` and a custom 404 page.
- JSON-LD for a local web-design service in Anambra, Nigeria, with public `sameAs` profiles.
- Light theme only, keyboard focus styles, labelled fields and accessible contrast.
- Mobile-first layout and a floating WhatsApp button.

Concept demo pages are marked `noindex` so fictional businesses do not compete with real ones in search.

## Deploy to Vercel

### Option 1: Vercel dashboard

1. Push this folder to a Git repository.
2. Import the repository in Vercel.
3. Framework preset: Next.js.
4. Build command: `npm run build`.
5. Add the environment variables from `.env.example`.
6. Deploy.

### Option 2: Vercel CLI

```bash
cd francis-business-site
npx vercel
npx vercel --prod
```

Add environment variables in the Vercel dashboard or with:

```bash
npx vercel env add NEXT_PUBLIC_SITE_URL production
npx vercel env add NEXT_PUBLIC_WHATSAPP_NUMBER production
npx vercel env add NEXT_PUBLIC_DEV_PORTFOLIO_URL production
```

After the first deployment, set `NEXT_PUBLIC_SITE_URL` to the real URL and redeploy so metadata and the sitemap use the correct domain.

## Project structure

```text
src/
  app/
    page.tsx                 Home
    services/page.tsx        Services
    projects/page.tsx        Project grid
    projects/[slug]/page.tsx Static project detail and 404
    blog/page.tsx            Live RSS headlines
    demos/                   Concept demo index
    demos/hospital/          Fictional hospital demo
    demos/school/            Fictional school demo
    demos/auto-parts/        Fictional motor parts demo
    demos/restaurant/        Fictional restaurant demo
    demos/law-firm/          Fictional law firm demo
    about/page.tsx           About
    contact/page.tsx         Contact
    opengraph-image.tsx      next/og image
    sitemap.ts, robots.ts
    not-found.tsx, error.tsx
  components/                UI, forms and shared layout
    reactbits/               Vendored React Bits components
  content/
    projects.ts              Curated personal projects
    socials.ts               Public social links
    pricing.ts               Pricing cards
  lib/
    feeds.ts                 RSS sources, parser and merge logic
    github.ts                Public GitHub stats
    schemas.ts               zod schemas (browser validation)
    content.ts               Static copy
  config.ts                  Business details
```

## Testing checklist

Run through these before launch:

1. `npm run lint`
2. `npm run typecheck`
3. `npm run build`
4. Every project detail page loads from its static slug.
5. An unknown project slug returns 404.
6. `/blog` shows headlines, or the empty state if the feeds are down.
7. Source chips open the correct publisher sites.
8. Contact form blocks invalid input and focuses the first bad field.
9. Contact form with valid input opens WhatsApp with the message pre-filled and shows the “nothing sent yet” panel.
10. Hospital, school and motor parts demo forms show a simulated reference and the concept-demo note.
11. Social chips open the correct profiles; the Vercel chip explains the sign-in caveat.
12. GitHub numbers appear, or show `—` when the API is unavailable.
13. Check the phone layout, keyboard focus and WhatsApp links.
14. Turn on reduced motion in your OS and confirm headlines, stats and the logo loop still render without animation.
