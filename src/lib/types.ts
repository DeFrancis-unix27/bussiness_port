export type ProjectStatus = "completed" | "in-progress";

/**
 * Personal projects are the only kind currently published. The type exists so
 * a future client project can never be mistaken for personal work.
 */
export type ProjectKind = "personal" | "client";

export type ProjectNote = {
  title: string;
  body: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  type: string;
  tags: string[];
  techStack: string[];
  liveUrl: string | null;
  sourceUrl: string | null;
  status: ProjectStatus;
  image: string | null;
  gallery: string[];
  featured: boolean;
  kind: ProjectKind;
  notes: ProjectNote[];
};

export type PricingPlan = {
  id: string;
  name: string;
  price: number | null;
  currency: string;
  includes: string[];
  highlight: boolean;
};
