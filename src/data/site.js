// ============================================================================
//  SINGLE SOURCE OF TRUTH — every text / link / image on the site lives here.
//  A future dashboard only has to read & write this one object (see getContent
//  in src/lib/content.js). Images: set `src` to "/images/xxx.webp" or a CDN URL.
// ============================================================================
export const SITE = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  name: "Mohamed Omar Mohsen",
  shortName: "Mohamed Mohsen",
  role: "Graphic Designer",
  locale: "en_US",
  themeColor: "#09120F",
  ogImage: "/og.jpg",
  title: "Mohamed Omar Mohsen — Graphic Designer for Social Campaigns | Saudi Market",
  description: "Mohamed Omar Mohsen is a graphic designer creating social media campaigns and visual series for clinics, real estate, hospitality and media brands in the Saudi market. 55+ projects, 1,000+ designs delivered.",
  keywords: ["Mohamed Omar", "Mohamed Mohsen", "graphic designer", "social media designer", "social campaign design", "Saudi Arabia graphic designer", "clinic social media design", "real estate design", "Hajj and Umrah design", "brand designer", "Egyptian graphic designer"],
  knowsAbout: ["Graphic design", "Social media campaigns", "Brand visuals", "Healthcare marketing design", "Real estate design", "Hospitality design"],
};

export const CONTACT = {
  whatsapp: "201097213809", // country code + number, digits only
  message: "Hi Mohamed, I saw your portfolio and would love to discuss working together.",
};

export const NAV = [
  { label: "Brands", href: "#brands" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const UI = {
  whatsapp: "WhatsApp",
  menu: "Menu",
  close: "Close",
  prev: "Previous design",
  next: "Next design",
  openGallery: "Open",
  noImages: "Designs for this folder are coming soon.",
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
  logoAlt: "Client logo",
};

export const HERO = {
  kicker: "GRAPHIC DESIGNER",
  first: "Mohamed",
  last: "Omar Mohsen",
  lead: "I design social campaigns for brands and creative teams, from the first visual idea to the final series.",
  chip: "3+ years designing for the Saudi market",
  primary: { label: "Explore my work", href: "#work" },
  secondary: { label: "WhatsApp me" }, // link is built from CONTACT
  photo: { src: "/images/mohamed.webp", alt: "Mohamed Omar Mohsen, Graphic Designer" },
  tiles: ["Ps", "Ai"],
};

// value = number the counter animates to; suffix is appended ("+")
export const STATS = [
  { value: 3, suffix: "+", label: "Years of experience", icon: "clock" },
  { value: 55, suffix: "+", label: "Projects", icon: "layers" },
  { value: 1000, suffix: "+", label: "Designs delivered", icon: "spark" },
];

// shape: circle | square | triangle | diamond | ring | pill | grid  (placeholder mark; used only when there is no `logo`)
// each brand: a `logo` image (optional) and/or a `name`
export const BRANDS = {
  label: "BRANDS I'VE WORKED WITH",
  text: "Clinics, real estate, pilgrimage services, media production and more.",
  items: ["circle", "square", "triangle", "diamond", "ring", "pill", "grid"].map((shape) => ({ shape, name: "Client logo", logo: "" })),
};

// number of images per folder (public/projects/<dir>/1.webp ... N.webp) — written automatically by scripts/convert-projects.mjs
import COUNTS from "./project-counts.json";

export const WORK = {
  title: "Selected work",
  countLabel: "FOLDERS",
  designs: "designs",
  showMore: "Show more folders",
  showLess: "Show fewer folders",
  initial: 7, // folders visible before "Show more" (only in the "All" view)
  // "All" shows the folders; every other filter shows the designs of that category as a gallery
  filters: [
    { id: "all", label: "All" },
    { id: "beauty", label: "Cosmetic & beauty" },
    { id: "dental", label: "Dental" },
    { id: "health", label: "Health & clinics" },
    { id: "property", label: "Real estate" },
    { id: "hajj", label: "Hajj & Umrah" },
    { id: "shipping", label: "Shipping" },
    { id: "home", label: "Home services" },
  ],
  // dir = folder inside public/projects  ·  count = number of images in it  ·  tone: pearl | media | belong | smile | pilgrimage | steps | soft
  // span: 2 = wide card in the "All" view (desktop).  Optional: images: [{src, alt}] to override the automatic list.
  items: [
    { id: "pearl", dir: "1", title: "Pearl & blush", sector: "Cosmetic clinics", cat: "beauty", tone: "pearl", span: 2 },
    { id: "smile", dir: "2", title: "A brighter smile", sector: "Dental care", cat: "dental", tone: "smile", span: 1 },
    { id: "soft", dir: "3", title: "Soft focus", sector: "Beauty & skincare", cat: "beauty", tone: "soft", span: 1 },
    { id: "steps", dir: "4", title: "Steps forward", sector: "Orthopedics & rehabilitation", cat: "health", tone: "steps", span: 1 },
    { id: "belong", dir: "5", title: "A place to belong", sector: "Real estate", cat: "property", tone: "belong", span: 1 },
    { id: "pilgrimage", dir: "6", title: "The pilgrimage series", sector: "Hajj & Umrah", cat: "hajj", tone: "pilgrimage", span: 1 },
    { id: "move", dir: "7", title: "On the move", sector: "Shipping & logistics", cat: "shipping", tone: "media", span: 2 },
    { id: "faith", dir: "8", title: "Journey of faith", sector: "Hajj & Umrah", cat: "hajj", tone: "belong", span: 1 },
    { id: "cool", dir: "9", title: "Cool comfort", sector: "Air conditioning", cat: "home", tone: "smile", span: 1 },
    { id: "heartbeat", dir: "10", title: "Little heartbeat", sector: "Pregnancy care", cat: "health", tone: "pearl", span: 1 },
    { id: "her", dir: "11", title: "Her wellbeing", sector: "Women's clinics", cat: "health", tone: "soft", span: 2 },
    { id: "fix", dir: "12", title: "Fix it right", sector: "Home repair & maintenance", cat: "home", tone: "steps", span: 1 },
  ].map((x) => ({ ...x, count: COUNTS[x.dir] ?? 0 })),
};

export const ABOUT = {
  badge: "ABOUT",
  title: "Behind the work",
  text: "I'm Mohamed Omar Mohsen, a graphic designer working across healthcare, property, hospitality and media. I enjoy finding the image that makes an idea click, then building a whole campaign around it.",
  chips: ["Cosmetic clinics", "Obstetrics & gynecology", "Dental", "Real estate", "Hajj & Umrah", "Media production", "Home repair & maintenance"],
  ring: "GRAPHIC DESIGNER • SAUDI MARKET • ",
  photo: { src: "/images/mohamed.webp", alt: "Mohamed Omar Mohsen portrait" },
  cards: [
    { label: "MARKET", value: "Saudi Arabia, 3+ years" },
    { label: "SECTORS", value: "7 industries" },
  ],
  tools: { label: "TOOLS", items: ["Ps", "Ai"] },
};

export const PROCESS = {
  badge: "PROCESS",
  title: "How I work with clients",
  text: "From brief to final files in six clear steps.",
  active: 4, // steps up to this number are highlighted
  steps: [
    { title: "Brief", text: "Brand, audience, and goals." },
    { title: "Moodboard", text: "Visual direction and style." },
    { title: "First Draft", text: "Initial design concepts." },
    { title: "Revisions", text: "Refining based on notes." },
    { title: "Approval", text: "Final sign-off." },
    { title: "Delivery", text: "Source and export files." },
  ],
};

export const CTA = {
  title: "Let's work together.",
  text: "Have a project in mind or a role on your creative team?",
  button: "Message on WhatsApp",
};

export const FOOTER = { copyright: "© Mohamed Omar Mohsen", top: "Back to top" };

export const DEFAULTS = { SITE, CONTACT, NAV, UI, HERO, STATS, BRANDS, WORK, ABOUT, PROCESS, CTA, FOOTER };
