
export const siteUrl = "https://www.bestfreshmewa.com";

export const routes = {
  shop: "/shop-dry-fruits",
  story: "/our-story-fresh-mewa",
  shipping: "/shipping-returns-policy",
  privacy: "/privacy-policy",
  terms: "/terms-and-conditions",
} as const;
export const productPath = (slug: string) => `/shop/${slug}-makhana`;

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export const seo = {
  home: {
    title: "Fresh Mewa | Roasted Makhana & Flavoured Fox Nuts",
    description: "Buy roasted makhana online at Fresh Mewa. Explore crunchy fox nuts in Pudina, Salt & Pepper and Peri Peri flavours perfect for chai breaks, work and travel.",
  },
  shop: {
    title: "Buy Flavoured Roasted Makhana Online | Fresh Mewa",
    description: "Give your snack time a flavour upgrade! Shop crunchy roasted makhana in three delicious flavours at Fresh Mewa. Choose yours and order online.",
  },
  story: {
    title: "Our Story – Flavoured Roasted Makhana | Fresh Mewa",
    description: "Every great snack has a story! Explore how Fresh Mewa started its journey to make roasted makhana more exciting with bold flavours and no added oil or preservatives.",
  },
  shipping: {
    title: "Shipping & Returns Policy | Fresh Mewa",
    description: "Know more about Fresh Mewa online order delivery, shipping costs, dispatch information, return guidelines and refund policies before placing an order.",
  },
  privacy: {
    title: "Privacy Policy | Fresh Mewa",
    description: "Read how Fresh Mewa collects, uses and protects your personal information when you browse and order roasted makhana online.",
  },
  terms: {
    title: "Terms & Conditions | Fresh Mewa",
    description: "Read the terms for using the Fresh Mewa website and ordering roasted makhana online: orders, pricing, payment, liability and contact details.",
  },
  products: {
    "peri-peri": {
      title: "Peri Peri Makhana | Spicy Roasted Fox Nuts – Fresh Mewa",
      description: "Shop Fresh Mewa Peri Peri Makhana, a crunchy roasted fox nuts snack coated with bold peri peri spices. Perfect for anytime snacking and flavourful cravings.",
      keywords: ["Peri Peri Makhana", "peri peri roasted makhana", "peri peri makhana online", "spicy makhana", "buy peri peri makhana", "Peri peri flavour makhana"],
    },
    "salt-pepper": {
      title: "Salt & Pepper Makhana | Roasted Fox Nuts – Fresh Mewa",
      description: "Discover Fresh Mewa Salt & Pepper Makhana, featuring crunchy roasted fox nuts seasoned with the perfect blend of salt and pepper for a flavourful snack.",
      keywords: ["Salt and pepper makhana", "Salt and pepper roasted makhana", "Salt and Pepper Dry Fruits", "salt and pepper fox nuts", "buy Salt and pepper makhana"],
    },
    pudina: {
      title: "Pudina Makhana | Mint Roasted Fox Nuts | Fresh Mewa",
      description: "Enjoy crunchy roasted Pudina Makhana by Fresh Mewa, seasoned with mint and savoury spices. A refreshing fox nuts snack for everyday cravings and snack breaks.",
      keywords: ["Pudina Makhana", "Buy Pudina Makhana Online", "Crunchy Pudina Makhana", "Roasted Pudina Makhana", "Mint Flavoured Makhana"],
    },
  } as Record<string, { title: string; description: string }>,
};

export const pageMeta = ({ keywords, ...s }: { title: string; description: string; keywords?: string[] }, path: string) => ({
  ...s,
  keywords,
  alternates: { canonical: path },
  openGraph: { ...s, url: path, siteName: "Fresh Mewa", locale: "en_IN", type: "website" as const, images: "/opengraph-image.jpg" },
});

export const navLinks = [
  { label: "Shop", href: routes.shop },
  { label: "Combo Offers", href: `${routes.shop}#combos` },
  { label: "Flavours", href: "/#flavours" },
  { label: "Why Fresh Mewa", href: "/#why" },
  { label: "Our Story", href: routes.story },
  { label: "Insights", href: "/blog" },
  { label: "FAQs", href: "/#faq" },
]

/** Fresh Mewa's social profiles: shown in the footer and listed as `sameAs` for Google. */
export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/fresh.mewa" },
  { label: "Facebook", href: "https://www.facebook.com/freshmewaofficial/" },
  { label: "YouTube", href: "https://www.youtube.com/@Fresh_Mewa" },
  { label: "Pinterest", href: "https://in.pinterest.com/freshmewa/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/fresh-mewa/" },
  { label: "X", href: "https://x.com/Fresh_mewa" },
  { label: "Reddit", href: "https://www.reddit.com/u/Fresh-Mewa/s/4JoasdGo2d" },
  { label: "Quora", href: "https://www.quora.com/profile/Fresh-Mewa" },
];

export const formatDate = (d: Date) => d.toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "long" });
export type Flavour = {
  slug: string;
  name: string;
  short: string;
  tagline: string;
  description: string;
  cta: string;
  tone: "mint" | "pepper" | "chilli";
};

export const tones = {
  mint: { soft: "bg-mint-soft", text: "text-mint", solid: "bg-mint" },
  pepper: { soft: "bg-pepper-soft", text: "text-pepper", solid: "bg-pepper" },
  chilli: { soft: "bg-chilli-soft", text: "text-chilli", solid: "bg-chilli" },
} as const;

export const flavours: Flavour[] = [
  {
    slug: "pudina",
    name: "Pudina Makhana",
    short: "Pudina",
    tagline: "Cool. Herby. Refreshingly familiar.",
    description:
      "A refreshing minty flavour with a savoury finish easy to reach for whenever you want something simple and satisfying.",
    cta: "Try Pudina",
    tone: "mint",
  },
  {
    slug: "salt-pepper",
    name: "Salt & Pepper Makhana",
    short: "Salt & Pepper",
    tagline: "Classic. Savoury. Always a good idea.",
    description:
      "A familiar mix of salt and pepper with that satisfying roasted crunch. Nothing complicated. Just a classic that works.",
    cta: "Try Salt & Pepper",
    tone: "pepper",
  },
  {
    slug: "peri-peri",
    name: "Peri Peri Makhana",
    short: "Peri Peri",
    tagline: "Bold. Spicy. Made for a little kick.",
    description:
      "For those moments when you want more flavour and a little extra heat in every bite.",
    cta: "Try Peri Peri",
    tone: "chilli",
  },
];

export const differences = [
  {
    title: "Crunch You Can Taste",
    body: [
      "You know that first bite that tells you the snack is going to be good?",
      "That's the kind of crunch we're talking about.",
    ],
  },
  {
    title: "Flavours That Make You Come Back",
    body: [
      "Because a snack can be a better choice and still have to taste exciting.",
      "Our flavours are made to keep everyday snacking interesting and give you a reason to reach for another handful.",
    ],
  },
  {
    title: "Roasted for the Right Crunch",
    body: [
      "The texture matters.",
      "That's why roasting is at the heart of the Fresh Mewa experience. Because when the crunch is right, the whole snack feels right.",
    ],
  },
];

export const moments = [
  { title: "Chai Break", body: "Something crunchy beside that cup of chai.", icon: "coffee" },
  { title: "Office Break", body: "Because another meeting can wait five minutes.", icon: "briefcase" },
  { title: "Study Time", body: "A little something between pages, tabs and deadlines.", icon: "book" },
  { title: "Movie Night", body: "For the handful that somehow becomes another handful.", icon: "film" },
  { title: "Travel", body: "Something easy to keep close when you're on the move.", icon: "plane" },
  { title: "At Home", body: "No special occasion needed.", icon: "home" },
] as const;

export const education = [
  {
    q: "So, what exactly is Makhana?",
    a: [
      "Makhana, also known as fox nuts, is a familiar Indian ingredient that has been enjoyed in many different ways.",
      "Fresh Mewa gives it a modern snacking twist by roasting it and pairing it with flavours made for everyday snack breaks.",
    ],
  },
  {
    q: "Why do people choose roasted makhana as a snack?",
    a: [
      "Because it's easy to enjoy, works well with different flavours and has the satisfying crunch people look for in a good snack.",
      "The final taste and texture depend on how the makhana is roasted and seasoned.",
    ],
  },
  {
    q: "What's the best makhana flavour?",
    a: [
      "Honestly? The one you enjoy reaching for again.",
      "Go cool and refreshing with Pudina, keep it classic with Salt & Pepper, or turn up the heat with Peri Peri.",
    ],
  },
];

export const faqs = [
  {
    q: "What is Fresh Mewa?",
    a: ["Fresh Mewa is a modern Indian snacking brand currently focused on flavourful roasted makhana made for everyday snacking."],
  },
  {
    q: "What is roasted makhana?",
    a: ["Roasted makhana is makhana that is roasted to create a crisp, crunchy texture and then seasoned with flavour."],
  },
  {
    q: "What flavours of makhana does Fresh Mewa offer?",
    a: ["Fresh Mewa currently offers three flavours: Pudina, Salt & Pepper, and Peri Peri."],
  },
  {
    q: "Is Fresh Mewa makhana made for everyday snacking?",
    a: ["Yes. Fresh Mewa is made for everyday moments like chai breaks, work breaks, travel, study time, movie nights and evenings at home."],
  },
  {
    q: "Where can I buy Fresh Mewa Makhana?",
    a: ["Fresh Mewa makhana can be purchased through the brand's online store and other authorised selling channels, subject to availability."],
  },
  {
    q: "How should I store roasted makhana?",
    a: ["Keep the pack properly sealed and store it in a cool, dry place. For the best experience, follow the storage instructions mentioned on the product packaging."],
  },
  {
    q: "Which Fresh Mewa flavour should I try first?",
    a: [
      "Like your snacks cool and refreshing? Try Pudina.",
      "Prefer something classic and savoury? Go for Salt & Pepper.",
      "Like a little heat? Peri Peri is your pick.",
    ],
  },
  {
    q: "Is Fresh Mewa only a makhana brand?",
    a: ["Fresh Mewa is currently focused on roasted makhana, with more everyday snacking options to come in the future."],
  },
];


export const shopFlavours: Record<string, { tagline: string; description: string; guide: string }> = {
  pudina: {
    tagline: "Cool. Herby. Refreshing.",
    description: "A minty, savoury take on roasted makhana with a clean, refreshing finish.",
    guide: "For a cooler, fresher taste.",
  },
  "salt-pepper": {
    tagline: "Simple. Savoury. Familiar.",
    description: "Salt and pepper come together for a classic taste that's easy to enjoy.",
    guide: "For something familiar and savoury.",
  },
  "peri-peri": {
    tagline: "Bold. Spicy. Full of attitude.",
    description: "A lively peri peri seasoning for anyone who likes a little more heat.",
    guide: "For a bolder, spicier bite.",
  },
};

export const orderInfo = [
  { title: "Flavours", body: "Pudina, Salt & Pepper and Peri Peri.", icon: "sparkles" },
  { title: "Ingredients", body: "Full ingredient details are available on each product page.", icon: "list" },
  { title: "Pack Details", body: "Available pack sizes and quantities are shown on the product page.", icon: "package" },
  { title: "Storage", body: "Follow the storage instructions provided on the packaging.", icon: "archive" },
  { title: "Availability", body: "Pricing, stock and delivery details are displayed at the time of purchase.", icon: "truck" },
] as const;

export const shopFaqs = [
  {
    q: "Can I buy Fresh Mewa makhana online?",
    a: ["Yes. Fresh Mewa makhana is available through the brand's online store, subject to availability."],
  },
  {
    q: "What flavours can I order?",
    a: ["The current range includes Pudina, Salt & Pepper and Peri Peri."],
  },
  {
    q: "Which one should I try first?",
    a: ["Go with Pudina for a refreshing taste, Salt & Pepper for a classic savoury option, or Peri Peri when you're in the mood for something spicy."],
  },
  {
    q: "Can I order more than one flavour?",
    a: ["Yes. You can add different varieties to your order based on availability."],
  },
  {
    q: "Where can I find product details?",
    a: ["Ingredients, pack information, storage instructions, pricing and other relevant details are available on each product page."],
  },
];


export type Pack = { id: string; label: string; price: number; mrp: number; cod:number };

export const packs: Pack[] = [
  { id: "75g", label: "75 g", price: 239, mrp: 265, cod:265, },
];

/**
 * Offers shown in the bar under the navbar. An offer with a `price` is also what checkout charges for exactly
 * `qty` packs (any mix of flavours) when paying online. Other quantities pay the normal price per pack.
 */
export const packOffers: { qty: number; price?: number; title: string; detail: string }[] = [
  { qty: 3, price: 649, title: "🎉 Buy Any 3 Flavours", detail: "Get 19% OFF!" },
  { qty: 2, price: 459, title: "🔥 Buy Any 2 Flavours", detail: "Get 14% OFF!" },
  { qty: 1, title: "✨ Get 10% OFF", detail: "on Every Single Flavour!" },
];
const OFFER_PACK = "75g";

/** "% off" shown on badges, rounded up (₹459 of ₹530 → 14%). Whole-number maths so an exact 10% stays 10. */
export const offPercent = (price: number, mrp: number) => (mrp > price ? Math.ceil(((mrp - price) * 100) / mrp) : 0);

/** Rupees the pack offer takes off a cart. Used by both the cart/checkout display and the server that charges. */
export function offerDiscount(lines: { slug: string; pack: string; qty: number }[], method: "cod" | "online") {
  if (method !== "online") return 0;
  // Counts jars, so a 2-jar combo gets the 2-pack price and a combo plus a single gets the 3-pack price.
  let count = 0;
  for (const l of lines) {
    const jars = lineInfo(l.slug, l.pack)?.jars;
    if (!jars || jars.some((j) => j.pack !== OFFER_PACK)) return 0;
    count += jars.length * l.qty;
  }
  const offer = packOffers.find((o) => o.qty === count);
  if (!offer?.price) return 0;
  return Math.max(0, packById(OFFER_PACK).price * count - offer.price);
}

/** Jars in a cart (a combo counts as its jars), for the "3-pack offer" label. */
export const jarCount = (lines: { slug: string; pack: string; qty: number }[]) =>
  lines.reduce((n, l) => n + (lineInfo(l.slug, l.pack)?.jars?.length ?? 1) * l.qty, 0);

export const productDetails: Record<string, { ingredients: string; nutrition: [string, string][] }> = {
  pudina: {
    ingredients: "Makhana (fox nuts), edible vegetable oil, salt, dried mint, spices & condiments.",
    nutrition: [
      ["Energy", "120 kcal"],
      ["Protein", "3.5 g"],
      ["Carbohydrate", "20 g"],
      ["Total fat", "3 g"],
      ["Dietary fibre", "2.5 g"],
      ["Sodium", "180 mg"],
    ],
  },
  "salt-pepper": {
    ingredients: "Makhana (fox nuts), edible vegetable oil, salt, black pepper.",
    nutrition: [
      ["Energy", "118 kcal"],
      ["Protein", "3.5 g"],
      ["Carbohydrate", "20 g"],
      ["Total fat", "3 g"],
      ["Dietary fibre", "2.5 g"],
      ["Sodium", "170 mg"],
    ],
  },
  "peri-peri": {
    ingredients: "Makhana (fox nuts), edible vegetable oil, salt, peri peri seasoning (chilli, garlic, onion, spices).",
    nutrition: [
      ["Energy", "122 kcal"],
      ["Protein", "3.5 g"],
      ["Carbohydrate", "20 g"],
      ["Total fat", "3.2 g"],
      ["Dietary fibre", "2.5 g"],
      ["Sodium", "190 mg"],
    ],
  },
};

export const packById = (id: string) => packs.find((p) => p.id === id) ?? packs[0];
/** Cash on Delivery is charged the COD price (no online discount). Online payment gets the list price. Works for packs and combos. */
export const priceFor = (item: { price: number; cod: number }, method: "cod" | "online") => (method === "cod" ? item.cod : item.price);

/** A combo is one cart line that ships one jar of each flavour. Its page is /shop/combo/<slug>. */
export type Combo = { slug: string; name: string; tagline: string; description: string; flavours: string[]; tone: Flavour["tone"]; price: number; mrp: number; cod: number };

/** Cart lines for a combo use this instead of a pack id. */
export const COMBO_PACK = "combo";
export const comboPath = (slug: string) => `/shop/combo/${slug}`;

// Combo price = the single jars added up. The pack offer (packOffers) then takes the combo discount off when paying online.
const comboPrices = (flavourSlugs: string[]) => {
  const jar = packs[0];
  const n = flavourSlugs.length;
  return { price: jar.price * n, mrp: jar.mrp * n, cod: jar.cod * n };
};

export const combos: Combo[] = [
  {
    slug: "trio-makhana-combo",
    name: "Makhana Trio Combo",
    tagline: "All three flavours. No deciding.",
    description: "One jar each of Peri Peri, Pudina and Salt & Pepper roasted makhana, for when you can't pick just one.",
    flavours: ["peri-peri", "pudina", "salt-pepper"],
    tone: "pepper",
    ...comboPrices(["peri-peri", "pudina", "salt-pepper"]),
  },
  {
    slug: "salt-pepper-peri-peri-combo",
    name: "Salt & Pepper + Peri Peri Combo",
    tagline: "Classic, with a little kick.",
    description: "One jar of Salt & Pepper and one jar of Peri Peri roasted makhana. A familiar classic beside something spicy.",
    flavours: ["salt-pepper", "peri-peri"],
    tone: "chilli",
    ...comboPrices(["salt-pepper", "peri-peri"]),
  },
  {
    slug: "peri-peri-pudina-combo",
    name: "Peri Peri + Pudina Combo",
    tagline: "Spicy and cool, side by side.",
    description: "One jar of Peri Peri and one jar of Pudina roasted makhana. Bold heat and fresh mint in one order.",
    flavours: ["peri-peri", "pudina"],
    tone: "chilli",
    ...comboPrices(["peri-peri", "pudina"]),
  },
  {
    slug: "pudina-salt-pepper-combo",
    name: "Pudina + Salt & Pepper Combo",
    tagline: "Fresh mint meets the classic.",
    description: "One jar of Pudina and one jar of Salt & Pepper roasted makhana. Two easy favourites for everyday snacking.",
    flavours: ["pudina", "salt-pepper"],
    tone: "mint",
    ...comboPrices(["pudina", "salt-pepper"]),
  },
];

export type LineInfo = {
  name: string;
  /** e.g. "75 g", or for a combo "Peri Peri + Pudina · 75 g each" (also printed on packing slips). */
  label: string;
  price: number;
  mrp: number;
  cod: number;
  tone: Flavour["tone"];
  combo: boolean;
  /** The jars this line takes from stock. */
  jars: { slug: string; pack: string }[];
};

/** Everything the cart, checkout and stock need about one cart line, single flavour or combo. undefined = not a product we sell. */
export function lineInfo(slug: string, pack: string): LineInfo | undefined {
  if (pack === COMBO_PACK) {
    const c = combos.find((x) => x.slug === slug);
    if (!c) return undefined;
    const shorts = c.flavours.map((f) => flavours.find((x) => x.slug === f)?.short ?? f).join(" + ");
    const jar = packs[0];
    return { name: c.name, label: `${shorts} · ${jar.label} each`, price: c.price, mrp: c.mrp, cod: c.cod, tone: c.tone, combo: true, jars: c.flavours.map((f) => ({ slug: f, pack: jar.id })) };
  }
  const f = flavours.find((x) => x.slug === slug);
  const p = packs.find((x) => x.id === pack);
  if (!f || !p) return undefined;
  return { name: f.name, label: p.label, price: p.price, mrp: p.mrp, cod: p.cod, tone: f.tone, combo: false, jars: [{ slug, pack }] };
}
export const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;


export const storyChapters = [
  { id: "we-snack", title: "We Snack. A Lot." },
  { id: "not-healthy", title: "We Didn't Want Another “Healthy Snack”." },
  { id: "why-makhana", title: "Why Makhana?" },
  { id: "why-fresh-mewa", title: "Why Fresh Mewa?" },
  { id: "in-the-pack", title: "What's in the Pack Matters" },
  { id: "taste", title: "Taste Still Matters" },
  { id: "real-life", title: "Made for Real Life" },
  { id: "three-flavours", title: "Three Flavours to Start With" },
  { id: "beginning", title: "And This Is Just the Beginning" },
  { id: "keep-simple", title: "A Few Things We Want to Keep Simple" },
];

export const storyFaqs = [
  {
    q: "Why did Fresh Mewa start with makhana?",
    a: ["Makhana felt like the right place to begin because it is familiar, versatile and works beautifully as a crunchy snack."],
  },
  {
    q: "What makes Fresh Mewa different?",
    a: ["We focus on simple things that matter: flavour, crunch, quality and keeping unnecessary additions out of the product."],
  },
  {
    q: "Does Fresh Mewa use added oil or preservatives?",
    a: ["Fresh Mewa roasted makhana is made without added oil and preservatives."],
  },
  {
    q: "Is Fresh Mewa a healthy snack brand?",
    a: ["Fresh Mewa is a snacking brand first. We focus on making everyday snacking more thoughtful without turning it into a strict set of rules."],
  },
  {
    q: "Can Fresh Mewa be an alternative to fried chips?",
    a: ["Fresh Mewa is another option for those everyday moments when you want something crunchy and flavourful instead of reaching for the usual fried snack."],
  },
  {
    q: "What flavours does Fresh Mewa offer?",
    a: ["Fresh Mewa currently offers Pudina, Salt & Pepper and Peri Peri roasted makhana."],
  },
];

export const checkoutSettings = {
  deliveryFee: 0,
  orderWhatsApp: "",
};

export const indianStates = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh",
  "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry",
  "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
  "West Bengal",
];
