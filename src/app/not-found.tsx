import Link from "next/link";

import { ArrowRightIcon, WhatsAppIcon } from "@/components/icons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-wash">
      <div className="absolute inset-0 bg-dots opacity-40" aria-hidden="true" />
      <div className="container-page relative flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
        <p className="font-display text-7xl font-semibold tracking-tight text-accent-700 sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl">
          This page isn&apos;t here.
        </h1>
        <p className="mt-4 max-w-lg text-base leading-7 text-ink-700">
          The link may be old, or I may have moved the page. Head back home, or
          message me on WhatsApp and I&apos;ll point you to it.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">
            Back to home
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp me
          </a>
        </div>
      </div>
    </section>
  );
}
