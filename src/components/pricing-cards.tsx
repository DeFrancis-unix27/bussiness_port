import Link from "next/link";

import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { ArrowRightIcon, CheckIcon, WhatsAppIcon } from "@/components/icons";
import { Badge } from "@/components/ui";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { PricingPlan } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";

export default function PricingCards({
  plans,
  compact = false,
}: {
  plans: PricingPlan[];
  compact?: boolean;
}) {
  if (plans.length === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        "grid gap-5",
        compact
          ? "md:grid-cols-2"
          : plans.length === 2
            ? "md:grid-cols-2"
            : "md:grid-cols-2 lg:grid-cols-3",
      )}
    >
      {plans.map((plan) => {
        const isCustom = plan.price === null;

        return (
          <SpotlightCard
            theme="light"
            key={plan.id}
            className={cn(
              "card relative flex h-full flex-col p-6 sm:p-7",
              plan.highlight &&
                "border-accent-300 bg-white ring-2 ring-accent-500/20",
            )}
          >
            {plan.highlight ? (
              <div className="absolute inset-x-0 top-0 h-1 rounded-t-3xl bg-accent-600" />
            ) : null}

            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink-950">
                  {plan.name}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
                  {isCustom ? "For a different scope" : "Website package"}
                </p>
              </div>
              {plan.highlight ? <Badge variant="accent">Featured</Badge> : null}
            </div>

            <div className="mt-6">
              <p className="font-display text-4xl font-semibold tracking-tight text-ink-950">
                {formatPrice(plan.price, plan.currency)}
              </p>
              <p className="mt-2 text-sm leading-6 text-ink-600">
                {isCustom
                  ? "Tell me what you need and I'll send a price."
                  : plan.id === "starter"
                    ? "The Starter package includes the first year of domain and hosting."
                    : "Message me if you have a question about what is included."}
              </p>
            </div>

            {plan.includes.length > 0 ? (
              <ul className="mt-6 space-y-3 border-t border-ink-900/10 pt-6">
                {plan.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-6 text-ink-700"
                  >
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-auto pt-7">
              {isCustom ? (
                <Link href="/contact" className="btn-secondary w-full">
                  Ask for a quote
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              ) : (
                <a
                  href={buildWhatsAppUrl(
                    `Hello Francis, I saw the ${plan.name} package on your website. I would like to talk about it for my business.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Talk about this
                </a>
              )}
            </div>
          </SpotlightCard>
        );
      })}
    </div>
  );
}
