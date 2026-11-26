import type { Metadata } from "next";
import Link from "next/link";

import AppointmentForm from "@/components/appointment-form";
import Avatar from "@/components/avatar";
import { HospitalIllustration } from "@/components/demo-illustrations";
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
  title: "Sample Specialist Hospital (concept demo)",
  description:
    "A fictional hospital website concept with services, placeholder doctors, opening hours and an appointment form. Nothing here is real.",
  alternates: {
    canonical: "/demos/hospital",
  },
  robots: {
    index: false,
    follow: true,
  },
};

const hospitalServices = [
  {
    name: "General Medicine",
    description:
      "Everyday care for adults, from check-ups to ongoing health concerns.",
  },
  {
    name: "Pediatrics",
    description:
      "Care for babies, children and teenagers in a calm, child-friendly setting.",
  },
  {
    name: "Women's Health",
    description:
      "Routine care, screenings and support through different stages of life.",
  },
  {
    name: "Dental Care",
    description:
      "Check-ups, cleanings and treatment for common dental problems.",
  },
  {
    name: "Laboratory",
    description:
      "Sample collection and routine tests requested by your doctor.",
  },
];

const doctors = [
  {
    name: "Dr. Ada Sample",
    role: "General Medicine",
    note: "Placeholder doctor for this concept demo.",
  },
  {
    name: "Dr. Ben Demo",
    role: "Pediatrics",
    note: "Placeholder doctor for this concept demo.",
  },
  {
    name: "Dr. Chioma Example",
    role: "Women's Health",
    note: "Placeholder doctor for this concept demo.",
  },
];

const hours = [
  { day: "Monday – Friday", time: "8:00am – 6:00pm" },
  { day: "Saturday", time: "9:00am – 2:00pm" },
  { day: "Sunday", time: "Closed" },
];

export default function HospitalDemoPage() {
  return (
    <>
      <DemoBanner />

      <section className="relative overflow-hidden border-b border-ink-900/10 bg-wash">
        <div className="absolute inset-0 bg-dots opacity-30" aria-hidden="true" />
        <div className="container-page relative grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">Concept demo</Badge>
              <Badge variant="outline">Fictional hospital</Badge>
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink-950 sm:text-5xl lg:text-6xl">
              Sample Specialist Hospital
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-ink-700 sm:text-lg">
              A fictional hospital in Anambra. This concept shows how clear
              services, doctor profiles, opening hours and an appointment form
              could work together.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="#appointment" className="btn-primary">
                Book a demo appointment
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/demos" className="btn-secondary">
                Back to demos
              </Link>
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm text-ink-600">
              <MapPinIcon className="h-4 w-4 text-brand-600" />
              Fictional address · Anambra, Nigeria
            </p>
          </div>

          <div className="rounded-4xl border border-ink-900/10 bg-white/80 p-4 shadow-soft sm:p-5">
            <HospitalIllustration className="h-auto w-full" />
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page">
          <SectionHeading
            eyebrow="Services"
            title="Care for the whole family."
            description="A clear services section helps a patient know whether the hospital can help before they call."
          />

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {hospitalServices.map((service) => (
              <article
                key={service.name}
                className="rounded-3xl border border-ink-900/10 bg-white/70 p-6"
              >
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-200">
                  <CheckIcon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink-950">
                  {service.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-600">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space border-y border-ink-900/10 bg-paper-100/70">
        <div className="container-page">
          <SectionHeading
            eyebrow="Doctors"
            title="Meet the placeholder team."
            description="These are invented doctors, not real people. In a real hospital site, this is where the real team and their specialities would go."
          />

          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {doctors.map((doctor) => (
              <article
                key={doctor.name}
                className="rounded-3xl border border-ink-900/10 bg-white/80 p-6"
              >
                <Avatar src={null} name={doctor.name} className="h-16 w-16 text-lg" />
                <h3 className="mt-4 font-display text-xl font-semibold text-ink-950">
                  {doctor.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-accent-700">
                  {doctor.role}
                </p>
                <p className="mt-3 text-xs leading-5 text-ink-500">
                  {doctor.note}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Opening hours"
              title="When the hospital is open."
              description="Fictional hours for this concept. A real site would show the hospital's actual hours and any emergency information."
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
                Concept demo only. No real hospital is open at these times.
              </p>
            </div>
          </div>

          <div
            id="appointment"
            className="scroll-mt-28 rounded-4xl border border-ink-900/10 bg-white p-6 shadow-card sm:p-8"
          >
            <SectionHeading
              eyebrow="Appointment"
              title="Book a demo appointment."
              description="This form is part of the concept demo. It does not book a real appointment."
            />
            <div className="mt-6">
              <AppointmentForm />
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
                Want a website like this for your hospital or clinic?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-paper-200/75">
                This demo is fictional. Your website would use your real
                services, your real team and your real contact details.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                "Hello Francis, I saw the hospital concept demo on your website. I want a website like that for my hospital or clinic.",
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
