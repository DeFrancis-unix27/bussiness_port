import { siteConfig } from "@/config";
import type { PricingPlan } from "@/lib/types";

export const pricingPlans: PricingPlan[] = [
  {
    ...siteConfig.starterPlan,
    includes: [...siteConfig.starterPlan.includes],
  },
  {
    ...siteConfig.customPlan,
    includes: [...siteConfig.customPlan.includes],
  },
];
