import type { Metadata } from "next";

import ContactForm from "@/components/contact-form";
import {
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/icons";
import SocialLinks from "@/components/social-links";
import { PageHero, SectionHeading } from "@/components/ui";
import { siteConfig } from "@/config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { formatPhone } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell me what your business does and what you need. Message me on WhatsApp, call, or use the form — it opens WhatsApp with your details ready.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell me what's going on. I'll reply myself."
        description="You don't need a long brief. Tell me what your business does, what you want the website to help with, and how to reach you. Two or three lines is enough."
        aside={
          <div className="rounded-4xl bg-ink-950 p-6 text-white shadow-soft sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-300">
              Fastest way to reach me
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold leading-tight">
              Send me a WhatsApp message.
            </h2>
            <p className="mt-3 text-sm leading-6 text-paper-200/75">
              A short message is enough. I&apos;ll ask for anything else I need.
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6 w-full bg-accent-500 hover:bg-accent-400"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chat on WhatsApp
            </a>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
              <a
                href={`tel:${siteConfig.phoneInternational}`}
                className="flex items-center gap-3 text-paper-200/80 transition hover:text-white"
              >
                <PhoneIcon className="h-4 w-4 text-accent-300" />
                {formatPhone(siteConfig.phone)}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 break-all text-paper-200/80 transition hover:text-white"
              >
                <MailIcon className="h-4 w-4 shrink-0 text-accent-300" />
                {siteConfig.email}
              </a>
              <p className="flex items-center gap-3 text-paper-200/80">
                <MapPinIcon className="h-4 w-4 text-accent-300" />
                {siteConfig.location}
              </p>
            </div>
          </div>
        }
      />

      <section className="section-space">
        <div className="container-page grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Send a message"
              title="A few details, then WhatsApp."
              description="The form checks your details in your browser and opens WhatsApp with the message already written. Nothing is sent until you press send there. There's no inbox on this site."
            />

            <div className="mt-8 space-y-3">
              <a
                href={`tel:${siteConfig.phoneInternational}`}
                className="card flex items-center gap-4 p-4 transition hover:border-accent-300 hover:bg-white"
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-200">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-ink-500">
                    Call me
                  </span>
                  <span className="mt-0.5 block text-base font-bold text-ink-950">
                    {formatPhone(siteConfig.phone)}
                  </span>
                </span>
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="card flex items-center gap-4 p-4 transition hover:border-accent-300 hover:bg-white"
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-200">
                  <MailIcon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-ink-500">
                    Email
                  </span>
                  <span className="mt-0.5 block break-all text-sm font-bold text-ink-950">
                    {siteConfig.email}
                  </span>
                </span>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="card flex items-center gap-4 p-4 transition hover:border-accent-300 hover:bg-white"
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-200">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-ink-500">
                    WhatsApp
                  </span>
                  <span className="mt-0.5 block text-base font-bold text-ink-950">
                    Chat with me
                  </span>
                </span>
              </a>
            </div>

            <div className="mt-8 rounded-2xl border border-ink-900/10 bg-paper-100/80 p-5">
              <p className="text-sm font-bold text-ink-900">
                How the form works
              </p>
              <p className="mt-1.5 text-sm leading-6 text-ink-600">
                There&apos;s no backend and no inbox on this site. Your details
                are checked in the browser and put into a WhatsApp message. If
                the new tab doesn&apos;t open, the page gives you a button to
                press.
              </p>
            </div>

            <div className="mt-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-500">
                Find me elsewhere
              </p>
              <SocialLinks className="mt-3" />
              <p className="mt-3 max-w-md text-xs leading-5 text-ink-500">
                The Vercel and Render links open private project dashboards, so
                those services may ask you to sign in.
              </p>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="section-space border-t border-ink-900/10 bg-paper-100/70">
        <div className="container-page">
          <SectionHeading
            eyebrow="What happens next"
            title="What happens after you press send."
            description="I read the message and reply myself. If it's a fit, you get a scope and a price before any work starts. If it isn't, I'll say so."
            align="center"
          />
          <ol className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-3">
            {[
              {
                number: "01",
                title: "You send the details",
                text: "Tell me what the business does, what you need, and how to reach you.",
              },
              {
                number: "02",
                title: "I reply",
                text: "I'll ask what I need to ask and tell you what I can actually do.",
              },
              {
                number: "03",
                title: "We agree on the work",
                text: "You get the scope and the price in writing before anything starts.",
              },
            ].map((step) => (
              <li
                key={step.number}
                className="rounded-3xl border border-ink-900/10 bg-white/70 p-6"
              >
                <span className="font-display text-3xl font-semibold text-accent-700">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink-950">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-600">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
