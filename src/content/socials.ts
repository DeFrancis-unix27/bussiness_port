export type SocialId =
  | "github"
  | "linkedin"
  | "x"
  | "youtube"
  | "portfolio"
  | "vercel"
  | "render";

export type SocialLink = {
  id: SocialId;
  label: string;
  href: string;
  description: string;
  ariaLabel?: string;
};

export const socialLinks: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/DeFrancis-unix27",
    description: "Repositories and code",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/francis-david-7code",
    description: "Professional profile",
  },
  {
    id: "x",
    label: "X",
    href: "https://x.com/CodeWithFrancis",
    description: "Short posts and updates",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/@codesmith_dev",
    description: "Videos and walkthroughs",
  },
  {
    id: "portfolio",
    label: "Portfolio",
    href: "https://francisdave.vercel.app",
    description: "Developer portfolio",
  }
];
