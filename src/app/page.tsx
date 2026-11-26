import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowRightIcon,
  CheckIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "@/components/icons";
import FluxLines from "@/components/reactbits/FluxLines";
import LogoLoop from "@/components/reactbits/LogoLoop";
import ShinyText from "@/components/reactbits/ShinyText";
import SplitText from "@/components/reactbits/SplitText";
import TiltedCard from "@/components/reactbits/TiltedCard";
import PricingCards from "@/components/pricing-cards";
import ProjectCard from "@/components/project-card";
import ProofSection from "@/components/proof-section";
import { CtaBand, SectionHeading } from "@/components/ui";
import { siteConfig } from "@/config";
import { pricingPlans } from "@/content/pricing";
import { featuredProjects } from "@/content/projects";
import { audiences, faqs, processSteps, services } from "@/lib/content";
import type { PricingPlan } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Websites for Nigerian businesses",
  description:
    "I'm Francis Prevail David, a freelance web developer in Anambra. I build websites for Nigerian businesses — the kind that opens fast on a phone.",
  alternates: {
    canonical: "/",
  },
};

function pricingPreview(plans: PricingPlan[]): PricingPlan[] {
  const paid = plans.filter((plan) => plan.price !== null).slice(0, 2);
  const custom = plans.find((plan) => plan.price === null);
  return custom ? [...paid, custom] : paid;
}

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-ink-900/10 bg-wash">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <FluxLines
            lightMode
            transparent
            opacity={0.55}
            speed={0.5}
            scale={1.4}
            colors={["#2D7FF9", "#0F2A4A", "#FF7A1A"]}
          />
        </div>
        <div className="absolute inset-0 bg-dots opacity-40" aria-hidden="true" />
        <div className="container-page relative grid gap-14 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-28">
          <div className="animate-fade-up">
            <div className="flex flex-wrap items-center gap-3">
              <span className="eyebrow">
                <ShinyText color="#B34A05" shineColor="#FF7A1A" speed={5}>
                  Websites for business owners
                </ShinyText>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-ink-600 ring-1 ring-ink-900/10">
                <MapPinIcon className="h-3.5 w-3.5 text-brand-600" />
                {siteConfig.location}
              </span>
            </div>

            <SplitText
              tag="h1"
              text="I build websites that work on a real phone."
              trigger="load"
              splitType="words"
              textAlign="left"
              className="mt-5 max-w-3xl font-display text-[2.6rem] font-semibold leading-[0.99] tracking-tight text-ink-950 sm:text-6xl lg:text-[4.4rem]"
            />

            <p className="mt-6 max-w-2xl text-base leading-7 text-ink-700 sm:text-lg sm:leading-8">
              I&apos;m {siteConfig.ownerName}, a freelance web developer in
              Anambra. I build websites for business owners here and across
              Nigeria — the kind you can send to a customer on WhatsApp and know
              it will open.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp me
              </a>
              <Link href="/projects" className="btn-secondary">
                See my work
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-ink-700">
              {[
                "Reads well on a phone",
                "One tap to WhatsApp",
                "You deal with me directly",
              ].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-100 text-brand-700">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-md animate-fade-up lg:max-w-lg">
            <div
              className="absolute -right-8 -top-10 h-44 w-44 rounded-full border-[28px] border-accent-200/70"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-10 -left-8 h-48 w-48 rounded-full bg-accent-200/50 blur-2xl"
              aria-hidden="true"
            />
            <TiltedCard
              className="relative"
              containerWidth="100%"
              containerHeight="clamp(24rem, 58vw, 31rem)"
              imageWidth="100%"
              imageHeight="100%"
              radius={38}
              rotateAmplitude={7}
              scaleOnHover={1.02}
              shadow={0.35}
              glare={0.22}
            >
            <div className="flex h-full w-full items-center justify-center p-1">
            <div className="relative w-full rounded-[2.4rem] border border-ink-900/10 bg-white p-3 shadow-soft">
              <div className="rounded-[1.9rem] bg-ink-950 p-2.5">
                <div className="rounded-[1.45rem] bg-paper-50 p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-500">
                      Your business
                    </span>
                    <span className="flex gap-1" aria-hidden="true">
                      <span className="h-1.5 w-1.5 rounded-full bg-ink-900/20" />
                      <span className="h-1.5 w-1.5 rounded-full bg-ink-900/20" />
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
                    </span>
                  </div>

                  <p className="mt-7 font-display text-2xl font-semibold leading-tight tracking-tight text-ink-950 sm:text-3xl">
                    What you do, in plain words.
                  </p>
                  <p className="mt-3 text-sm leading-6 text-ink-600">
                    The answers customers need before they call you.
                  </p>

                  <div className="mt-5 rounded-full bg-accent-600 px-4 py-3 text-center text-xs font-bold text-ink-950">
                    Message us on WhatsApp
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    {["Services", "Opening hours", "Contact", "Location"].map(
                      (item) => (
                        <div
                          key={item}
                          className="rounded-2xl border border-ink-900/10 bg-white p-3"
                        >
                          <span className="block h-1.5 w-6 rounded-full bg-accent-200" />
                          <span className="mt-2 block text-[11px] font-bold text-ink-700">
                            {item}
                          </span>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
            </div>
            </TiltedCard>

            <div className="absolute -bottom-5 -left-3 max-w-[15rem] rounded-2xl border border-ink-900/10 bg-white p-4 shadow-card sm:-left-8">
              <p className="text-xs font-bold text-ink-950">
                Most people will open this from a WhatsApp message.
              </p>
              <p className="mt-1 text-[11px] leading-5 text-ink-600">
                So the phone layout is the first layout I build.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="border-b border-ink-900/10 bg-white py-4">
        <LogoLoop
          logos={[
            "Hospitals & clinics",
            "Schools",
            "Law firms",
            "Shops",
            "Food businesses",
            "Auto-parts traders",
            "Business websites",
            "Landing pages",
          ].map((label) => ({
            node: (
              <span className="whitespace-nowrap font-bold uppercase tracking-[0.14em] text-ink-600">
                {label}
              </span>
            ),
            title: label,
            ariaLabel: label,
          }))}
          speed={55}
          gap={44}
          logoHeight={12}
          fadeOut
          fadeOutColor="#ffffff"
          draggable={false}
          ariaLabel="Types of businesses I build websites for"
        />
      </div>

      <section className="section-space">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <SectionHeading
              eyebrow="Who it is for"
              title="If people search for your business, this is for you."
              description="You don't need twenty pages. You need the few that answer a real question and make it easy to get in touch."
            />
            <div className="grid gap-3 sm:grid-cols-2">
              {audiences.map((audience) => (
                <div
                  key={audience.name}
                  className="rounded-2xl border border-ink-900/10 bg-white/70 p-5 transition hover:border-accent-300 hover:bg-white"
                >
                  <h3 className="font-display text-lg font-semibold tracking-tight text-ink-950">
                    {audience.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-ink-600">
                    {audience.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space border-y border-ink-900/10 bg-paper-100/70">
        <div className="container-page">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="What I do"
              title="What I can build for you."
              description="I'd rather build five pages people use than twenty nobody opens. Here is the work I take on."
            />
            <Link href="/services" className="btn-secondary shrink-0">
              See all services
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {services.map((service, index) => (
              <Link
                key={service.slug}
                href={`/services#${service.slug}`}
                className="group card flex flex-col p-6 transition duration-300 hover:-translate-y-1 hover:border-accent-300 hover:shadow-soft sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-sm font-semibold text-accent-700">
                    0{index + 1}
                  </span>
                  <ArrowRightIcon className="h-5 w-5 text-ink-500 transition group-hover:translate-x-1 group-hover:text-brand-700" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-ink-950">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-ink-700">
                  {service.short}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">
                  What is included
                  <ArrowRightIcon className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {featuredProjects.length > 0 ? (
        <section className="section-space">
          <div className="container-page">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                eyebrow="Selected projects"
                title="Personal projects I built and shipped."
                description="These are my own builds, not client work. Most have a live link and a public repo you can open, so you don't have to take my word for it."
              />
              <Link href="/projects" className="btn-secondary shrink-0">
                All projects
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section-space border-y border-ink-900/10 bg-ink-950 text-white">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-300">
                <ShinyText color="#FFC9A6" shineColor="#FFFFFF" speed={5}>
                  How it works
                </ShinyText>
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Four steps, and you&apos;ll know where we are.
              </h2>
              <p className="mt-4 max-w-md text-base leading-7 text-paper-200/75">
                You&apos;ll always know what I&apos;m doing and what I need from
                you next.
              </p>
            </div>

            <ol className="grid gap-4 sm:grid-cols-2">
              {processSteps.map((step) => (
                <li
                  key={step.number}
                  className="rounded-3xl border border-white/10 bg-white/[0.045] p-6"
                >
                  <span className="font-display text-3xl font-semibold text-accent-300">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-paper-200/70">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="pricing" className="section-space scroll-mt-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Pricing"
            title="What it costs to start."
            description={`Starter is ${formatPrice(
              siteConfig.starterPrice,
            )} all-in: design, build, first-year domain and hosting. If your project is bigger than that, ask for a quote.`}
          />
          <div className="mt-10">
            <PricingCards plans={pricingPreview(pricingPlans)} />
          </div>
          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-ink-900/10 bg-paper-100/70 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-ink-700">
              Not sure which one fits? Tell me what your business does and
              I&apos;ll point you to the right one.
            </p>
            <a
              href={buildWhatsAppUrl(
                "Hello Francis, I saw your pricing. I'm not sure which option fits my business. Can you help me choose?",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary shrink-0"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Ask me
            </a>
          </div>
        </div>
      </section>

      <ProofSection />

      <section className="section-space">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading
            eyebrow="Questions"
            title="A few things business owners ask me."
            description="If yours isn't here, send it on WhatsApp. I'll answer straight."
          />
          <div className="divide-y divide-ink-900/10 rounded-3xl border border-ink-900/10 bg-white/70 px-5 sm:px-7">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-ink-950 marker:content-none">
                  {faq.question}
                  <span
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink-900/15 text-lg font-normal text-ink-600 transition group-open:rotate-45 group-open:border-brand-300 group-open:text-brand-700"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-700">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
