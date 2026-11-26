import { siteConfig } from "@/config";

export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.siteUrl}/#business`,
        name: siteConfig.name,
        url: siteConfig.siteUrl,
        telephone: siteConfig.phoneInternational,
        email: siteConfig.email,
        description:
          "Website design and development for hospitals, schools, law firms, shops, food businesses and other businesses in Anambra, Nigeria.",
        areaServed: {
          "@type": "AdministrativeArea",
          name: "Anambra, Nigeria",
        },
        address: {
          "@type": "PostalAddress",
          addressRegion: "Anambra",
          addressCountry: "NG",
        },
        founder: {
          "@type": "Person",
          name: siteConfig.ownerName,
          jobTitle: siteConfig.role,
          url: siteConfig.developerPortfolioUrl,
        },
        sameAs: [
          siteConfig.githubUrl,
          siteConfig.linkedinUrl,
          siteConfig.xUrl,
          siteConfig.youtubeUrl,
          siteConfig.developerPortfolioUrl,
        ],
        priceRange: "₦150,000+",
        knowsAbout: [
          "Website design",
          "Website development",
          "E-commerce",
          "Website speed optimisation",
          "Search engine basics",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.siteUrl}/#website`,
        url: siteConfig.siteUrl,
        name: siteConfig.name,
        inLanguage: "en-NG",
        publisher: { "@id": `${siteConfig.siteUrl}/#business` },
      },
      {
        "@type": "Service",
        name: "Website design and development",
        serviceType: "Website design and development",
        provider: { "@id": `${siteConfig.siteUrl}/#business` },
        areaServed: {
          "@type": "AdministrativeArea",
          name: "Anambra, Nigeria",
        },
        description:
          "Business websites, e-commerce with WhatsApp ordering, website fixes and speed improvements.",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
