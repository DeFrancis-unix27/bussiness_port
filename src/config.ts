const whatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ||
  "2347043118841";

// TODO: Replace the default with the final Vercel URL after deployment.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://francis-business-site.vercel.app";

const developerPortfolioUrl =
  process.env.NEXT_PUBLIC_DEV_PORTFOLIO_URL?.replace(/\/+$/, "") ||
  "https://francisdave.vercel.app";

export const siteConfig = {
  name: "Francis Prevail David",
  shortName: "Francis Prevail David",
  ownerName: "Francis Prevail David",
  role: "Freelance web developer",
  location: "Anambra, Nigeria",
  phone: "07043118841",
  phoneInternational: "+2347043118841",
  // Published on the public profile card at profiles-ochre.vercel.app.
  // TODO: Confirm this inbox is monitored before launch.
  email: "prevailfrancis@gmail.com",
  whatsappNumber,
  siteUrl,
  developerPortfolioUrl,
  githubUsername: "DeFrancis-unix27",
  githubUrl: "https://github.com/DeFrancis-unix27",
  linkedinUrl: "https://www.linkedin.com/in/francis-david-7code",
  xUrl: "https://x.com/CodeWithFrancis",
  youtubeUrl: "https://www.youtube.com/@codesmith_dev",
  // Private Vercel team dashboard. Visitors may be asked to sign in.
  vercelUrl: "https://vercel.com/francis-projects-e5d509a6",
  defaultWhatsAppMessage:
    "Hello Francis, I saw your website and I need a website for my business.",
  starterPrice: 150000,
  starterPlan: {
    id: "starter",
    name: "Starter",
    price: 150000,
    currency: "NGN",
    // TODO: Confirm the exact Starter inclusions and the renewal cost after year one.
    includes: [
      "Website design",
      "Website development",
      "First-year domain",
      "First-year hosting",
      "WhatsApp and call buttons",
      "Mobile-friendly pages",
    ],
    highlight: true,
  },
  customPlan: {
    id: "custom-quote",
    name: "Custom quote",
    price: null,
    currency: "NGN",
    includes: [
      "More pages or features",
      "Online shop with WhatsApp ordering",
      "Booking or enquiry forms",
      "Work on an existing website",
    ],
    highlight: false,
  },
} as const;

export type SiteConfig = typeof siteConfig;
