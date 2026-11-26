import type { Metadata } from "next";
import Link from "next/link";

import { AutoPartsIllustration } from "@/components/demo-illustrations";
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "@/components/icons";
import PartRequestForm from "@/components/part-request-form";
import { Badge, DemoBanner, SectionHeading } from "@/components/ui";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Sample Motor Parts Shop (concept demo)",
  description:
    "A fictional auto parts website concept with a parts catalogue, fitment help and a part request form. Nothing here is real.",
  alternates: {
    canonical: "/demos/auto-parts",
  },
  robots: {
    index: false,
    follow: true,
  },
};

const categories = [
  {
    name: "Braking",
    description: "Brake pads, discs, shoes and fluid for everyday stopping.",
  },
  {
    name: "Engine",
    description: "Oil, filters, belts, plugs and gaskets for routine service.",
  },
  {
    name: "Suspension",
    description: "Shock absorbers, bushings and steering parts for a stable ride.",
  },
  {
    name: "Electrical",
    description: "Batteries, bulbs, alternators and starter components.",
  },
  {
    name: "Body & trim",
    description: "Mirrors, lamps, grilles and the small parts that finish a car.",
  },
  {
    name: "Fluids",
    description: "Engine oil, coolant, brake fluid and transmission fluid.",
  },
];

const popularParts = [
  { part: "Front brake pad set", fits: "Toyota, Honda, Lexus", note: "From ₦18,000" },
  { part: "Oil filter", fits: "Most petrol engines", note: "From ₦4,500" },
  { part: "Shock absorber (pair)", fits: "Toyota Corolla, Camry", note: "From ₦52,000" },
  { part: "Car battery 70Ah", fits: "SUVs and saloons", note: "From ₦95,000" },
  { part: "Air filter", fits: "Toyota, Hyundai, Kia", note: "From ₦7,000" },
  { part: "Headlamp assembly", fits: "Selected models", note: "Ask for a quote" },
];

const brands = ["KraftLine", "AutoMax", "NaijaDrive", "TorquePro", "RoadStar"];

const hours = [
  { day: "Monday – Friday", time: "8:00am – 6:00pm" },
  { day: "Saturday", time: "8:00am – 4:00pm" },
  { day: "Sunday", time: "Closed" },
];

export default function AutoPartsDemoPage() {
  return (
    <>
      <DemoBanner />

      <section className="relative overflow-hidden border-b border-ink-900/10 bg-wash">
        <div className="absolute inset-0 bg-dots opacity-30" aria-hidden="true" />
        <div className="container-page relative grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">Concept demo</Badge>
              <Badge variant="outline">Fictional motor parts shop</Badge>
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink-950 sm:text-5xl lg:text-6xl">
              Sample Motor Parts &amp; Auto Care
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-ink-700 sm:text-lg">
              A fictional auto parts shop in Onitsha. This concept shows how a
              parts catalogue, fitment help, opening hours and a part request
              form could work for a real business.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="#request" className="btn-primary">
                Request a part
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/demos" className="btn-secondary">
                Back to demos
              </Link>
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm text-ink-600">
              <MapPinIcon className="h-4 w-4 text-brand-600" />
              Fictional address · Onitsha, Anambra
            </p>
          </div>

          <div className="rounded-4xl border border-ink-900/10 bg-white/80 p-4 shadow-soft sm:p-5">
            <AutoPartsIllustration className="h-auto w-full" />
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page">
          <SectionHeading
            eyebrow="Parts catalogue"
            title="Find the right part faster."
            description="A clear catalogue helps a customer check what you stock before they travel to the shop or send a message."
          />

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <article
                key={category.name}
                className="rounded-3xl border border-ink-900/10 bg-white/70 p-6"
              >
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-200">
                  <CheckIcon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink-950">
                  {category.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-600">
                  {category.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space border-y border-ink-900/10 bg-paper-100/70">
        <div className="container-page">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Popular this week"
              title="Parts customers ask for."
              description="Example prices and fitment notes for this concept demo. A real shop would confirm stock and price before you pay."
            />
            <Link href="#request" className="btn-secondary shrink-0">
              Ask about a part
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-9 overflow-hidden rounded-3xl border border-ink-900/10 bg-white/80">
            <div className="hidden grid-cols-[1.4fr_1fr_0.7fr] gap-4 border-b border-ink-900/10 bg-paper-50 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-ink-500 sm:grid">
              <span>Part</span>
              <span>Fits</span>
              <span className="text-right">Guide price</span>
            </div>
            <ul className="divide-y divide-ink-900/10">
              {popularParts.map((item) => (
                <li
                  key={item.part}
                  className="grid gap-1 px-6 py-4 sm:grid-cols-[1.4fr_1fr_0.7fr] sm:items-center sm:gap-4"
                >
                  <span className="font-bold text-ink-950">{item.part}</span>
                  <span className="text-sm text-ink-600">{item.fits}</span>
                  <span className="text-sm font-semibold text-accent-800 sm:text-right">
                    {item.note}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 rounded-2xl border border-ink-900/10 bg-white/70 p-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-500">
              Brands in this concept
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {brands.map((brand) => (
                <li
                  key={brand}
                  className="rounded-full border border-ink-900/10 bg-paper-50 px-3 py-1 text-xs font-semibold text-ink-700"
                >
                  {brand}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs leading-5 text-ink-500">
              These are invented brand names for the demo. They do not represent
              real manufacturers or distributors.
            </p>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Opening hours"
              title="When the shop is open."
              description="Fictional hours for this concept. A real shop would show its actual hours and location."
            />
            <div className="mt-7 rounded-3xl border border-ink-900/10 bg-white/80 p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-ink-900">
                <ClockIcon className="h-5 w-5 text-brand-600" />
                Opening hours
              </div>
              <ul className="mt-4 divide-y divide-ink-900/10">
                {hours.map((item) => (
                  <li
                    key={item.day}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <span className="text-ink-600">{item.day}</span>
                    <span className="font-bold text-ink-950">{item.time}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-5 text-ink-500">
                Concept demo only. No real shop is open at these times.
              </p>
            </div>
          </div>

          <div
            id="request"
            className="scroll-mt-28 rounded-4xl border border-ink-900/10 bg-white p-6 shadow-card sm:p-8"
          >
            <SectionHeading
              eyebrow="Part request"
              title="Ask us to check a part."
              description="This form is part of the concept demo. It does not send a real request or place an order."
            />
            <div className="mt-6">
              <PartRequestForm />
            </div>
          </div>
        </div>
      </section>

      <section className="container-page pb-16 sm:pb-20">
        <div className="rounded-4xl bg-ink-950 p-6 text-white sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-300">
                Real business?
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Want a website like this for your motor parts shop?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-paper-200/75">
                This demo is fictional. Your website would use your real stock,
                your real prices and your real contact details.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                "Hello Francis, I saw the motor parts concept demo on your website. I want a website like that for my auto parts business.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary shrink-0 bg-accent-500 hover:bg-accent-400"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Talk to me
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
