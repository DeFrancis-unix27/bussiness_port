import type { Project } from "@/lib/types";

/**
 * Curated personal projects, mostly from github.com/DeFrancis-unix27.
 *
 * These are not client work. Most entries link to a live deployment and a
 * public repository; where the repository is private, only the live site is
 * linked. Do not add a project, metric or claim that cannot be checked
 * through one of those links.
 */
export const projects: Project[] = [
  {
    slug: "de-vibes-venture",
    title: "De Vibes Venture",
    summary:
      "A live bakery and catering site with a product menu, training pages, a gallery and WhatsApp-first ordering.",
    description:
      "De Vibes Venture is a live site for a baking, confectionery and snacks business in Nnewi. It brings the products, the practical training offer, a gallery and the contact route together in one place.\n\nEach menu item opens a WhatsApp order message, the training page explains what the practical sessions cover and takes applications, and the contact form prepares the enquiry in WhatsApp. It is a real business site, not one of the concept demos.",
    type: "Bakery & catering",
    tags: ["Business site", "Menu", "Training", "Personal project"],
    techStack: ["Next.js", "Tailwind CSS", "Cloudinary"],
    liveUrl: "https://devibeventure.vercel.app/",
    sourceUrl: null,
    status: "completed",
    image: "/images/projects/de-vibes-venture.jpg",
    gallery: [],
    featured: true,
    kind: "personal",
    notes: [
      {
        title: "Why I built it",
        body: "The site is built around the conversation a customer has before ordering: see the products, understand the training, then send a message that is already filled in. I wanted that handover to take one tap.",
      },
      {
        title: "What it does",
        body: "A product menu with an order link on every item, a training page covering parfait, yogurt cake, cake baking and decoration, pastries, snacks and small chops, a gallery, and a contact form that prepares the enquiry in WhatsApp.",
      },
      {
        title: "What I would change",
        body: "The video section is still a placeholder, so the next step is real footage from a training session. I would also keep the menu in one content source so prices and seasonal items can change without editing each page.",
      },
    ],
  },
  {
    slug: "testprep",
    title: "TestPrep",
    summary:
      "A computer-based test practice app for working through exam-style questions in one place.",
    description:
      "TestPrep is a personal project built around computer-based testing (CBT). It gives a student one place to open practice questions, answer them and move through a session without jumping between PDFs and chat groups.\n\nThe live deployment is the clearest way to see it. It is a personal build, not client work.",
    type: "Education",
    tags: ["CBT practice", "Exam prep", "Personal project"],
    techStack: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://testpreps.vercel.app",
    sourceUrl: "https://github.com/DeFrancis-unix27/CBT-Innovation",
    status: "completed",
    image: "/images/projects/testprep.jpg",
    gallery: [],
    featured: true,
    kind: "personal",
    notes: [
      {
        title: "Why I built it",
        body: "I wanted a cleaner way to practise CBT-style questions. Most of the practice material I found was scattered across files and screenshots, so I built the flow I wanted to use.",
      },
      {
        title: "What it does",
        body: "It puts practice questions into a single interface so a student can sit down and work through a session, especially on a phone. The point is to remove friction before the exam, not to add another account to manage.",
      },
      {
        title: "What I would change",
        body: "I would add saved progress and a clearer result summary, so a student can come back to a session and see what to revise. I would also move the questions into a proper question bank instead of keeping content in the page.",
      },
    ],
  },
  {
    slug: "food-menu",
    title: "Food Menu",
    summary:
      "A simple online menu for a campus restaurant, with food, snacks, drinks, prices and the address.",
    description:
      "A one-page menu for a restaurant at Nnewi Tech Faculty. It groups the food, snacks and drinks, shows the price beside each item and puts the address at the bottom so a customer can find the place.\n\nIt is a personal build, not client work. The restaurant name and menu come from the page content itself.",
    type: "Food & drink",
    tags: ["Menu", "Restaurant", "Personal project"],
    techStack: ["HTML", "CSS"],
    liveUrl: "https://food-menu-flame-two.vercel.app",
    sourceUrl: "https://github.com/DeFrancis-unix27/food-menu-",
    status: "completed",
    image: "/images/projects/food-menu.jpg",
    gallery: [],
    featured: true,
    kind: "personal",
    notes: [
      {
        title: "Why I built it",
        body: "A menu is one of the simplest things a food business needs online. I built this to practise laying out a lot of small items — names, prices and categories — so they stay readable on a phone.",
      },
      {
        title: "What it does",
        body: "Food, snacks and drinks are separated into groups, each item has a price, and the address sits at the end. There is no cart or checkout; the page is meant to be read, not to take payment.",
      },
      {
        title: "What I would change",
        body: "I would make the menu data-driven so the owner can update prices without editing the page, and I would add a WhatsApp order button beside each item.",
      },
    ],
  },
  {
    slug: "wizardz",
    title: "WizardZ",
    summary:
      "A digital-marketing agency landing page with services, proof logos and a consultation call to action.",
    description:
      "WizardZ is a landing page for a fictional digital-marketing agency. It presents services such as SEO, social media marketing and PPC, then repeats one clear next step: book a consultation.\n\nIt was my first Bootstrap landing page. It is a personal build, not client work.",
    type: "Marketing",
    tags: ["Landing page", "Bootstrap", "Personal project"],
    techStack: ["HTML", "CSS", "Bootstrap"],
    liveUrl: "https://wizard-z-blush.vercel.app",
    sourceUrl: "https://github.com/DeFrancis-unix27/WizardZ",
    status: "completed",
    image: "/images/projects/wizardz.jpg",
    gallery: [],
    featured: true,
    kind: "personal",
    notes: [
      {
        title: "Why I built it",
        body: "I wanted to understand how a service business turns a visitor into a conversation. A marketing agency page is a good exercise because the whole job is to explain the offer and make the next step obvious.",
      },
      {
        title: "What it does",
        body: "A hero, a services grid, a logo strip and a repeated consultation button. The layout is intentionally simple: one message, repeated, with the same action at the top and bottom.",
      },
      {
        title: "What I would change",
        body: "I would replace the placeholder brand logos with real proof, tighten the copy and make the page faster on a weak mobile connection. I would also test the consultation flow instead of leaving it as a static button.",
      },
    ],
  },
  {
    slug: "claire-portfolio",
    title: "Claire Portfolio",
    summary:
      "A portfolio template for a developer, with services, featured projects and a contact section.",
    description:
      "A portfolio template built around a fictional developer profile. It includes an about section, a services list, featured projects and a contact call to action.\n\nIt is a template, not a real client site. The testimonials on the demo page are placeholder copy, not real reviews.",
    type: "Portfolio",
    tags: ["Portfolio", "Template", "Personal project"],
    techStack: ["HTML", "CSS"],
    liveUrl: "https://potential-fishstick-phi.vercel.app",
    sourceUrl: "https://github.com/DeFrancis-unix27/potential-fishstick",
    status: "completed",
    image: "/images/projects/claire-portfolio.jpg",
    gallery: [],
    featured: false,
    kind: "personal",
    notes: [
      {
        title: "Why I built it",
        body: "I wanted to build a complete portfolio layout end to end: the sections a developer needs and the order a visitor reads them in.",
      },
      {
        title: "What it does",
        body: "A single-page template with a hero, about, services, projects, testimonials and contact. The sections are placeholders that another developer could replace with their own content.",
      },
      {
        title: "What I would change",
        body: "I would remove the placeholder testimonials, make every section editable from one content file and add a real contact form.",
      },
    ],
  },
];

export function getProject(slug: string): Project | null {
  return projects.find((project) => project.slug === slug) ?? null;
}

export const featuredProjects = projects
  .filter((project) => project.featured)
  .slice(0, 3);
