import type { Metadata } from "next";
import Link from "next/link";

import { LawFirmIllustration } from "@/components/demo-illustrations";
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { Badge, DemoBanner, SectionHeading } from "@/components/ui";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Sample Law Chambers (concept demo)",
  description:
    "A fictional law firm website concept with practice areas, a consultation process, office hours and a contact route. Nothing here is real.",
  alternates: {
    canonical: "/demos/law-firm",
  },
  robots: {
    index: false,
    follow: true,
  },
};

const practiceAreas = [
  {
    name: "Property & land",
    description:
      "Title checks, sale agreements, leases and the paperwork that protects a property transaction.",
  },
  {
    name: "Business & contracts",
    description:
      "Company registration support, simple contracts and clear advice before signing.",
  },
  {
    name: "Family matters",
    description:
      "Guidance on marriage, inheritance and family agreements handled with discretion.",
  },
  {
    name: "Debt recovery",
    description:
      "Demand letters, negotiation and a clear view of the options before going to court.",
  },
  {
    name: "Employment",
    description:
      "Offer letters, staff policies and help with workplace disputes for small teams.",
  },
  {
    name: "Notary & documentation",
    description:
      "Affidavits, statutory declarations and document preparation by appointment.",
  },
];

const steps = [
  {
    title: "Send a short summary",
    description:
      "Share the basics of your matter on WhatsApp. No documents are needed at this stage.",
  },
  {
    title: "Book a consultation",
    description:
      "The office confirms a time and tells you what to bring to the first meeting.",
  },
  {
    title: "Get a clear plan",
    description:
      "You receive an explanation of your options, the likely timeline and the fees involved.",
  },
  {
    title: "Decide with confidence",
    description:
      "You choose whether to proceed. There is no obligation after the first conversation.",
  },
];

const hours = [
  { day: "Monday – Friday", time: "9:00am – 5:00pm" },
  { day: "Saturday", time: "By appointment" },
  { day: "Sunday", time: "Closed" },
];

const values = [
  "Plain-language advice, not legal jargon",
  "A written scope and fee note before work starts",
  "Confidential handling of every enquiry",
];

export default function LawFirmDemoPage() {
  return (
    <>
      <DemoBanner />

      <section className="relative overflow-hidden border-b border-ink-900/10 bg-wash">
        <div className="absolute inset-0 bg-dots opacity-30" aria-hidden="true" />
        <div className="container-page relative grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">Concept demo</Badge>
              <Badge variant="outline">Fictional law chambers</Badge>
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink-950 sm:text-5xl lg:text-6xl">
              Sample Law Chambers
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-ink-700 sm:text-lg">
              A fictional law firm in Enugu. This concept shows how practice
              areas, a consultation process, office hours and a contact route
              could work for a real chambers.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="#consultation" className="btn-primary">
                Book a demo consultation
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/demos" className="btn-secondary">
                Back to demos
              </Link>
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm text-ink-600">
              <MapPinIcon className="h-4 w-4 text-brand-600" />
              Fictional address · Enugu, Enugu State
            </p>
          </div>

          <div className="rounded-4xl border border-ink-900/10 bg-white/80 p-4 shadow-soft sm:p-5">
            <LawFirmIllustration className="h-auto w-full" />
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page">
          <SectionHeading
            eyebrow="Practice areas"
            title="Clear help, clearly explained."
            description="A visitor should be able to see quickly whether the firm handles their kind of matter."
          />

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {practiceAreas.map((area) => (
              <article
                key={area.name}
                className="rounded-3xl border border-ink-900/10 bg-white/70 p-6"
              >
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-200">
                  <CheckIcon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink-950">
                  {area.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-600">
                  {area.description}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-6 text-xs leading-5 text-ink-500">
            Practice areas listed for this concept demo only. Nothing here is
            legal advice, and no real firm is represented.
          </p>
        </div>
      </section>

      <section className="section-space border-y border-ink-900/10 bg-paper-100/70">
        <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Consultation"
              title="Four steps, no pressure."
              description="A simple process helps a first-time client know what happens next and what it costs."
            />
            <ol className="mt-9 grid gap-4 sm:grid-cols-2">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-3xl border border-ink-900/10 bg-white/80 p-6"
                >
                  <span className="font-display text-3xl font-semibold text-accent-700">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink-950">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-ink-600">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-4xl border border-ink-900/10 bg-white p-6 shadow-card sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-ink-950">
              What a client can expect
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-ink-700">
              {values.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl border border-ink-900/10 bg-paper-50 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-500">
                Office hours
              </p>
              <ul className="mt-3 divide-y divide-ink-900/10">
                {hours.map((item) => (
                  <li
                    key={item.day}
                    className="flex items-center justify-between gap-4 py-2.5 text-sm"
                  >
                    <span className="text-ink-600">{item.day}</span>
                    <span className="font-bold text-ink-950">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs leading-5 text-ink-500">
              <ClockIcon className="h-4 w-4 shrink-0 text-brand-600" />
              Fictional hours. No real office is open at these times.
            </p>
          </div>
        </div>
      </section>

      <section id="consultation" className="section-space scroll-mt-24">
        <div className="container-page">
          <div className="rounded-4xl bg-ink-950 p-6 text-white sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-300">
                  Start a conversation
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                  A real firm would take enquiries on WhatsApp.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-paper-200/75">
                  This demo does not collect case details. The button opens a
                  WhatsApp message to Francis so you can ask how a chambers
                  website like this could be built.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <a
                  href={buildWhatsAppUrl(
                    "Hello Francis, I saw the law firm concept demo on your website. I want a website like that for my chambers.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary bg-accent-500 hover:bg-accent-400"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Ask about this layout
                </a>
                <Link
                  href="/demos"
                  className="btn-secondary border-white/25 bg-white/10 text-white hover:bg-white/15"
                >
                  Back to all demos
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
