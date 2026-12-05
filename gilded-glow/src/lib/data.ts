/* ============================================================
   Gilded Glow — Brand content & data
   All photography via Unsplash (verified to resolve 200).
   ============================================================ */

/** Build an Unsplash URL at a given width. */
const U = (id: string, w = 1200): string =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

/* ---------- Types ---------- */

export type PortfolioCategory =
  | "bridal"
  | "engagement"
  | "reception"
  | "editorial";

export interface PortfolioItem {
  id: string;
  title: string;
  brideName: string;
  category: PortfolioCategory;
  categoryLabel: string;
  city: string;
  finish: string;
  hairCredits: string;
  drapingCredits: string;
  imageUrl: string;
  /** layout hint for the editorial masonry grid */
  aspect: "tall" | "wide" | "square";
}

export interface TransformationProduct {
  name: string;
  purpose: string;
}

export interface Transformation {
  id: string;
  name: string;
  tagline: string;
  beforeImage: string;
  afterImage: string;
  description: string;
  products: TransformationProduct[];
}

export interface Package {
  id: string;
  name: string;
  priceFrom: string;
  tagline: string;
  features: string[];
  highlight?: boolean;
}

export interface Testimonial {
  id: string;
  brideName: string;
  city: string;
  venue: string;
  quote: string;
  portrait: string;
}

export interface InstaPost {
  id: string;
  imageUrl: string;
  caption: string;
}

/* ---------- Portfolio ---------- */

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: "p1",
    title: "Udaipur Royal Bridal",
    brideName: "Ananya",
    category: "bridal",
    categoryLabel: "Bridal",
    city: "Udaipur",
    finish: "Airbrush HD",
    hairCredits: "Sculpted bun with jasmine & gold kalire",
    drapingCredits: "Double dupatta — Banarasi silk",
    imageUrl: U("1556228720-195a672e8a03", 1200),
    aspect: "tall",
  },
  {
    id: "p2",
    title: "Delhi Engagement Glow",
    brideName: "Meher",
    category: "engagement",
    categoryLabel: "Engagement & Sangeet",
    city: "Delhi NCR",
    finish: "Dewy HD",
    hairCredits: "Soft waves with fresh florals",
    drapingCredits: "Single drape — organza saree",
    imageUrl: U("1494790108377-be9c29b29330", 1200),
    aspect: "wide",
  },
  {
    id: "p3",
    title: "Mumbai Reception Shimmer",
    brideName: "Riya",
    category: "reception",
    categoryLabel: "Reception",
    city: "Mumbai",
    finish: "Airbrush + Strobing",
    hairCredits: "Hollywood waves, crystal pins",
    drapingCredits: "Gown styling",
    imageUrl: U("1531746020798-e6953c6e8e04", 1200),
    aspect: "tall",
  },
  {
    id: "p4",
    title: "Editorial Couture",
    brideName: "Zoya",
    category: "editorial",
    categoryLabel: "Editorial & Party",
    city: "Mumbai Studio",
    finish: "Editorial Matte",
    hairCredits: "Slick back with extensions",
    drapingCredits: "Stylist-led couture",
    imageUrl: U("1519225421980-715cb0215aed", 1200),
    aspect: "square",
  },
  {
    id: "p5",
    title: "Jaipur Sangeet Radiance",
    brideName: "Kavya",
    category: "engagement",
    categoryLabel: "Engagement & Sangeet",
    city: "Jaipur",
    finish: "Dewy HD",
    hairCredits: "Half-up maang tikka styling",
    drapingCredits: "Lehenga dupatta — double pinned",
    imageUrl: U("1465495976277-4387d4b0b4c6", 1200),
    aspect: "tall",
  },
  {
    id: "p6",
    title: "Goa Destination Bridal",
    brideName: "Tara",
    category: "bridal",
    categoryLabel: "Bridal",
    city: "Goa",
    finish: "Airbrush HD",
    hairCredits: "Boho braid with baby breath",
    drapingCredits: "Flowy tulle dupatta",
    imageUrl: U("1438761681033-6461ffad8d80", 1200),
    aspect: "wide",
  },
  {
    id: "p7",
    title: "Bengaluru Reception",
    brideName: "Aditi",
    category: "reception",
    categoryLabel: "Reception",
    city: "Bengaluru",
    finish: "Soft Glam Airbrush",
    hairCredits: "Voluminous blowout",
    drapingCredits: "Indo-western gown drape",
    imageUrl: U("1502823403499-6ccfcf4fb453", 1200),
    aspect: "tall",
  },
  {
    id: "p8",
    title: "Hyderabad Editorial",
    brideName: "Sara",
    category: "editorial",
    categoryLabel: "Editorial & Party",
    city: "Hyderabad",
    finish: "Editorial HD",
    hairCredits: "Polished low chignon",
    drapingCredits: "Concept shoot styling",
    imageUrl: U("1487412947147-5cebf100ffc2", 1200),
    aspect: "square",
  },
  {
    id: "p9",
    title: "Kolkata Heritage Bridal",
    brideName: "Roshni",
    category: "bridal",
    categoryLabel: "Bridal",
    city: "Kolkata",
    finish: "HD Glow",
    hairCredits: "Traditional Bengali bun",
    drapingCredits: "Red Banarasi with borla",
    imageUrl: U("1607082348824-0a96f2a4b9da", 1200),
    aspect: "tall",
  },
  {
    id: "p10",
    title: "Chandigarh Cocktail",
    brideName: "Naina",
    category: "editorial",
    categoryLabel: "Editorial & Party",
    city: "Chandigarh",
    finish: "HD Party Glam",
    hairCredits: "Textured curls",
    drapingCredits: "Cocktail gown",
    imageUrl: U("1517841905240-472988babdf9", 1200),
    aspect: "wide",
  },
  {
    id: "p11",
    title: "Jodhpur Sangeet Glow",
    brideName: "Ishita",
    category: "engagement",
    categoryLabel: "Engagement & Sangeet",
    city: "Jodhpur",
    finish: "Dewy HD",
    hairCredits: "Fishtail braid with marigolds",
    drapingCredits: "Mirror-work lehenga",
    imageUrl: U("1524504388940-b1c1722653e1", 1200),
    aspect: "tall",
  },
  {
    id: "p12",
    title: "Pune Reception Elegance",
    brideName: "Devika",
    category: "reception",
    categoryLabel: "Reception",
    city: "Pune",
    finish: "Airbrush Glow",
    hairCredits: "Soft curls side-swept",
    drapingCredits: "Pastel gown drape",
    imageUrl: U("1544005313-94ddf0286df2", 1200),
    aspect: "square",
  },
  {
    id: "p13",
    title: "Lucknow Royal Bridal",
    brideName: "Aisha",
    category: "bridal",
    categoryLabel: "Bridal",
    city: "Lucknow",
    finish: "Airbrush HD",
    hairCredits: "Nawabi updo with pearl strings",
    drapingCredits: "Velvet dupatta drape",
    imageUrl: U("1556909114-f6e7ad7d3136", 1200),
    aspect: "tall",
  },
  {
    id: "p14",
    title: "Ahmedabad Sangeet",
    brideName: "Pari",
    category: "engagement",
    categoryLabel: "Engagement & Sangeet",
    city: "Ahmedabad",
    finish: "Dewy HD",
    hairCredits: "Garba-ready open curls",
    drapingCredits: "Bandhani drape",
    imageUrl: U("1522335789203-aabd1fc54bc9", 1200),
    aspect: "wide",
  },
];

/* ---------- Transformations (Before / After) ---------- */

export const TRANSFORMATIONS: Transformation[] = [
  {
    id: "t1",
    name: "Royal Bridal HD Glow",
    tagline: "Traditional red & gold bridal glam",
    beforeImage: U("1463320726281-696a485928c7", 1400),
    afterImage: U("1559827260-dc66d52bef19", 1400),
    description:
      "From bare, freshly-prepped skin to a luminous, dewy traditional bridal finish with HD base, kohl-defined eyes and a deep rouge lip.",
    products: [
      { name: "Charlotte Tilbury Magic Cream", purpose: "Skin Prep" },
      { name: "Giorgio Armani Luminous Silk Foundation", purpose: "HD Base" },
      { name: "NARS Radiant Creamy Concealer", purpose: "Under-eye & Correct" },
      { name: "Huda Beauty Obsessions Palette — Rose Gold", purpose: "Eye Detail" },
      { name: "MAC Matte Lipstick — Mehr", purpose: "Lip" },
    ],
  },
  {
    id: "t2",
    name: "Reception Soft Glam & Airbrush",
    tagline: "Luminous evening shimmer",
    beforeImage: U("1500917293891-ef795e70e1f6", 1400),
    afterImage: U("1531572753322-ad063cecc140", 1400),
    description:
      "A natural, even skin base elevated with airbrush foundation, strobing highlighter and a soft shimmering eye for reception lighting.",
    products: [
      { name: "Bobbi Brown Vitamin Enriched Face Base", purpose: "Skin Prep" },
      { name: "Dior Backstage Airflash Foundation", purpose: "Airbrush Base" },
      { name: "Laura Mercier Translucent Setting Powder", purpose: "Set" },
      { name: "Charlotte Tilbury Hollywood Flawless Filter", purpose: "Strobe" },
      { name: "MAC In Extreme Dimension Lash", purpose: "Lashes" },
    ],
  },
  {
    id: "t3",
    name: "Engagement / Sangeet Dewy Look",
    tagline: "Fresh-faced festive dewy glam",
    beforeImage: U("1496062031456-07b8f162a322", 1400),
    afterImage: U("1517849845537-4d257902454a", 1400),
    description:
      "Fresh, breathable skin with a dewy finish, soft bronze eye and a warm coral lip — perfect for daytime engagements and sangeet photography.",
    products: [
      { name: "Tatcha The Silk Canvas Primer", purpose: "Skin Prep" },
      { name: "NARS Natural Radiant Foundation", purpose: "Dewy Base" },
      { name: "Huda Beauty Tantour", purpose: "Bronze & Contour" },
      { name: "Dior 5-Colour Eyeshadow — Bronze", purpose: "Eye" },
      { name: "Charlotte Tilbury Pillow Talk Lip", purpose: "Lip" },
    ],
  },
];

/* ---------- Packages ---------- */

export const PACKAGES: Package[] = [
  {
    id: "pkg-cocktail",
    name: "Signature Party / Cocktail Glam",
    priceFrom: "₹15,000",
    tagline: "Effortless HD glam for parties & cocktail evenings",
    features: [
      "HD Makeup Application",
      "Hairstyling included",
      "Premium Lashes",
      "Draping (saree / gown)",
      "Touch-up touch-in kit",
    ],
  },
  {
    id: "pkg-engagement",
    name: "Engagement / Roka / Sangeet Luxe",
    priceFrom: "₹25,000",
    tagline: "Dewy HD or airbrush for your pre-wedding celebrations",
    features: [
      "HD or Airbrush Makeup",
      "Premium Lashes",
      "Hair Extensions & Styling",
      "Dupatta / Saree Draping",
      "Lighting-tested finish",
    ],
  },
  {
    id: "pkg-bridal",
    name: "The Royal Bridal Package (Single Day)",
    priceFrom: "₹55,000",
    tagline: "The complete bridal-day artistry experience",
    highlight: true,
    features: [
      "Airbrush / HD Bridal Makeup",
      "Luxury Skin Prep Ritual",
      "Custom Bridal Hairdo",
      "Double Dupatta & Jewellery Setting",
      "On-day Touch-up Kit",
    ],
  },
  {
    id: "pkg-trousseau",
    name: "Complete Wedding Trousseau (3–4 Functions)",
    priceFrom: "₹1,80,000",
    tagline: "End-to-end artistry across your entire wedding",
    features: [
      "Engagement + Haldi/Mehendi",
      "Bridal + Reception",
      "Priority date blocking",
      "Complimentary bridal trial",
      "Dedicated assistant on bridal day",
    ],
  },
];

/* ---------- Testimonials ---------- */

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "tm1",
    brideName: "Ananya R.",
    city: "Delhi NCR",
    venue: "Udaipur Royal Wedding",
    quote:
      "Shivangi made me feel like the most beautiful version of myself. The HD base lasted through tears, hugs and 14 hours of dancing — not a single crease.",
    portrait: U("1494790108377-be9c29b29330", 300),
  },
  {
    id: "tm2",
    brideName: "Meher S.",
    city: "Udaipur",
    venue: "City Palace Wedding",
    quote:
      "Her understanding of Indian skin tones is unmatched. No grey, no cakey layers — just radiant, lit-from-within skin that photographed flawlessly.",
    portrait: U("1438761681033-6461ffad8d80", 300),
  },
  {
    id: "tm3",
    brideName: "Riya M.",
    city: "Mumbai",
    venue: "Reception at The Leela",
    quote:
      "The airbrush finish was pure magic under the reception lights. Every guest asked who did my makeup. Shivangi is an absolute artist.",
    portrait: U("1531746020798-e6953c6e8e04", 300),
  },
  {
    id: "tm4",
    brideName: "Kavya T.",
    city: "Jaipur",
    venue: "Sangeet at Rambagh Palace",
    quote:
      "From the skin prep to the final lip — every detail was intentional. The dewy sangeet look was exactly what I dreamed of. Forever grateful.",
    portrait: U("1465495976277-4387d4b0b4c6", 300),
  },
];

/* ---------- Instagram Wall ---------- */

export const INSTA_POSTS: InstaPost[] = [
  {
    id: "ig1",
    imageUrl: U("1607082348824-0a96f2a4b9da", 700),
    caption: "Kolkata heritage bridal — red Banarsi & borla",
  },
  {
    id: "ig2",
    imageUrl: U("1519225421980-715cb0215aed", 700),
    caption: "Editorial couture — matte drama",
  },
  {
    id: "ig3",
    imageUrl: U("1524504388940-b1c1722653e1", 700),
    caption: "Jodhpur sangeet — mirror work & marigolds",
  },
  {
    id: "ig4",
    imageUrl: U("1544005313-94ddf0286df2", 700),
    caption: "Pune reception — airbrush glow",
  },
  {
    id: "ig5",
    imageUrl: U("1517841905240-472988babdf9", 700),
    caption: "Chandigarh cocktail glam",
  },
  {
    id: "ig6",
    imageUrl: U("1556909114-f6e7ad7d3136", 700),
    caption: "Lucknow nawabi bridal",
  },
  {
    id: "ig7",
    imageUrl: U("1522335789203-aabd1fc54bc9", 700),
    caption: "Ahmedabad garba glow",
  },
  {
    id: "ig8",
    imageUrl: U("1499914485622-a88fac536970", 700),
    caption: "Detail — eye makeup close-up",
  },
];

/* ---------- Press ---------- */

export const PRESS_LOGOS: string[] = [
  "WedMeGood",
  "WeddingSutra",
  "VOGUE India",
  "Harper's Bazaar Bride",
  "Brides Today",
  "The Knot",
];

/* ---------- Vanity Brands ---------- */

export const VANITY_BRANDS: string[] = [
  "Charlotte Tilbury",
  "NARS",
  "Dior Backstage",
  "MAC Cosmetics",
  "Huda Beauty",
  "Giorgio Armani",
  "Bobbi Brown",
  "Laura Mercier",
];

/* ---------- Nav links ---------- */

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Portfolio", href: "#portfolio" },
  { label: "Transformations", href: "#transformations" },
  { label: "Bridal Packages", href: "#packages" },
  { label: "The Vanity", href: "#vanity" },
  { label: "Feature Wall", href: "#feature-wall" },
  { label: "About Shivangi", href: "#about" },
];

/* ---------- Shared constants ---------- */

export const WHATSAPP_NUMBER = "919999999999";
export const ARTIST_HANDLE = "@gildedglowbyshivangi";
export const INSTAGRAM_URL = "https://instagram.com/gildedglowbyshivangi";

/** Build a WhatsApp deep link with a pre-filled message. */
export function waLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
