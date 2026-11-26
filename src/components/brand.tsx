import Link from "next/link";

import { siteConfig } from "@/config";
import { cn } from "@/lib/utils";

type BrandProps = {
  light?: boolean;
  className?: string;
};

export default function Brand({ light = false, className }: BrandProps) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-3 rounded-xl",
        className,
      )}
      aria-label={`FD ${siteConfig.name} — web design for business, home`}
    >
      <span
        className={cn(
          "grid h-11 w-11 place-items-center rounded-2xl bg-ink-950 font-display text-lg font-semibold tracking-tight text-white shadow-sm transition group-hover:bg-ink-900",
          light && "bg-white text-ink-950 group-hover:bg-paper-100",
        )}
        aria-hidden="true"
      >
        FD
      </span>{" "}
      <span className="leading-tight">
        <span
          className={cn(
            "block font-display text-lg font-semibold tracking-tight text-ink-950",
            light && "text-white",
          )}
        >
          {siteConfig.shortName}
        </span>{" "}
        <span
          className={cn(
            "block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-600",
            light && "text-paper-300",
          )}
        >
          Web design for business
        </span>
      </span>
    </Link>
  );
}
