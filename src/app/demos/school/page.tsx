import type { Metadata } from "next";
import Link from "next/link";

import AdmissionForm from "@/components/admission-form";
import { SchoolIllustration } from "@/components/demo-illustrations";
import {
  ArrowRightIcon,
  CheckIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { Badge, DemoBanner, SectionHeading } from "@/components/ui";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Sample International School (concept demo)",
  description:
    "A fictional school website concept with programmes and an admission enquiry form. Nothing here is real.",
  alternates: {
    canonical: "/demos/school",
  },
  robots: {
    index: false,
    follow: true,
  },
};

const programmes = [
  {
    name: "Early Years",
    ages: "Ages 2 – 5",
    description:
      "A gentle start with play, early reading, numbers and social confidence.",
  },
  {
    name: "Primary",
    ages: "Ages 6 – 11",
    description:
      "A strong foundation in reading, writing, mathematics and curiosity.",
  },
  {
    name: "Junior Secondary",
    ages: "Ages 12 – 14",
    description:
      "Broader subjects, study habits and a clear step towards senior school.",
  },
  {
    name: "Senior Secondary",
    ages: "Ages 15 – 17",
    description:
      "Focused preparation for examinations and the next stage of education.",
  },
];

export default function SchoolDemoPage() {
  return (
    <>
      <DemoBanner />

      <section className="relative overflow-hidden border-b border-ink-900/10 bg-wash">
        <div className="absolute inset-0 bg-dots opacity-30" aria-hidden="true" />
        <div className="container-page relative grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">Concept demo</Badge>
              <Badge variant="outline">Fictional school</Badge>
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink-950 sm:text-5xl lg:text-6xl">
              Sample International School
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-ink-700 sm:text-lg">
              A fictional school in Anambra. This concept shows how programmes,
              a warm school story and a simple admission enquiry form could
              work together.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="#admission" className="btn-primary">
                Make a demo enquiry
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/demos" className="btn-secondary">
                Back to demos
              </Link>
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm text-ink-600">
              <MapPinIcon className="h-4 w-4 text-brand-600" />
              Fictional campus · Anambra, Nigeria
            </p>
          </div>

          <div className="rounded-4xl border border-ink-900/10 bg-white/80 p-4 shadow-soft sm:p-5">
            <SchoolIllustration className="h-auto w-full" />
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page">
          <SectionHeading
            eyebrow="Programmes"
            title="A clear path from early years to senior school."
            description="This is fictional programme information for the concept demo. A real school would replace it with its own classes and admission details."
          />

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {programmes.map((programme) => (
              <article
                key={programme.name}
                className="rounded-3xl border border-ink-900/10 bg-white/70 p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-ink-950">
                    {programme.name}
                  </h3>
                  <Badge variant="neutral">{programme.ages}</Badge>
                </div>
                <p className="mt-3 text-sm leading-6 text-ink-600">
                  {programme.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space border-y border-ink-900/10 bg-paper-100/70">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Admission"
              title="Make a demo admission enquiry."
              description="The form below is part of the concept. It does not send anything to a real school."
            />
            <ul className="mt-7 space-y-3">
              {[
                "Fictional school name and programmes",
                "No real staff, parents or pupils",
                "No real admission decisions",
                "The form shows a demo reference number",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-6 text-ink-700"
                >
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div
            id="admission"
            className="scroll-mt-28 rounded-4xl border border-ink-900/10 bg-white p-6 shadow-card sm:p-8"
          >
            <AdmissionForm />
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page">
          <div className="rounded-4xl border border-accent-200 bg-accent-50 p-6 sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-800">
                  Real school?
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
                  Want a website like this for your school?
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-ink-700">
                  Your website would show your real programmes, your real
                  campus and your real admission process.
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  "Hello Francis, I saw the school concept demo on your website. I want a website like that for my school.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary shrink-0"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Talk to me
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
