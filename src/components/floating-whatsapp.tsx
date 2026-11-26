import { WhatsAppIcon } from "@/components/icons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function FloatingWhatsApp() {
  return (
    <aside
      aria-label="Quick contact"
      className="fixed bottom-5 right-5 z-50 sm:bottom-7 sm:right-7"
    >
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp me — chat with Francis on WhatsApp"
        title="Chat with Francis on WhatsApp"
        className="inline-flex min-h-[3.5rem] items-center gap-2 rounded-full bg-accent-600 px-4 text-sm font-bold text-ink-950 shadow-soft transition hover:-translate-y-0.5 hover:bg-accent-500"
      >
        <WhatsAppIcon className="h-6 w-6" />
        <span className="hidden sm:inline">WhatsApp me</span>
      </a>
    </aside>
  );
}
