export type CategoryId =
  | "mugs-drinkware"
  | "home-decor"
  | "stationery"
  | "bags-accessories"
  | "personalised-gifts"
  | "gift-hampers"
  | "jewellery-accessories"
  | "collectibles";

export type OccasionId =
  | "birthday"
  | "anniversary"
  | "wedding"
  | "housewarming"
  | "festive"
  | "return-gifts"
  | "corporate"
  | "just-because";

export type RecipientId =
  | "her"
  | "him"
  | "mom"
  | "dad"
  | "friends"
  | "couples"
  | "kids";

export type PriceRangeId = "all" | "under-499" | "under-999" | "1000-plus";

export type SortOption =
  | "popular"
  | "price-asc"
  | "price-desc"
  | "newest";

export interface CategoryItem {
  id: CategoryId;
  title: string;
  subtitle: string;
  accentBg: string;
  image: string;
}

export interface OccasionItem {
  id: OccasionId;
  title: string;
  subtitle: string;
  bgClass: string;
  pillText: string;
  image: string;
}

export interface RecipientItem {
  id: RecipientId;
  title: string;
  subtitle: string;
  accentColor: string;
  bgTint: string;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: CategoryId;
  secondaryCategories?: CategoryId[];
  occasions: OccasionId[];
  recipients: RecipientId[];
  badge?: "Bestseller" | "New Arrival" | "Festive Pick" | "Artisan Edit";
  isPersonalizable?: boolean;
  popularity: number;
  isNew?: boolean;
  rating: number;
  reviewsCount: number;
  image: string;
  imageClass?: string;
  details: string[];
}

export interface GiftCollection {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  ctaLabel: string;
  image: string;
  bgColor: string;
  textColor: string;
  filterPreset: {
    category?: CategoryId | "all";
    occasion?: OccasionId | "all";
    recipient?: RecipientId | "all";
    priceRange?: PriceRangeId;
    searchQuery?: string;
  };
}

export interface PersonalisedTemplate {
  id: string;
  title: string;
  subtitle: string;
  basePrice: number;
  sampleText: string;
  placeholder: string;
  maxChars: number;
  linkedProductId: string;
  previewShape: "mug" | "notebook" | "box" | "frame" | "card";
}

export interface GalleryPost {
  id: string;
  image: string;
  caption: string;
  tag: string;
  linkedCategory: CategoryId;
}

/**
 * Editable Demo Catalog Data for Rangrez Gifts.
 * Update product names, prices (in INR), descriptions, or image paths here.
 */
export const CATEGORIES: CategoryItem[] = [
  {
    id: "mugs-drinkware",
    title: "Mugs & Drinkware",
    subtitle: "Hand-glazed sips & tumblers",
    accentBg: "#F2BD4B",
    image: "/images/categories/cat-mugs.jpg",
  },
  {
    id: "home-decor",
    title: "Home Décor",
    subtitle: "Cushions, accents & warmth",
    accentBg: "#F07862",
    image: "/images/categories/cat-decor.jpg",
  },
  {
    id: "stationery",
    title: "Stationery",
    subtitle: "Illustrated journals & desks",
    accentBg: "#174F50",
    image: "/images/categories/cat-stationery.jpg",
  },
  {
    id: "bags-accessories",
    title: "Bags & Accessories",
    subtitle: "Block-printed canvas carries",
    accentBg: "#E9A5B5",
    image: "/images/categories/cat-bags.jpg",
  },
  {
    id: "personalised-gifts",
    title: "Personalised Gifts",
    subtitle: "Names, notes & keepsakes",
    accentBg: "#174F50",
    image: "/images/categories/cat-personalised.jpg",
  },
  {
    id: "gift-hampers",
    title: "Gift Hampers",
    subtitle: "Ready-to-celebrate boxes",
    accentBg: "#F07862",
    image: "/images/categories/cat-hampers.jpg",
  },
  {
    id: "jewellery-accessories",
    title: "Jewellery & Accessories",
    subtitle: "Enamel drops & brass charms",
    accentBg: "#F2BD4B",
    image: "/images/categories/cat-jewellery.jpg",
  },
  {
    id: "collectibles",
    title: "Collectibles",
    subtitle: "Painted folk keepsakes",
    accentBg: "#E9A5B5",
    image: "/images/categories/cat-collectibles.jpg",
  },
];

export const OCCASIONS: OccasionItem[] = [
  {
    id: "birthday",
    title: "Birthday Gifts",
    subtitle: "Bright surprises & party hampers",
    bgClass: "bg-[#F07862]/14 border-[#F07862]/30",
    pillText: "Celebrate",
    image: "/images/occasions/occ-birthday.jpg",
  },
  {
    id: "anniversary",
    title: "Anniversary Gifts",
    subtitle: "Keepsakes crafted for two",
    bgClass: "bg-[#E9A5B5]/25 border-[#E9A5B5]/50",
    pillText: "Milestones",
    image: "/images/occasions/occ-anniversary.jpg",
  },
  {
    id: "wedding",
    title: "Wedding Gifts",
    subtitle: "Heirloom-inspired home sets",
    bgClass: "bg-[#174F50]/10 border-[#174F50]/25",
    pillText: "Shaadi Edit",
    image: "/images/occasions/occ-wedding.jpg",
  },
  {
    id: "housewarming",
    title: "Housewarming Gifts",
    subtitle: "Colourful corners for new homes",
    bgClass: "bg-[#F2BD4B]/22 border-[#F2BD4B]/45",
    pillText: "Griha Pravesh",
    image: "/images/occasions/occ-housewarming.jpg",
  },
  {
    id: "festive",
    title: "Festive Gifts",
    subtitle: "Marigold glow & Diwali boxes",
    bgClass: "bg-[#F07862]/14 border-[#F07862]/30",
    pillText: "Utsav",
    image: "/images/occasions/occ-festive.jpg",
  },
  {
    id: "return-gifts",
    title: "Return Gifts",
    subtitle: "Charming favours under ₹499",
    bgClass: "bg-[#F2BD4B]/22 border-[#F2BD4B]/45",
    pillText: "Favours",
    image: "/images/occasions/occ-return-gifts.jpg",
  },
  {
    id: "corporate",
    title: "Corporate Gifts",
    subtitle: "Desk upgrades & welcome kits",
    bgClass: "bg-[#174F50]/10 border-[#174F50]/25",
    pillText: "Work & Teams",
    image: "/images/occasions/occ-corporate.jpg",
  },
  {
    id: "just-because",
    title: "Just Because",
    subtitle: "Little joys for ordinary days",
    bgClass: "bg-[#E9A5B5]/25 border-[#E9A5B5]/50",
    pillText: "Everyday Joy",
    image: "/images/occasions/occ-just-because.jpg",
  },
];

export const RECIPIENTS: RecipientItem[] = [
  {
    id: "her",
    title: "Gifts for Her",
    subtitle: "Enamel trinkets, totes & journals",
    accentColor: "#F07862",
    bgTint: "#FDEAE6",
    image: "/images/recipients/rec-her.jpg",
  },
  {
    id: "him",
    title: "Gifts for Him",
    subtitle: "Desk caddies, tumblers & mugs",
    accentColor: "#174F50",
    bgTint: "#E4F0EF",
    image: "/images/recipients/rec-him.jpg",
  },
  {
    id: "mom",
    title: "Gifts for Mom",
    subtitle: "Warm cushions, tea mugs & hampers",
    accentColor: "#E9A5B5",
    bgTint: "#FAECF0",
    image: "/images/recipients/rec-mom.jpg",
  },
  {
    id: "dad",
    title: "Gifts for Dad",
    subtitle: "Classic desk pieces & keepsakes",
    accentColor: "#174F50",
    bgTint: "#E6EFEF",
    image: "/images/recipients/rec-dad.jpg",
  },
  {
    id: "friends",
    title: "Gifts for Friends",
    subtitle: "Quirky stationery & happy boxes",
    accentColor: "#F2BD4B",
    bgTint: "#FDF5DF",
    image: "/images/recipients/rec-friends.jpg",
  },
  {
    id: "couples",
    title: "Gifts for Couples",
    subtitle: "Matched sets & memory frames",
    accentColor: "#F07862",
    bgTint: "#FCECE8",
    image: "/images/recipients/rec-couples.jpg",
  },
  {
    id: "kids",
    title: "Gifts for Kids",
    subtitle: "Playful collectibles & notebooks",
    accentColor: "#F2BD4B",
    bgTint: "#FEF6E1",
    image: "/images/recipients/rec-kids.jpg",
  },
];

export const COLLECTIONS: GiftCollection[] = [
  {
    id: "colourful-collection",
    title: "The Colourful Collection",
    eyebrow: "Signature Edit",
    description:
      "Hand-painted motifs, sunny glazes, and playful Indian craft patterns designed to brighten desks and living rooms.",
    ctaLabel: "Shop Colourful Edit",
    image: "/images/collection-colourful.jpg",
    bgColor: "#174F50",
    textColor: "#FFF8ED",
    filterPreset: { category: "all", priceRange: "all" },
  },
  {
    id: "under-499",
    title: "Little Joys Under ₹499",
    eyebrow: "Pocket Friendly",
    description:
      "Thoughtful stationery, sunny mugs, and ribbon-tied keepsake boxes that make everyday gestures effortless.",
    ctaLabel: "Browse Under ₹499",
    image: "/images/products/prod-jaipur-notebook.jpg",
    bgColor: "#F2BD4B",
    textColor: "#292522",
    filterPreset: { priceRange: "under-499" },
  },
  {
    id: "under-999",
    title: "Gifts Under ₹999",
    eyebrow: "Crowd Favourites",
    description:
      "Embroidered cushions, canvas totes, enamel earrings, and artisan trinkets—wrapped and ready to delight.",
    ctaLabel: "Explore Under ₹999",
    image: "/images/products/prod-colour-pop-tote.jpg",
    bgColor: "#F07862",
    textColor: "#FFF8ED",
    filterPreset: { priceRange: "under-999" },
  },
  {
    id: "celebration-edit",
    title: "The Celebration Edit",
    eyebrow: "Festive & Weddings",
    description:
      "Curated gift hampers and heirloom-style home accents made for milestone birthdays, weddings, and festive hosting.",
    ctaLabel: "Shop Celebrations",
    image: "/images/collection-celebration.jpg",
    bgColor: "#E9A5B5",
    textColor: "#292522",
    filterPreset: { occasion: "festive" },
  },
  {
    id: "thoughtful-for-her",
    title: "Thoughtful Gifts for Her",
    eyebrow: "Curated With Care",
    description:
      "Floral meenakari trinket boxes, lotus tumblers, and bespoke keepsakes chosen for sisters, partners, and best friends.",
    ctaLabel: "View Gifts for Her",
    image: "/images/products/prod-floral-trinket-box.jpg",
    bgColor: "#FFF8ED",
    textColor: "#292522",
    filterPreset: { recipient: "her" },
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "sunshine-ceramic-mug",
    slug: "sunshine-ceramic-mug",
    name: "Sunshine Ceramic Mug",
    tagline: "Hand-glazed stoneware with marigold & lotus artwork",
    description:
      "A generous 340 ml stoneware mug fired in a warm mustard glaze with hand-finished coral floral accents. Ideal for morning filter coffee or evening masala chai.",
    price: 449,
    originalPrice: 599,
    category: "mugs-drinkware",
    secondaryCategories: ["personalised-gifts"],
    occasions: ["birthday", "just-because", "return-gifts", "corporate"],
    recipients: ["her", "him", "mom", "friends"],
    badge: "Bestseller",
    isPersonalizable: true,
    popularity: 98,
    rating: 4.9,
    reviewsCount: 142,
    image: "/images/products/prod-sunshine-mug.jpg",
    details: ["340 ml capacity", "Microwave & dishwasher safe", "Packed in illustrated gift sleeve"],
  },
  {
    id: "jaipur-dreams-notebook",
    slug: "jaipur-dreams-notebook",
    name: "Jaipur Dreams Notebook",
    tagline: "Hardcover A5 journal inspired by Pink City arches",
    description:
      "160 pages of 100 GSM acid-free ivory paper bound in a vibrant cloth-textured cover featuring architectural arches, peacock motifs, and a satin ribbon bookmark.",
    price: 399,
    originalPrice: 499,
    category: "stationery",
    secondaryCategories: ["personalised-gifts"],
    occasions: ["birthday", "corporate", "return-gifts", "just-because"],
    recipients: ["her", "friends", "kids", "him"],
    badge: "New Arrival",
    isPersonalizable: true,
    isNew: true,
    popularity: 92,
    rating: 4.8,
    reviewsCount: 89,
    image: "/images/products/prod-jaipur-notebook.jpg",
    details: ["A5 size · 160 ruled pages", "100 GSM cream paper", "Lay-flat thread binding"],
  },
  {
    id: "floral-trinket-box",
    slug: "floral-trinket-box",
    name: "Floral Trinket Box",
    tagline: "Enamel & brass-finished keepsake tin for rings and treasures",
    description:
      "Handcrafted decorative trinket box topped with vivid coral and blush lotus art. Lined inside with soft velvet to cradle earrings, rings, and tiny notes.",
    price: 699,
    originalPrice: 849,
    category: "collectibles",
    secondaryCategories: ["home-decor", "jewellery-accessories"],
    occasions: ["anniversary", "wedding", "birthday", "festive"],
    recipients: ["her", "mom", "friends"],
    badge: "Bestseller",
    popularity: 95,
    rating: 4.9,
    reviewsCount: 118,
    image: "/images/products/prod-floral-trinket-box.jpg",
    details: ["Velvet-lined interior", "11 cm diameter", "Brass latch closure"],
  },
  {
    id: "colour-pop-tote-bag",
    slug: "colour-pop-tote-bag",
    name: "Colour Pop Tote Bag",
    tagline: "Heavyweight organic canvas with vibrant botanical block print",
    description:
      "Built for weekend markets, studio commutes, and bookshop hauls. Features wide coral shoulder straps, an interior zip pocket, and colourfast screen-printed motifs.",
    price: 749,
    originalPrice: 899,
    category: "bags-accessories",
    occasions: ["birthday", "just-because", "friends" as never].filter(
      (o): o is OccasionId => o !== ("friends" as never)
    ).concat(["return-gifts"]),
    recipients: ["her", "friends", "mom"],
    popularity: 88,
    rating: 4.7,
    reviewsCount: 76,
    image: "/images/products/prod-colour-pop-tote.jpg",
    details: ["100% 14 oz cotton canvas", "Inner key & phone pocket", "Fits a 15-inch laptop"],
  },
  {
    id: "desi-vibes-cushion",
    slug: "desi-vibes-cushion",
    name: "Desi Vibes Cushion",
    tagline: "Embroidered cotton-slub throw cushion with mustard tassels",
    description:
      "Warm up sofas and reading nooks with layered Indian floral chain-stitch embroidery on breathable natural cotton, finished with playful corner tassels.",
    price: 899,
    originalPrice: 1099,
    category: "home-decor",
    occasions: ["housewarming", "festive", "wedding", "anniversary"],
    recipients: ["mom", "couples", "her"],
    badge: "Festive Pick",
    popularity: 90,
    rating: 4.8,
    reviewsCount: 64,
    image: "/images/products/prod-desi-vibes-cushion.jpg",
    imageClass: "object-bottom",
    details: ["40 × 40 cm (16 × 16 in)", "Concealed brass zip", "Includes plush poly-fill insert"],
  },
  {
    id: "happy-days-gift-hamper",
    slug: "happy-days-gift-hamper",
    name: "Happy Days Gift Hamper",
    tagline: "Four-piece celebration box with mug, candle, notebook & card",
    description:
      "Our signature ready-to-gift hamper curated inside a reusable deep-teal rigid keepsake box: includes a glazed ceramic mug, cardamom-vanilla soy candle, pocket journal, and wax-sealed note card.",
    price: 1499,
    originalPrice: 1899,
    category: "gift-hampers",
    occasions: ["birthday", "anniversary", "festive", "corporate", "wedding"],
    recipients: ["her", "him", "mom", "couples", "friends"],
    badge: "Bestseller",
    popularity: 99,
    rating: 5.0,
    reviewsCount: 204,
    image: "/images/products/prod-happy-days-hamper.jpg",
    details: ["4 curated full-size gifts", "Reusable keepsake box", "Complimentary greeting card"],
  },
  {
    id: "quirky-desk-organiser",
    slug: "quirky-desk-organiser",
    name: "Quirky Desk Organiser",
    tagline: "Multi-slot painted wooden caddy for pens, notes & spectacles",
    description:
      "Bring cheerful order to study tables and home offices. Crafted from seasoned mango wood with hand-screened geometric motifs and a smooth matte finish.",
    price: 949,
    originalPrice: 1199,
    category: "stationery",
    secondaryCategories: ["home-decor"],
    occasions: ["corporate", "housewarming", "birthday"],
    recipients: ["him", "dad", "friends", "kids"],
    popularity: 84,
    rating: 4.7,
    reviewsCount: 51,
    image: "/images/products/prod-desk-organiser.jpg",
    details: ["Seasoned mango wood", "4 compartments + front tray", "Anti-scratch cork base"],
  },
  {
    id: "handcrafted-gift-box",
    slug: "handcrafted-gift-box",
    name: "Handcrafted Gift Box",
    tagline: "Marbled coral keepsake box with deep-teal satin ribbon",
    description:
      "Make any little treasure feel unforgettable. Wrapped in handmade gold-flecked cotton paper with magnetic closure and a pre-tied grosgrain ribbon.",
    price: 499,
    originalPrice: 599,
    category: "gift-hampers",
    secondaryCategories: ["personalised-gifts"],
    occasions: ["return-gifts", "birthday", "wedding", "festive", "just-because"],
    recipients: ["her", "him", "friends", "couples", "mom"],
    isPersonalizable: true,
    popularity: 86,
    rating: 4.8,
    reviewsCount: 93,
    image: "/images/products/prod-handcrafted-gift-box.jpg",
    details: ["24 × 18 × 9 cm interior", "Handmade cotton paper wrap", "Magnetic lid closure"],
  },
  {
    id: "monsoon-brass-earrings",
    slug: "monsoon-brass-earrings",
    name: "Monsoon Brass Earrings",
    tagline: "Lightweight meenakari enamel drops in teal & coral",
    description:
      "Artisan-cast brass earrings hand-filled with glossy teal and coral enamel. Featherlight for all-day wear from office brunches to festive evenings.",
    price: 599,
    originalPrice: 749,
    category: "jewellery-accessories",
    occasions: ["festive", "birthday", "anniversary", "just-because"],
    recipients: ["her", "mom", "friends"],
    badge: "New Arrival",
    isNew: true,
    popularity: 89,
    rating: 4.9,
    reviewsCount: 67,
    image: "/images/products/prod-monsoon-earrings.jpg",
    details: ["Nickel-free brass posts", "Hand-painted enamel", "Includes cotton jewellery pouch"],
  },
  {
    id: "lotus-enamel-tumbler",
    slug: "lotus-enamel-tumbler",
    name: "Lotus Enamel Tumbler",
    tagline: "Double-wall insulated travel cup in deep teal & blush lotus",
    description:
      "Keep chai piping hot for 6 hours or iced nimbu pani chilled for 12. Features a sweat-proof matte powder coat and spill-resistant bamboo-accented lid.",
    price: 849,
    originalPrice: 999,
    category: "mugs-drinkware",
    occasions: ["corporate", "birthday", "just-because", "festive"],
    recipients: ["him", "her", "dad", "friends"],
    popularity: 85,
    rating: 4.8,
    reviewsCount: 72,
    image: "/images/products/prod-lotus-tumbler.jpg",
    details: ["420 ml insulated stainless core", "BPA-free silicone seal", "Fits standard car cupholders"],
  },
  {
    id: "painted-elephant-collectible",
    slug: "painted-elephant-collectible",
    name: "Painted Elephant Collectible",
    tagline: "Hand-carved wooden folk figurine in coral & mustard motifs",
    description:
      "A joyful mantelpiece companion carved by Jaipur woodcraft artisans and hand-painted with delicate floral garlands—symbolising warmth and good fortune.",
    price: 799,
    category: "collectibles",
    secondaryCategories: ["home-decor"],
    occasions: ["housewarming", "wedding", "festive", "return-gifts"],
    recipients: ["mom", "dad", "couples", "kids"],
    badge: "Artisan Edit",
    popularity: 82,
    rating: 4.9,
    reviewsCount: 44,
    image: "/images/products/prod-painted-elephant.jpg",
    details: ["Hand-carved wood · 14 cm tall", "Non-toxic water-based pigments", "Gift-boxed with craft story card"],
  },
  {
    id: "custom-monogram-keepsake",
    slug: "custom-monogram-keepsake",
    name: "Custom Keepsake Box & Frame",
    tagline: "Engraved tabletop photo frame paired with memory keepsake box",
    description:
      "Preserve favourite polaroids, ticket stubs, and handwritten letters together. Styled in warm blush and brushed brass for milestone anniversaries and family gifts.",
    price: 1199,
    originalPrice: 1499,
    category: "personalised-gifts",
    occasions: ["anniversary", "wedding", "birthday", "housewarming"],
    recipients: ["couples", "mom", "dad", "her"],
    badge: "Artisan Edit",
    isPersonalizable: true,
    popularity: 91,
    rating: 4.9,
    reviewsCount: 58,
    image: "/images/products/prod-monogram-keepsake.jpg",
    details: ["Fits 4 × 6 in photograph", "Custom name/date note support", "Includes wax-sealed gift card"],
  },
];

export const PERSONALISED_TEMPLATES: PersonalisedTemplate[] = [
  {
    id: "custom-mug",
    title: "Customised Mug",
    subtitle: "Add a recipient name or cheerful morning mantra",
    basePrice: 499,
    sampleText: "Chai & Sunshine, Ananya",
    placeholder: "e.g., Good Morning, Kabir",
    maxChars: 26,
    linkedProductId: "sunshine-ceramic-mug",
    previewShape: "mug",
  },
  {
    id: "name-notebook",
    title: "Name Notebook",
    subtitle: "Gold-foil style monogram or full name on the cover",
    basePrice: 449,
    sampleText: "Aarav's Little Big Ideas",
    placeholder: "e.g., Meera's Travel Journal",
    maxChars: 28,
    linkedProductId: "jaipur-dreams-notebook",
    previewShape: "notebook",
  },
  {
    id: "personalised-gift-box",
    title: "Personalised Gift Box",
    subtitle: "Custom sleeve inscription inside the lid",
    basePrice: 549,
    sampleText: "Made with Love for Diya",
    placeholder: "e.g., Happy 25th Anniversary!",
    maxChars: 34,
    linkedProductId: "handcrafted-gift-box",
    previewShape: "box",
  },
  {
    id: "photo-frame",
    title: "Photo Frame",
    subtitle: "Engraved milestone date or family caption",
    basePrice: 1199,
    sampleText: "Jaipur · December 2026",
    placeholder: "e.g., Together Since 2021",
    maxChars: 30,
    linkedProductId: "custom-monogram-keepsake",
    previewShape: "frame",
  },
  {
    id: "custom-message-card",
    title: "Custom Message Card",
    subtitle: "Hand-lettered style enclosure card with wax seal",
    basePrice: 149,
    sampleText: "Here is to little things & big smiles!",
    placeholder: "Write a short heartfelt note...",
    maxChars: 60,
    linkedProductId: "handcrafted-gift-box",
    previewShape: "card",
  },
];

export const GALLERY_POSTS: GalleryPost[] = [
  {
    id: "gal-1",
    image: "/images/gallery/gallery-1.jpg",
    caption: "Ribbon-tied keepsake boxes wrapped fresh in our studio.",
    tag: "Gift Wrapping",
    linkedCategory: "gift-hampers",
  },
  {
    id: "gal-2",
    image: "/images/gallery/gallery-2.jpg",
    caption: "Slow mornings with hand-glazed stoneware and illustrated journals.",
    tag: "Morning Rituals",
    linkedCategory: "mugs-drinkware",
  },
  {
    id: "gal-3",
    image: "/images/gallery/gallery-3.jpg",
    caption: "Festive hampers stacked and ready for celebration week.",
    tag: "Celebration Edit",
    linkedCategory: "gift-hampers",
  },
  {
    id: "gal-4",
    image: "/images/gallery/gallery-4.jpg",
    caption: "Warm embroidery, brass accents, and joyful living room corners.",
    tag: "Home Styling",
    linkedCategory: "home-decor",
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getDiscountPercent(price: number, originalPrice?: number): number | null {
  if (!originalPrice || originalPrice <= price) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}
