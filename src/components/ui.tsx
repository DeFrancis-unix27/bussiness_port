import Link from "next/link";
import type { ReactNode } from "react";

import FluxLines from "@/components/reactbits/FluxLines";
import ShinyText from "@/components/reactbits/ShinyText";
import ScrollReveal from "@/components/reactbits/ScrollReveal";
import SplitText from "@/components/reactbits/SplitText";
import StarBorder from "@/components/reactbits/StarBorder";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/icons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
      <ScrollReveal
        containerClassName="my-0 text-ink-950"
        textClassName="font-display font-semibold leading-[1.08] tracking-tight"
      >
        {title}
      </ScrollReveal>
      {description ? (
        <p className="mt-4 text-base leading-7 text-ink-700 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

type BadgeVariant = "accent" | "neutral" | "warm" | "outline" | "dark";

export function Badge({
  children,
  variant = "neutral",
  className,
}: {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  const variants: Record<BadgeVariant, string> = {
    accent: "bg-accent-50 text-accent-800 ring-accent-200",
    neutral: "bg-paper-100 text-ink-700 ring-ink-900/10",
    warm: "bg-[#f5e9d8] text-[#6d4b1f] ring-[#e5cfad]",
    outline: "bg-transparent text-ink-700 ring-ink-900/15",
    dark: "bg-ink-900 text-paper-100 ring-ink-900",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ring-1 ring-inset",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function TechChips({
  items,
  className,
  limit,
}: {
  items: string[];
  className?: string;
  limit?: number;
}) {
  if (items.length === 0) {
    return null;
  }

  const visible = typeof limit === "number" ? items.slice(0, limit) : items;
  const remaining = items.length - visible.length;

  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {visible.map((item) => (
        <li
          key={item}
          className="rounded-full bg-ink-900/[0.045] px-2.5 py-1 text-[11px] font-semibold text-ink-600"
        >
          {item}
        </li>
      ))}
      {remaining > 0 ? (
        <li className="rounded-full bg-ink-900/[0.045] px-2.5 py-1 text-[11px] font-semibold text-ink-600">
          +{remaining}
        </li>
      ) : null}
    </ul>
  );
}

export function StatusBadge({
  status,
}: {
  status: "completed" | "in-progress";
}) {
  return (
    <Badge variant={status === "completed" ? "accent" : "warm"}>
      {status === "completed" ? "Completed" : "In progress"}
    </Badge>
  );
}

export function DemoBanner() {
  return (
    <div className="border-y border-accent-200 bg-accent-50 demo-stripe">
      <div className="container-page py-3 text-center text-xs font-bold uppercase tracking-[0.14em] text-accent-800 sm:text-sm">
        Concept demo: fictional business, nothing here is real
      </div>
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  aside,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-ink-900/10 bg-wash">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <FluxLines
          lightMode
          transparent
          opacity={0.5}
          speed={0.45}
          scale={1.4}
          colors={["#2D7FF9", "#0F2A4A", "#FF7A1A"]}
        />
      </div>
      <div className="absolute inset-0 bg-dots opacity-35" aria-hidden="true" />
      <div className="container-page relative grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-24">
        <div className="animate-fade-up">
          {eyebrow ? (
            <p className="eyebrow mb-4">
              <ShinyText color="#B34A05" shineColor="#FF7A1A" speed={5}>
                {eyebrow}
              </ShinyText>
            </p>
          ) : null}
          <SplitText
            tag="h1"
            text={title}
            trigger="load"
            splitType="words"
            textAlign="left"
            className="max-w-3xl font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink-950 sm:text-5xl lg:text-6xl"
          />
          <p className="mt-6 max-w-2xl text-base leading-7 text-ink-700 sm:text-lg">
            {description}
          </p>
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
        {aside ? <div className="animate-fade-up">{aside}</div> : null}
      </div>
    </section>
  );
}

export function CtaBand({
  title = "Let's talk about your website.",
  description = "Message me on WhatsApp. Tell me what the business does and what you need. I'll reply, and we'll take it from there.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="container-page py-16 sm:py-20">
      <div className="relative overflow-hidden rounded-4xl bg-ink-950 px-6 py-12 text-white shadow-soft sm:px-10 sm:py-14 lg:px-14">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <FluxLines
            lightMode={false}
            transparent
            opacity={0.85}
            speed={0.4}
            colors={["#2D7FF9", "#7FB2F9", "#FF7A1A"]}
          />
        </div>
        <div
          className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[40px] border-accent-500/20"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-32 right-20 h-72 w-72 rounded-full bg-accent-600/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-300">
              <ShinyText color="#FFC9A6" shineColor="#FFFFFF" speed={5}>
                Next step
              </ShinyText>
            </p>
            <SplitText
              tag="h2"
              text={title}
              trigger="view"
              splitType="words"
              textAlign="left"
              className="mt-3 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
            />
            <p className="mt-4 max-w-xl text-base leading-7 text-paper-200/80">
              {description}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            <StarBorder
              as="a"
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full bg-accent-600 hover:bg-accent-500"
              theme="light"
              color="#FFC9A6"
              trailColor="#FF7A1A"
              backgroundColor="#FF7A1A"
              textColor="#0F2A4A"
              borderColor="rgba(255,255,255,0.25)"
              radius={9999}
              thickness={2}
              sparkle
              hover="brighten"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp me
            </StarBorder>
            <Link href="/contact" className="btn-light">
              Use the contact form
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
