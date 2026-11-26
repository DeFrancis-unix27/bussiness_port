import type { Metadata } from "next";
import Link from "next/link";

import { RestaurantIllustration } from "@/components/demo-illustrations";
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
  title: "Sample Kitchen & Grill (concept demo)",
  description:
    "A fictional restaurant website concept with a menu, ordering steps, opening hours and WhatsApp ordering. Nothing here is real.",
  alternates: {
    canonical: "/demos/restaurant",
  },
  robots: {
    index: false,
    follow: true,
  },
};

const menu = [
  {
    section: "Starters",
    items: [
      { name: "Peppered chicken wings", price: "₦4,500", note: "Six pieces, house pepper sauce" },
      { name: "Plantain & sauce", price: "₦3,000", note: "Fried plantain with tomato pepper sauce" },
      { name: "Small chops", price: "₦5,500", note: "Puff-puff, samosa, spring roll" },
    ],
  },
  {
    section: "Rice & swallow",
    items: [
      { name: "Jollof rice & chicken", price: "₦6,500", note: "Served with coleslaw and plantain" },
      { name: "Fried rice & turkey", price: "₦8,000", note: "Served with salad" },
      { name: "Egusi & pounded yam", price: "₦7,000", note: "Assorted meat or fish" },
      { name: "Oha & fufu", price: "₦6,800", note: "Fresh oha leaves, assorted meat" },
    ],
  },
  {
    section: "Grills",
    items: [
      { name: "Grilled catfish", price: "₦9,500", note: "Whole fish, pepper and onion marinade" },
      { name: "Suya platter", price: "₦8,500", note: "Beef suya with onion and tomato" },
      { name: "Grilled chicken", price: "₦7,500", note: "Half chicken with chips" },
    ],
  },
  {
    section: "Drinks",
    items: [
      { name: "Chapman", price: "₦2,500", note: "House blend, served chilled" },
      { name: "Zobo", price: "₦2,000", note: "Fresh hibiscus, ginger and pineapple" },
      { name: "Bottled water", price: "₦800", note: "75cl" },
    ],
  },
];

const steps = [
  {
    title: "Check the menu",
    description: "See what is available today before you send a message.",
  },
  {
    title: "Send your order",
    description: "Message the kitchen on WhatsApp with your items and address.",
  },
  {
    title: "Confirm the total",
    description: "The kitchen confirms price, delivery time and payment details.",
  },
  {
    title: "Eat or receive",
    description: "Pick up at the restaurant or ask for delivery within the area.",
  },
];

const hours = [
  { day: "Monday – Friday", time: "10:00am – 9:00pm" },
  { day: "Saturday", time: "10:00am – 10:00pm" },
  { day: "Sunday", time: "12:00pm – 8:00pm" },
];

export default function RestaurantDemoPage() {
  return (
    <>
      <DemoBanner />

      <section className="relative overflow-hidden border-b border-ink-900/10 bg-wash">
        <div className="absolute inset-0 bg-dots opacity-30" aria-hidden="true" />
        <div className="container-page relative grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">Concept demo</Badge>
              <Badge variant="outline">Fictional restaurant</Badge>
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink-950 sm:text-5xl lg:text-6xl">
              Sample Kitchen &amp; Grill
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-ink-700 sm:text-lg">
              A fictional restaurant in Awka. This concept shows how a menu,
              ordering steps, opening hours and WhatsApp ordering could work for
              a real food business.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="#menu" className="btn-primary">
                See the demo menu
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/demos" className="btn-secondary">
                Back to demos
              </Link>
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm text-ink-600">
              <MapPinIcon className="h-4 w-4 text-brand-600" />
              Fictional address · Awka, Anambra
            </p>
          </div>

          <div className="rounded-4xl border border-ink-900/10 bg-white/80 p-4 shadow-soft sm:p-5">
            <RestaurantIllustration className="h-auto w-full" />
          </div>
        </div>
      </section>

      <section id="menu" className="section-space scroll-mt-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Menu"
            title="Good food, clearly listed."
            description="A menu that is easy to read on a phone helps customers decide and order without calling first."
          />

          <div className="mt-9 grid gap-6 lg:grid-cols-2">
            {menu.map((group) => (
              <article
                key={group.section}
                className="rounded-3xl border border-ink-900/10 bg-white/75 p-6 sm:p-7"
              >
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink-950">
                  {group.section}
                </h3>
                <ul className="mt-4 divide-y divide-ink-900/10">
                  {group.items.map((item) => (
                    <li key={item.name} className="py-3">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-bold text-ink-950">{item.name}</span>
                        <span className="shrink-0 text-sm font-semibold text-accent-800">
                          {item.price}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-5 text-ink-500">
                        {item.note}
                      </p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <p className="mt-6 text-xs leading-5 text-ink-500">
            Example menu and prices for this concept demo. No real food is sold
            here.
          </p>
        </div>
      </section>

      <section className="section-space border-y border-ink-900/10 bg-paper-100/70">
        <div className="container-page">
          <SectionHeading
            eyebrow="Ordering"
            title="Four simple steps to order."
            description="The website does not take payment. It sends the customer to WhatsApp with the order details already written."
          />
          <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
      </section>

      <section className="section-space">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Opening hours"
              title="When the kitchen is open."
              description="Fictional hours for this concept. A real restaurant would show its actual hours, delivery area and phone number."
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
                Concept demo only. No real kitchen is open at these times.
              </p>
            </div>
          </div>

          <div className="rounded-4xl border border-ink-900/10 bg-white p-6 shadow-card sm:p-8">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-accent-600 text-ink-950">
              <WhatsAppIcon className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-semibold text-ink-950">
              Order on WhatsApp
            </h2>
            <p className="mt-3 text-sm leading-6 text-ink-700">
              In a real restaurant site, this button opens WhatsApp with the
              customer&apos;s order details already filled in. The kitchen then
              confirms availability, total and delivery.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-ink-700">
              {[
                "No payment is taken on the website",
                "The customer sees the total before paying",
                "Delivery area and time are confirmed in chat",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckIcon className="h-4 w-4 text-brand-600" />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href={buildWhatsAppUrl(
                "Hello Francis, I saw the restaurant concept demo on your website. I want a website like that for my food business.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Ask about this layout
            </a>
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
                Want a website like this for your restaurant?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-paper-200/75">
                This demo is fictional. Your website would use your real menu,
                your real prices and your real delivery details.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                "Hello Francis, I saw the restaurant concept demo on your website. I want a website like that for my restaurant.",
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
