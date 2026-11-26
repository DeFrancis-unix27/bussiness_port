import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowRightIcon,
  CheckIcon,
  ExternalLinkIcon,
  MapPinIcon,
} from "@/components/icons";
import SocialLinks from "@/components/social-links";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { siteConfig } from "@/config";
import { aboutSkills, processSteps } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "I'm Francis Prevail David, a freelance web developer in Anambra. I build websites for business owners — the kind that opens on a phone and makes it easy to get in touch.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About me"
        title="I'm Francis. I build websites for people running real businesses."
        description="You'll deal with me, not an account manager. We talk, I build, and you check it on your phone before it goes live."
        aside={
          <div className="rounded-4xl border border-ink-900/10 bg-white/80 p-6 shadow-soft sm:p-8">
            <div className="flex items-center gap-4">
              <span className="grid h-16 w-16 place-items-center rounded-3xl bg-accent-600 font-display text-2xl font-semibold text-ink-950">
                FD
              </span>
              <div>
                <p className="font-display text-xl font-semibold text-ink-950">
                  {siteConfig.ownerName}
                </p>
                <p className="text-sm text-ink-600">{siteConfig.role}</p>
              </div>
            </div>
            <div className="mt-6 space-y-3 border-t border-ink-900/10 pt-5 text-sm text-ink-700">
              <p className="flex items-center gap-2">
                <MapPinIcon className="h-4 w-4 text-brand-600" />
                Based in {siteConfig.location}
              </p>
              <p className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-brand-600" />
                Works with businesses across Nigeria
              </p>
              <p className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-brand-600" />
                You talk to me directly
              </p>
            </div>
            <a
              href={siteConfig.developerPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary mt-6 w-full"
            >
              See my technical portfolio
              <ExternalLinkIcon className="h-4 w-4" />
            </a>
          </div>
        }
      />

      <section className="section-space">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading
            eyebrow="Why I do this"
            title="A good website should make life easier for you and your customer."
          />
          <div className="prose-copy max-w-2xl text-base leading-7 text-ink-700">
            <p>
              I&apos;m Francis, a web developer in Anambra. Most business owners
              don&apos;t need a big website. They need a page that loads on a
              phone, says what they do, and makes it easy to send a message.
            </p>
            <p>
              That&apos;s the work I do. I keep the pages light and put WhatsApp
              and the phone number where people actually look for them. If a
              page doesn&apos;t help a customer decide something, I&apos;d rather
              cut it.
            </p>
            <p>
              You deal with me from the first message to launch. No account
              manager, no handover to someone you&apos;ve never spoken to. If
              something is unclear, ask.
            </p>
            <p>
              The projects on this site are my own builds, not client work. Most
              have a live link and a public repo you can open. I&apos;d rather
              show you the thing than describe it.
            </p>
            <a
              href={siteConfig.developerPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link inline-flex items-center gap-1.5"
            >
              Visit my developer portfolio
              <ExternalLinkIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="section-space border-y border-ink-900/10 bg-paper-100/70">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading
            eyebrow="Skills"
            title="The tools I use to build the site."
            description="You don't need to know these names. They're here for anyone who wants to check how the site is put together."
          />
          <ul className="flex flex-wrap gap-2">
            {aboutSkills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-ink-900/10 bg-white px-4 py-2 text-sm font-semibold text-ink-700"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading
            eyebrow="Find me"
            title="My public accounts."
            description="No invented testimonials or client logos. These are the accounts I actually use, plus my developer portfolio."
          />
          <div>
            <SocialLinks />
            <p className="mt-4 max-w-xl text-xs leading-5 text-ink-500">
              The Vercel and Render links open private project dashboards, so
              those services may ask you to sign in. The live project links on
              the Projects page are public and need no account.
            </p>
          </div>
        </div>
      </section>

      <section className="section-space border-y border-ink-900/10 bg-paper-100/70">
        <div className="container-page">
          <SectionHeading
            eyebrow="How I work"
            title="How the work actually goes."
            description="You'll know the next step before we take it. If something is unclear, ask me."
          />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <li
                key={step.number}
                className="rounded-3xl border border-ink-900/10 bg-white/70 p-6"
              >
                <span className="font-display text-3xl font-semibold text-brand-600">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink-950">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-600">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="rounded-4xl border border-accent-200 bg-accent-50 p-6 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
                Want to see the technical side?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-ink-700">
                My developer portfolio is a separate site. It&apos;s where the
                code and the technical side live.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={siteConfig.developerPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Technical portfolio
                <ExternalLinkIcon className="h-4 w-4" />
              </a>
              <Link href="/contact" className="btn-primary">
                Work with me
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Have a business website in mind?"
        description="Message me on WhatsApp. Tell me what the business does and I'll tell you what I'd build, and what it would cost."
      />
    </>
  );
}
