import type { Metadata } from "next";
import Link from "next/link";

import {
  AutoPartsIllustration,
  HospitalIllustration,
  LawFirmIllustration,
  RestaurantIllustration,
  SchoolIllustration,
} from "@/components/demo-illustrations";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Concept demos",
  description:
    "Five fictional concept websites that show how a hospital, school, motor parts shop, restaurant or law firm website could look and work.",
  alternates: {
    canonical: "/demos",
  },
  robots: {
    index: false,
    follow: true,
  },
};

const demos = [
  {
    href: "/demos/hospital",
    name: "Sample Specialist Hospital",
    type: "Hospital concept",
    description:
      "A calm hospital website with services, fictional doctors, opening hours and an appointment form.",
    points: ["Services", "Doctors", "Opening hours", "Appointment form"],
    illustration: HospitalIllustration,
  },
  {
    href: "/demos/school",
    name: "Sample International School",
    type: "School concept",
    description:
      "A warm school website with programmes, a clear story and an admission enquiry form for parents.",
    points: ["Programmes", "School story", "Admission form", "Parent contact"],
    illustration: SchoolIllustration,
  },
  {
    href: "/demos/auto-parts",
    name: "Sample Motor Parts & Auto Care",
    type: "Motor parts concept",
    description:
      "An auto parts website with a parts catalogue, fitment notes, guide prices and a part request form.",
    points: ["Parts catalogue", "Fitment notes", "Opening hours", "Part request"],
    illustration: AutoPartsIllustration,
  },
  {
    href: "/demos/restaurant",
    name: "Sample Kitchen & Grill",
    type: "Restaurant concept",
    description:
      "A food business website with a readable menu, ordering steps, opening hours and WhatsApp ordering.",
    points: ["Menu", "Ordering steps", "Opening hours", "WhatsApp orders"],
    illustration: RestaurantIllustration,
  },
  {
    href: "/demos/law-firm",
    name: "Sample Law Chambers",
    type: "Law firm concept",
    description:
      "A professional services website with practice areas, a consultation process and a clear contact route.",
    points: ["Practice areas", "Consultation steps", "Office hours", "Contact route"],
    illustration: LawFirmIllustration,
  },
];

export default function DemosPage() {
  return (
    <>
      <PageHero
        eyebrow="Concept demos"
        title="See how a website could work for your business."
        description="These are fictional examples I built to show layout and flow. No real businesses, no real prices, no real doctors. The banner on each demo says so, and the forms only show a demo reference."
        aside={
          <div className="rounded-4xl border border-accent-200 bg-accent-50 p-6 shadow-soft sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-800">
              Important
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold leading-tight text-ink-950">
              These are concept demos.
            </h2>
            <p className="mt-3 text-sm leading-6 text-ink-700">
              The businesses, people, prices, opening hours and contact details
              are invented. None of these is a real business or a client of
              mine.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-ink-700">
              {[
                "Fictional business names",
                "Placeholder doctors and staff",
                "No real logos or photos",
                "Forms show a demo reference only",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckIcon className="h-4 w-4 text-brand-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <section className="section-space">
        <div className="container-page">
          <SectionHeading
            eyebrow="Pick one"
            title="Five businesses, five different layouts."
            description="Open one and click around. Try the form. Nothing you type goes anywhere."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {demos.map((demo) => {
              const Illustration = demo.illustration;

              return (
                <Link
                  key={demo.href}
                  href={demo.href}
                  className="group card overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-soft"
                >
                  <div className="border-b border-ink-900/10 bg-paper-100 p-4 sm:p-5">
                    <Illustration className="h-auto w-full" />
                  </div>
                  <div className="p-6 sm:p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
                      {demo.type}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink-950">
                      {demo.name}
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-ink-600">
                      {demo.description}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {demo.points.map((point) => (
                        <li
                          key={point}
                          className="rounded-full bg-paper-100 px-3 py-1 text-xs font-semibold text-ink-600"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">
                      Open concept demo
                      <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        title="Want a real website for your business?"
        description="The demos are fictional, but the work behind them isn't. Tell me about your business and we'll plan a site that fits it."
      />
    </>
  );
}
