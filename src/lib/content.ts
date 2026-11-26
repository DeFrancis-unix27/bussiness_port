export const audiences = [
  {
    name: "Hospitals and clinics",
    description:
      "Patients check your services, the doctors on duty and your opening hours before they leave the house. Give them that, plus a simple way to book.",
  },
  {
    name: "Schools",
    description:
      "Parents compare schools on a phone. Show your programmes, how to apply and who to ask, so an enquiry does not disappear into a WhatsApp forward.",
  },
  {
    name: "Law firms",
    description:
      "A client wants to know what you handle and whether you are the right person to call. Say it plainly, then give them one obvious way to reach you.",
  },
  {
    name: "Shops",
    description:
      "Show what you actually stock, with photos and prices where you can, and let the customer send the item straight to your WhatsApp.",
  },
  {
    name: "Food businesses",
    description:
      "A menu that opens fast and reads well on a phone. The customer picks what they want and sends the order. No account, no checkout, no long form.",
  },
  {
    name: "Auto-parts traders",
    description:
      "Buyers often know the part number, not the name. Give them a catalogue with fitment notes and a quick way to ask if it is in stock.",
  },
];

export const services = [
  {
    slug: "business-websites",
    title: "Business websites",
    short:
      "A website that tells a customer what you do, where you are and how to reach you, without making them work for it.",
    description:
      "Most of the questions you answer on the phone can sit on one page: what you do, who it is for, where you are, when you are open, and how to reach you. I build the site around those answers, not around a template full of sections you will never use.",
    forWho:
      "Hospitals, schools, law firms, shops, food businesses, auto-parts traders, and other businesses that run on enquiries rather than online checkout.",
    whatYouGet: [
      "A home page that says what you do in the first screen",
      "Pages for your services, programmes or products",
      "WhatsApp and call buttons where people actually look for them",
      "A contact form that opens WhatsApp with the details filled in",
      "A layout built on a phone first, then checked on a desktop",
      "Page titles, descriptions and a sitemap so search engines can read the site",
    ],
  },
  {
    slug: "ecommerce-whatsapp-ordering",
    title: "E-commerce with WhatsApp ordering",
    short:
      "A catalogue where a customer picks what they want and sends the list to your WhatsApp.",
    description:
      "If people already order by messaging you, a full checkout can add work for both sides. I build a catalogue that keeps the habit: browse, add to a list, send it. You confirm stock and payment in chat, the way you already do.",
    forWho:
      "Shops, food businesses and traders who take orders through WhatsApp.",
    whatYouGet: [
      "Product, menu or parts pages with photos and prices",
      "A shortlist the customer can build before sending",
      "An order summary that opens in your WhatsApp",
      "A layout that works on a small, slow phone",
      "A visible way to ask a question before ordering",
    ],
  },
  {
    slug: "website-fixes",
    title: "Fixing broken or slow websites",
    short:
      "For a site that is broken, slow, or embarrassing to send to a customer.",
    description:
      "I start by looking at what is actually wrong: links that go nowhere, pages that break on a phone, forms that do not submit, images that take forever. Then I tell you what I found, what I would fix first, and what it will take.",
    forWho:
      "Business owners who already have a site but avoid sharing the link.",
    whatYouGet: [
      "A pass through the pages, links and forms",
      "Fixes for broken layouts and phone problems",
      "A short note explaining what changed",
      "A list of anything that needs your decision",
    ],
  },
  {
    slug: "speed-optimisation",
    title: "Website speed optimisation",
    short:
      "Make a slow site lighter, especially on mobile data.",
    description:
      "When a page takes too long to open on a phone, people leave before they see your name. I look for oversized images, scripts you do not need and anything blocking the first screen, then fix the biggest problems first.",
    forWho:
      "Businesses with an existing website that feels slow on a phone.",
    whatYouGet: [
      "A look at the main speed problems",
      "Image and asset cleanup",
      "Removal of scripts that are not doing anything useful",
      "A before-and-after check on the pages I touched",
    ],
  },
] as const;

export const processSteps = [
  {
    number: "01",
    title: "We talk",
    description:
      "Tell me what the business does, what is not working, and what you want a customer to do on the site. A WhatsApp voice note is fine.",
  },
  {
    number: "02",
    title: "I plan and quote",
    description:
      "I write down the pages and features, then send you a price before I start. If something does not make sense, say so.",
  },
  {
    number: "03",
    title: "I build and keep you updated",
    description:
      "You see the site as it comes together, not just at the end. Ask questions whenever; I would rather answer early than rebuild later.",
  },
  {
    number: "04",
    title: "You review and we launch",
    description:
      "We go through it together on your phone. Once you are happy, I put it live and show you how to update what you need.",
  },
] as const;

// TODO: Do not add turnaround times, payment terms or support promises here
// until they are confirmed in CONTENT_TODO.md.
export const faqs = [
  {
    question: "Will my website work on a phone?",
    answer:
      "Yes. Most people will open the link from WhatsApp, so I start with the phone layout. If it does not work there, it does not work.",
  },
  {
    question: "Do I need to be in Anambra to work with you?",
    answer:
      "No. I am based in Anambra, and most of the work can be done over WhatsApp or a call.",
  },
  {
    question: "What do you need from me to start?",
    answer:
      "Your business name, what you do, your phone number, and any photos or logo you already have. If you do not have photos, we will figure out the best option together.",
  },
  {
    question: "Can you work on my existing website?",
    answer:
      "Yes. Send me the link and tell me what is bothering you. I will look and tell you what I can fix, even if the answer is not much.",
  },
  {
    question: "How do we communicate?",
    answer:
      "Mostly WhatsApp. For bigger projects we can jump on a call when typing gets in the way.",
  },
  {
    question: "What happens after I send the contact form?",
    answer:
      "It checks your details in the browser, then opens WhatsApp with the message already written. Nothing is sent until you press send there. There is no inbox on this site.",
  },
  {
    question: "Are the projects on this site client work?",
    answer:
      "No. Everything on the Projects page is my own build. Most have a live link and a public repo you can open. I don't put up fake logos or made-up testimonials.",
  },
] as const;

export const aboutSkills = [
  "Next.js and React",
  "TypeScript",
  "Tailwind CSS",
  "Responsive design",
  "Accessibility",
  "Performance",
  "Search engine basics",
  "API integration",
] as const;
