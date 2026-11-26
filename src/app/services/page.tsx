import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowRightIcon,
  CheckIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { services } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Business websites, WhatsApp ordering, fixes and speed work for Nigerian businesses — what I do, in plain words.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="What I can build for your business."
        description="Pick the one that sounds closest. If you're not sure, message me and describe the problem — I'll tell you what I'd do, even if it isn't a job for me."
        aside={
          <div className="rounded-4xl border border-ink-900/10 bg-white/80 p-6 shadow-soft sm:p-8">
            <p className="eyebrow">Quick links</p>
            <ul className="mt-4 space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`#${service.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-ink-900/10 bg-paper-50 px-4 py-3 text-sm font-bold text-ink-800 transition hover:border-brand-300 hover:bg-white hover:text-brand-800"
                  >
                    {service.title}
                    <ArrowRightIcon className="h-4 w-4 shrink-0 text-ink-500 transition group-hover:translate-x-0.5 group-hover:text-brand-700" />
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={buildWhatsAppUrl(
                "Hello Francis, I'm not sure which service I need. Can you help me choose?",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-5 w-full"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Ask me which one fits
            </a>
          </div>
        }
      />

      <section className="section-space">
        <div className="container-page space-y-8 lg:space-y-12">
          {services.map((service, index) => (
            <article
              key={service.slug}
              id={service.slug}
              className="scroll-mt-28 rounded-4xl border border-ink-900/10 bg-white/75 p-6 shadow-card sm:p-8 lg:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:gap-12">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-accent-50 font-display text-sm font-semibold text-accent-800 ring-1 ring-accent-200">
                      0{index + 1}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-ink-500">
                      Service
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-ink-950 sm:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-base leading-7 text-ink-700">
                    {service.description}
                  </p>

                  <div className="mt-6 rounded-2xl bg-paper-100/80 p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-700">
                      Who it is for
                    </p>
                    <p className="mt-2 text-sm leading-6 text-ink-700">
                      {service.forWho}
                    </p>
                  </div>

                  <a
                    href={buildWhatsAppUrl(
                      `Hello Francis, I'm interested in ${service.title}. Can we talk about my business?`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary mt-6"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Talk about this
                  </a>
                </div>

                <div className="rounded-3xl border border-ink-900/10 bg-paper-50 p-6 sm:p-7">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink-950">
                    What you get
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {service.whatYouGet.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-6 text-ink-700"
                      >
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-space border-y border-ink-900/10 bg-paper-100/70">
        <div className="container-page grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading
            eyebrow="Working together"
            title="You don't need to know the technical words."
            description="Tell me what your business does and what you want a customer to do on the site. I'll handle the rest and explain it without jargon."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: "We start with a conversation",
                text: "Tell me what the business does, who calls you, and what you wish the website would take off your plate.",
              },
              {
                title: "You get a plan and a price",
                text: "You'll see the pages and features before I start, with a price attached. No surprises halfway.",
              },
              {
                title: "I build, you watch",
                text: "You can look at the site as it comes together and say when something feels off. Cheaper now than after launch.",
              },
              {
                title: "We launch and you take over",
                text: "We go through it on your phone. Then it goes live, and I show you how to change what you need to change.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-ink-900/10 bg-white/70 p-5"
              >
                <h3 className="font-display text-lg font-semibold text-ink-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Tell me what your business needs."
        description="A short WhatsApp message is enough. Tell me what you do and what isn't working, and I'll tell you what I can build."
      />
    </>
  );
}