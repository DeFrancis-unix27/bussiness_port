import {
  GitHubIcon,
  GlobeIcon,
  LinkedInIcon,
  RenderIcon,
  VercelIcon,
  XIcon,
  YouTubeIcon,
} from "@/components/icons";
import { socialLinks, type SocialId } from "@/content/socials";
import { cn } from "@/lib/utils";

const icons: Record<SocialId, typeof GitHubIcon> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  x: XIcon,
  youtube: YouTubeIcon,
  portfolio: GlobeIcon,
  vercel: VercelIcon,
  render: RenderIcon,
};

export default function SocialLinks({
  variant = "light",
  className,
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {socialLinks.map((link) => {
        const Icon = icons[link.id];

        return (
          <li key={link.id}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              title={link.description}
              aria-label={link.ariaLabel ?? `${link.label} — ${link.description}`}
              className={cn(
                "inline-flex min-h-[2.75rem] items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition duration-200",
                variant === "dark"
                  ? "border-white/15 bg-white/5 text-paper-100 hover:-translate-y-0.5 hover:border-brand-300 hover:bg-white/10 hover:text-white"
                  : "border-ink-900/12 bg-white/80 text-ink-800 hover:-translate-y-0.5 hover:border-brand-400 hover:bg-brand-50 hover:text-brand-900",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{link.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
