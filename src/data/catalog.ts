export type CategorySlug =
  | "flowers-bouquets"
  | "keychains"
  | "cards-letters"
  | "bookmarks"
  | "home-desk-decor"
  | "under-350";

export type AccentTone = "blush" | "mint" | "lavender" | "linen";

export type IllustrationType =
  | "bouquet"
  | "tulip-pen-holder"
  | "keychain"
  | "love-card"
  | "bookmark"
  | "calligraphy-hoop"
  | "mini-pot";

export interface Category {
  slug: CategorySlug;
  name: string;
  tagline: string;
  tone: AccentTone;
  illustration: IllustrationType;
}

export interface CustomizationGroup {
  id: string;
  label: string;
  type: "select" | "text";
  options?: string[];
  placeholder?: string;
}

export interface Product {
  slug: string;
  name: string;
  categorySlug: Exclude<CategorySlug, "under-350">;
  categoryLabel: string;
  /**
   * Easily editable price field.
   * Currently uses clearly marked placeholders so no unverified prices are invented.
   */
  priceDisplay: string;
  under350: boolean;
  tone: AccentTone;
  illustration: IllustrationType;
  badge?: string;
  featured: boolean;
  shortDescription: string;
  fullDescription: string;
  dimensionsPlaceholder: string;
  customizations: CustomizationGroup[];
}

export const CATEGORIES: Category[] = [
  {
    slug: "flowers-bouquets",
    name: "Handmade Flowers & Bouquets",
    tagline: "Fuzzy pipe-cleaner lilies, roses & custom wraps that never wilt.",
    tone: "blush",
    illustration: "bouquet",
  },
  {
    slug: "keychains",
    name: "Keychains",
    tagline: "Evil-eye charms, custom initials & themed bag accessories.",
    tone: "lavender",
    illustration: "keychain",
  },
  {
    slug: "cards-letters",
    name: "Cards & Letters",
    tagline: "Interactive secret-note cards, pop-up florals & waterfall letters.",
    tone: "blush",
    illustration: "love-card",
  },
  {
    slug: "bookmarks",
    name: "Bookmarks",
    tagline: "Delicate origami butterflies & heart corner bookmarks for readers.",
    tone: "mint",
    illustration: "bookmark",
  },
  {
    slug: "home-desk-decor",
    name: "Home & Desk Décor",
    tagline: "Tulip pen holders, mini flower pots & floral calligraphy hoops.",
    tone: "linen",
    illustration: "tulip-pen-holder",
  },
  {
    slug: "under-350",
    name: "Gifts Under ₹350",
    tagline: "Thoughtful, aesthetic handmade keepsakes crafted to fit a ₹350 budget.",
    tone: "mint",
    illustration: "mini-pot",
  },
];

export const PRODUCTS: Product[] = [
  {
    slug: "pastel-pipe-cleaner-bouquet",
    name: "Pastel Pipe-Cleaner Flower Bouquet",
    categorySlug: "flowers-bouquets",
    categoryLabel: "Handmade Flowers & Bouquets",
    priceDisplay: "Price on DM · [Placeholder ₹]",
    under350: true,
    tone: "blush",
    illustration: "bouquet",
    badge: "Signature Craft",
    featured: true,
    shortDescription:
      "Hand-twisted fuzzy pipe-cleaner lilies and roses wrapped in soft kraft or pastel paper with satin ribbon.",
    fullDescription:
      "Each petal is shaped by hand from plush chenille stems so your bouquet stays vibrant forever. Choose your favorite flower mix, wrapping paper shade, and ribbon accent — also available in curated mini designs under ₹350.",
    dimensionsPlaceholder: "[Placeholder: Approx. height & stem count — update with actual size]",
    customizations: [
      {
        id: "palette",
        label: "Flower Color Palette",
        type: "select",
        options: ["Blush Pink & Cream", "Ruby Red & White", "Lavender & Mint", "Custom Mix (Specify in note)"],
      },
      {
        id: "wrap",
        label: "Wrapping Style",
        type: "select",
        options: ["Cream Kraft Paper", "Pastel Pink Korean Wrap", "Clear Ribbon Sleeve"],
      },
      {
        id: "note",
        label: "Gift Tag Message (Optional)",
        type: "text",
        placeholder: "e.g., Happy Birthday, bestie!",
      },
    ],
  },
  {
    slug: "tulip-desk-pen-holder",
    name: "Tulip Blossom Desk Pen Holder",
    categorySlug: "home-desk-decor",
    categoryLabel: "Home & Desk Décor",
    priceDisplay: "Price on DM · [Placeholder ₹]",
    under350: false,
    tone: "lavender",
    illustration: "tulip-pen-holder",
    badge: "Desk Favorite",
    featured: true,
    shortDescription:
      "A cheerful tulip-shaped stationery cup crafted with plush pipe-cleaner petals and miniature daisy accents.",
    fullDescription:
      "Brightens study tables and creative desks while holding pens, brushes, or markers. Sturdy handmade base with coiled floral stem details customized in your preferred pastel shade.",
    dimensionsPlaceholder: "[Placeholder: Cup height & diameter — update with actual size]",
    customizations: [
      {
        id: "tulip-color",
        label: "Tulip Shade",
        type: "select",
        options: ["Sky Blue & Mint", "Pastel Pink & Cream", "Soft Lavender"],
      },
      {
        id: "note",
        label: "Personalization Note",
        type: "text",
        placeholder: "Add color preference or gift note",
      },
    ],
  },
  {
    slug: "custom-initial-evil-eye-keychain",
    name: "Evil-Eye & Initial Pipe-Cleaner Keychain",
    categorySlug: "keychains",
    categoryLabel: "Keychains",
    priceDisplay: "Under ₹350 · [Placeholder ₹]",
    under350: true,
    tone: "mint",
    illustration: "keychain",
    badge: "Under ₹350",
    featured: true,
    shortDescription:
      "Lightweight handmade bag charm featuring evil-eye motifs, custom initials, or themed jersey numbers.",
    fullDescription:
      "Made to clip onto tote bags, backpacks, or keys. Personalize with your favorite initial letter, evil-eye palette, or custom number in soft chenille yarn.",
    dimensionsPlaceholder: "[Placeholder: Charm length in cm — update with actual size]",
    customizations: [
      {
        id: "style",
        label: "Design Style",
        type: "select",
        options: ["Blue & White Evil-Eye", "Custom Initial Letter", "Custom Jersey / Number"],
      },
      {
        id: "initial",
        label: "Letter / Number / Color",
        type: "text",
        placeholder: "e.g., Letter 'H' in lavender",
      },
    ],
  },
  {
    slug: "secret-message-tulip-card",
    name: "Interactive Secret-Note Gift Card",
    categorySlug: "cards-letters",
    categoryLabel: "Cards & Letters",
    priceDisplay: "Under ₹350 · [Placeholder ₹]",
    under350: true,
    tone: "blush",
    illustration: "love-card",
    badge: "Handmade Card",
    featured: true,
    shortDescription:
      "Tactile handmade greeting cards — from pop-up flower cards to hidden-message and waterfall love letters.",
    fullDescription:
      "Crafted with layered cardstock, delicate paper blooms, and interactive pull-tabs or hidden-message windows. Ideal for anniversaries, birthdays, and heartfelt handwritten notes.",
    dimensionsPlaceholder: "[Placeholder: Folded card size — update with actual size]",
    customizations: [
      {
        id: "card-type",
        label: "Card Format",
        type: "select",
        options: ["Pop-Up Flower Card", "Waterfall Love Letter", "Hidden-Message Card"],
      },
      {
        id: "occasion",
        label: "Occasion & Inside Note",
        type: "text",
        placeholder: "e.g., Anniversary — short message to write inside",
      },
    ],
  },
  {
    slug: "origami-butterfly-bookmark",
    name: "Origami Butterfly & Heart Bookmark",
    categorySlug: "bookmarks",
    categoryLabel: "Bookmarks",
    priceDisplay: "Under ₹350 · [Placeholder ₹]",
    under350: true,
    tone: "mint",
    illustration: "bookmark",
    badge: "Reader's Pick",
    featured: false,
    shortDescription:
      "Delicate hand-folded paper butterfly and corner heart bookmarks for journals, novels, and study planners.",
    fullDescription:
      "Lightweight, flat-folding paper bookmarks crafted in pastel solids or patterned sheets. A sweet add-on to any bouquet or a thoughtful standalone token for book lovers.",
    dimensionsPlaceholder: "[Placeholder: Bookmark dimensions — update with actual size]",
    customizations: [
      {
        id: "shape",
        label: "Bookmark Style",
        type: "select",
        options: ["Blue Butterfly", "Mint & Red Heart Corner", "Assorted Set of 2"],
      },
      {
        id: "note",
        label: "Color Preference",
        type: "text",
        placeholder: "Optional shade preference",
      },
    ],
  },
  {
    slug: "islamic-calligraphy-floral-hoop",
    name: "Islamic Calligraphy Floral Wall Hanging",
    categorySlug: "home-desk-decor",
    categoryLabel: "Home & Desk Décor",
    priceDisplay: "Price on DM · [Placeholder ₹]",
    under350: false,
    tone: "linen",
    illustration: "calligraphy-hoop",
    badge: "Made to Order",
    featured: false,
    shortDescription:
      "Hand-crafted wall hoop featuring 'Allah' calligraphy framed by pipe-cleaner blossoms and pearl-bead accents.",
    fullDescription:
      "A serene keepsake for living spaces, prayer corners, or housewarming gifts. Borders are adorned with hand-shaped flowers and delicate beads in your chosen color harmony.",
    dimensionsPlaceholder: "[Placeholder: Hoop diameter — update with actual size]",
    customizations: [
      {
        id: "border-color",
        label: "Floral Border Palette",
        type: "select",
        options: ["Royal Blue, Pink & Cream", "Sage Mint & Ivory", "Soft Lavender & Gold"],
      },
      {
        id: "note",
        label: "Custom Details",
        type: "text",
        placeholder: "Any gift wrapping or color notes",
      },
    ],
  },
  {
    slug: "mini-potted-bloom-gift",
    name: "Mini Potted Pipe-Cleaner Flower",
    categorySlug: "flowers-bouquets",
    categoryLabel: "Handmade Flowers & Bouquets",
    priceDisplay: "Under ₹350 · [Placeholder ₹]",
    under350: true,
    tone: "lavender",
    illustration: "mini-pot",
    badge: "Under ₹350",
    featured: false,
    shortDescription:
      "Petite pastel flower arrangement nestled in a ruffled mini cup — zero watering, forever cheerful.",
    fullDescription:
      "Designed as an affordable, adorable desk or bedside gift under ₹350. Customize the bloom color and ruffled pot trim for birthdays, thank-you gifts, or party favors.",
    dimensionsPlaceholder: "[Placeholder: Mini pot height — update with actual size]",
    customizations: [
      {
        id: "bloom",
        label: "Bloom Color",
        type: "select",
        options: ["Hot Pink & Lavender", "Soft Peach & Cream", "Sky Blue & White"],
      },
      {
        id: "note",
        label: "Gift Tag Note",
        type: "text",
        placeholder: "Short message for the tag",
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: CategorySlug): Product[] {
  if (categorySlug === "under-350") {
    return PRODUCTS.filter((p) => p.under350);
  }
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}
