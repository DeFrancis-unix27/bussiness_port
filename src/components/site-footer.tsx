import Link from "next/link";

import Brand from "@/components/brand";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import SocialLinks from "@/components/social-links";
import { siteConfig } from "@/config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { formatPhone } from "@/lib/utils";

const footerNav = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/demos", label: "Concept demos" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-ink-950 text-paper-100">
      <div className="container-page grid gap-12 py-14 sm:py-16 lg:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <Brand light />
          <p className="mt-6 max-w-sm text-sm leading-6 text-paper-200/80">
            I build websites for business owners in Anambra and across Nigeria.
            You talk to me from the first message to launch — no account manager
            in between.
          </p>
          <p className="mt-5 text-sm text-paper-200/70">
            Based in {siteConfig.location}.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-accent-300">
            Pages
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-paper-200/80 transition hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-accent-300">
            Talk to me
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={`tel:${siteConfig.phoneInternational}`}
                className="inline-flex items-center gap-2 text-paper-200/80 transition hover:text-white"
              >
                <PhoneIcon className="h-4 w-4 text-accent-300" />
                {formatPhone(siteConfig.phone)}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 break-all text-paper-200/80 transition hover:text-white"
              >
                <MailIcon className="h-4 w-4 shrink-0 text-accent-300" />
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-paper-200/80 transition hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4 text-accent-300" />
                WhatsApp
              </a>
            </li>
          </ul>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-300">
              Find me
            </p>
            <SocialLinks variant="dark" className="mt-3" />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-paper-200/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            Concept demos on this site are fictional and clearly labelled.
          </p>
        </div>
      </div>
    </footer>
  );
}
