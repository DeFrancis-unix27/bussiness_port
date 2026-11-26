import { siteConfig } from "@/config";

export function buildWhatsAppUrl(
  message: string = siteConfig.defaultWhatsAppMessage,
) {
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildEnquiryWhatsAppMessage(input: {
  name: string;
  business: string;
  phone: string;
  email?: string;
  need: string;
  budget: string;
  message: string;
}) {
  const lines = [
    "Hello Francis, I just used the form on your website.",
    "",
    `Name: ${input.name}`,
    `Business: ${input.business}`,
    `Phone: ${input.phone}`,
    input.email ? `Email: ${input.email}` : "",
    `What I need: ${input.need}`,
    `Budget: ${input.budget}`,
    "",
    `Message: ${input.message}`,
  ].filter((line) => line !== "");

  return buildWhatsAppUrl(lines.join("\n"));
}

export function buildProjectWhatsAppUrl(projectTitle: string) {
  return buildWhatsAppUrl(
    `Hello Francis, I saw the "${projectTitle}" project on your website. I want something like it for my business.`,
  );
}
