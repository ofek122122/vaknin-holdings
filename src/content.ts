// All site copy lives here — edit this file to change any text on the site.

export const brand = {
  name: "Vaknin",
  sub: "Holdings",
  tagline: "A place for your dream",
};

export const nav = [
  { label: "About Us", href: "/#about" },
  { label: "Our Vision", href: "/#vision" },
  { label: "The Journey", href: "/#journey" },
  { label: "FAQs", href: "/#faq" },
];

export const navCta = { label: "Your First Step", href: "/#contact" };

export const hero = {
  eyebrow: "Vaknin Holdings · Land & Possibility",
  titleA: "Every home begins with a dream.",
  titleB: "Every dream begins with land.",
  lead: "Room to grow. A place to belong. A place of your own.",
  body: "The American dream starts with a piece of land — and the possibility of seeing your future home in it.",
  primary: { label: "Explore the Journey", href: "#journey" },
  secondary: { label: "Discover Our Vision", href: "#vision" },
  image: "/images/family-opening-full.webp",
  imageAlt:
    "A young family, with their daughter on her father’s shoulders, looking over a marked plot and green fields at sunset",
};

export const highlights = {
  label: "A place to call your own",
  items: ["Land in the United States", "A vision for tomorrow", "Room for your story"],
};

// Words that scroll across the moving band (all from the original site).
export const marquee = [
  "Room to grow",
  "A place to belong",
  "A place of your own",
  "Land in the United States",
  "A vision for tomorrow",
  "Room for your story",
];

export const about = {
  eyebrow: "About the Company",
  title: "Vaknin Holdings LLC",
  body: "VAKNIN HOLDINGS LLC is a U.S. company formed in the State of New York on March 12, 2015. The company is engaged in real estate, acquiring and selling land in the United States. Its activities include evaluating market opportunities, reviewing property information, coordinating due diligence, and marketing land to individual buyers and investors.",
  formed: { year: 2015, label: "Formed March 12, 2015" },
  facts: [
    { label: "State of formation", value: "New York" },
    { label: "Focus", value: "Land in the United States" },
    { label: "Serving", value: "Individual buyers & investors" },
  ],
  activities: [
    "Evaluating market opportunities",
    "Reviewing property information",
    "Coordinating due diligence",
    "Marketing land to individual buyers & investors",
  ],
};

export const vision = {
  eyebrow: "Vaknin Holdings · Our Vision",
  titleA: "You see an open field.",
  titleB: "We see a beginning.",
  paragraphs: [
    "Sometimes all it takes is a moment looking toward the horizon to imagine a home, a backyard, a child growing up, and a life built at your own pace.",
    "That is the idea behind Vaknin Holdings: connecting the dream of a place of your own with the possibilities of land in the United States. Start with the land, understand the possibilities, and give your dream a clear direction.",
  ],
  quoteA: "The house isn’t here yet.",
  quoteB: "But your story has already begun.",
  caption: "An image of possibility · A place to start imagining",
  // 2 × 2 collage, in reading order: top-left, top-right, bottom-left, bottom-right.
  collage: [
    { src: "/images/vision-field.webp", alt: "An open green field with a staked-out plot at golden hour, rolling hills behind" },
    { src: "/images/vision-family.webp", alt: "A young family looking out over open land toward a small town on a sunny day" },
    { src: "/images/vision-day.webp", alt: "The family standing in a green park-like field on a bright day" },
    { src: "/images/vision-sunset.webp", alt: "The family watching the sunset over rolling countryside" },
  ],
};

export const neighborhood = {
  eyebrow: "From Land to Everyday Life",
  titleA: "Imagine a neighborhood.",
  titleB: "Imagine a life here.",
  body: "Where there is open land today, imagine tomorrow: homes, gardens, children on bicycles, and neighbors who become friends. More than a place to live — a place to belong.",
  disclaimer:
    "Concept visualization only. This image does not depict a neighborhood or project developed by the company.",
  image: "/images/living-neighborhood.webp",
  imageAlt:
    "Illustrative vision of a lively American neighborhood with single-story homes, families, and a child on a bicycle",
};

export const journey = {
  eyebrow: "From a Dream to a First Step",
  title: "A clear path starts with the right questions.",
  intro: "Before choosing land, think about what you want to build — and how you want to live.",
  steps: [
    {
      title: "Define Your Dream",
      body: "A future home, a long-term plan, or land to hold? Start with your goals, your budget, and the setting that feels right for you.",
    },
    {
      title: "Explore the Location",
      body: "Explore the area, access to the property, nearby services, and the distance to the places that matter to you.",
    },
    {
      title: "Understand the Details",
      body: "Review ownership, zoning, building requirements, utilities, and property-specific restrictions with qualified local professionals.",
    },
    {
      title: "Make an Informed Choice",
      body: "Bring the information together, understand the costs and terms, and move forward when you have a clear picture.",
    },
  ],
};

export const faq = {
  eyebrow: "Before You Begin",
  titleA: "Big dreams.",
  titleB: "Straightforward questions.",
  intro: "Getting to know a property starts with clear information.",
  items: [
    {
      q: "What should I check before buying land?",
      a: "Review title, permitted uses, legal access, utilities, environmental restrictions, taxes, and ongoing expenses. The specific checks depend on the property and its location.",
    },
    {
      q: "Can I build a home on any vacant lot?",
      a: "No. Buildability depends on local planning rules, site conditions, utilities, and permits. A vacant lot is not necessarily a buildable lot.",
    },
    {
      q: "How do I choose the right area?",
      a: "Start with your preferred lifestyle and budget, then consider access, services, community character, and local conditions. Every family has its own priorities.",
    },
    {
      q: "Is the property pictured here available for sale?",
      a: "The images on this site were created to illustrate our vision. They do not depict properties offered for sale or projects developed by the company. Any property listings will be presented separately with details specific to each parcel.",
    },
  ],
};

export const story = {
  eyebrow: "The Same Family. A New Chapter.",
  titleA: "What begins as a dream",
  titleB: "can become a home.",
  body: "The years pass. Your little girl grows. And one day, standing in front of the home you imagined, you can see just how far you have come together.",
  disclaimer:
    "Concept visualization only. The family story and home were created to illustrate the vision.",
  image: "/images/dream-home.webp",
  imageAlt:
    "Illustrative scene of the family a few years later, holding hands in front of their new Craftsman home at sunset",
};

export const contact = {
  eyebrow: "Your Land. Your Next Chapter.",
  title: "Give your dream a place to grow.",
  body: "Before the house, before the plans, before the key in the door — there is a moment when you decide to begin.",
  cta: "Plan Your Next Step",
  // TODO: add real contact details (email / phone) when available.
  email: "",
  phone: "",
  comingSoon: "Contact details coming soon.",
};

// The "Plan Your Next Step" pop-up form.
export const form = {
  title: "Plan your next step",
  intro: "Leave your details and tell us what you have in mind. We will get back to you.",
  fields: {
    name: "Full name",
    email: "Email",
    phone: "Phone number",
    message: "How can we help?",
    messagePlaceholder: "Tell us about the land you are looking for, your plans, budget or timing…",
  },
  submit: "Send details",
  sending: "Sending…",
  successTitle: "Thank you",
  successBody: "Your details were sent. We will be in touch soon.",
  errorBody: "Something went wrong and your details were not sent. Please try again.",
  notConnected: "This form is not connected yet, so your details were not sent.",
  // Submissions go to the site's own email function (api/contact.ts). The recipient
  // address and the sending account are set in Vercel → Settings → Environment Variables.
  endpoint: "/api/contact",
  // Extra fields sent with every submission (e.g. { access_key: "..." } for Web3Forms).
  extra: {} as Record<string, string>,
  // EmailJS (emailjs.com): when serviceId, templateId and publicKey are all set, the
  // form sends through EmailJS instead of the endpoint above. These are public values.
  emailjs: {
    serviceId: "service_xbv2sob",
    templateId: "template_oh11ich",
    publicKey: "DwVn-W_y7y5sefaZa",
  },
};

// Company details used on the legal pages.
export const company = {
  legalName: "Vaknin Holdings LLC",
  state: "New York",
  formed: "March 12, 2015",
  // TODO: add a public email for privacy / accessibility requests when available.
  email: "",
  site: "vaknin-holdings.vercel.app",
};

export const legalNav = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Accessibility", href: "/accessibility" },
];

export const footer = {
  copyright: `© ${new Date().getFullYear()} Vaknin Holdings. All rights reserved.`,
};
