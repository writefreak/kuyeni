export interface CategoryItem {
  id: string;
  name?: string;
  itemsSummary: string;
  productCount: number;
  image: string;
  slug: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  videoUrl?: string;
  price: number;
  summary: string;
  description: string;
  howToUse?: string[];
  whatsInTheBox?: string[];
  careNotes?: string[];
  highlights: string[];
  specs?: ProductSpec[];
  optionsLabel?: string;
  options?: string[];
  image: string;
  images?: string[];
  inStock?: boolean;
  isTrending?: boolean;
  badge?: string;
}
export const STORE_INFO = {
  name: "KUYENI",
  domain: "kuyeni.com",
  email: "support@kuyeni.com",
  whatsappNumber: "2348000000000",
  whatsappDisplay: "+234 800 000 0000",
  depositPercentage: 0.3,
  deliveryBalancePercentage: 0.7,
};

export const CATEGORIES: CategoryItem[] = [
  {
    id: "accessories",
    slug: "Accessories",
    itemsSummary:
      "Premium Wristwatches, earbuds, everyday jewelry curated just for you",
    productCount: 18,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "apparel",
    slug: "Apparel",
    itemsSummary: "Curated wardrobe pieces knitwear, premium tees",
    productCount: 22,
    image: "/apparel.jpeg",
  },
  {
    id: "kicks",
    slug: "Kicks",
    itemsSummary: "Premium sneakers & runners - sealed, original",
    productCount: 16,
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "kids-play",
    slug: "Kids & Play",
    itemsSummary: "Premium learning toys & gifts",
    productCount: 12,
    image: "/kids.jpeg",
  },
  {
    id: "smart-tech",
    slug: "Smart Tech",
    itemsSummary: "Premuim smart devices, power accessories, mobile gear",
    productCount: 14,
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "luxe-home-living",
    slug: "Luxe Home & Living",
    itemsSummary: `Home accents,
premium kitchen aids, curated
comforts`,
    productCount: 11,
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "travel-essentials",
    slug: "Travel Essentials",
    itemsSummary:
      "Premium backpacks, travel adapters, high-capacity powerbanks",
    productCount: 7,
    image: "/travel.jpg",
  },
  {
    id: "car-tech",
    slug: "Car Tech",
    itemsSummary: "Premium dash cams, car mounts, car tech",
    productCount: 9,
    image: "/cartech.jpeg",
  },

  {
    id: "wellness-self-care",
    slug: "Wellness & Self-Care",
    itemsSummary: "Premium massagers, smart scales, self-care aids",
    productCount: 10,
    image: "/wellness.jpeg",
  },
];

export const FEATURED_PRODUCTS: ProductItem[] = [
  {
    id: "pro-extract-blender",
    name: "ProExtract Heavy-Duty Blender",
    category: "Luxe Home & Living",
    categoryId: "luxe-home-living",
    price: 50000,
    badge: "Best Seller",
    summary:
      "High-torque stainless blade system built for smoothies, dry spices, and daily meal prep without overheating.",
    description:
      "Designed for daily kitchen prep without motor strain. Handles ice, frozen fruit, smoothies, and dry spices smoothly while keeping cleanup straightforward.",
    highlights: [
      "2-liter shatter-resistant jar",
      "1-year replacement warranty",
    ],
    specs: [
      { label: "Capacity", value: "2.0 Liters" },
      { label: "Order Slot", value: "30% Now / 70% on Delivery (PH)" },
    ],
    optionsLabel: "Finish",
    options: ["Matte Black", "Brushed Steel"],
    inStock: true,
    image: "/blender.jpg",
  },
  {
    id: "chronos-classic-watch",
    name: "Chronos Classic Steel Wristwatch",
    category: "Accessories",
    categoryId: "accessories",
    price: 30000,
    badge: "Fast Moving",
    summary:
      "Water-resistant quartz timepiece with scratch-guarded mineral glass and brushed stainless strap.",
    description:
      "Clean everyday timepiece pairing a reliable quartz movement with a brushed stainless band that transitions easily from casual wear to formal settings.",
    highlights: [
      "3ATM everyday splash resistance",
      "Luminous hour markers",
      "Includes gift presentation box",
    ],
    specs: [
      { label: "Water Resistance", value: "3ATM" },
      { label: "Movement", value: "Quartz" },
    ],
    optionsLabel: "Dial / Strap",
    options: ["Silver / Black Dial", "Silver / Navy Dial"],
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "driveguard-dual-dashcam",
    name: "DriveGuard 1080p Dual Dash Cam",
    category: "Car Tech",
    categoryId: "car-tech",
    price: 45000,
    summary:
      "Wide-angle front and cabin recording with night clarity and automatic loop storage for daily commuters.",
    description:
      "Captures road and cabin footage cleanly in daylight and low light, overwriting old clips automatically so recording never stops mid-trip.",
    highlights: [
      "170-degree wide lens coverage",
      "Motion-triggered parking monitor",
      "Plug-and-play windshield mount",
    ],
    specs: [
      { label: "Resolution", value: "1080p HD" },
      { label: "Field of View", value: "170° Wide" },
    ],
    inStock: true,
    image: "/dashcam.jpg",
  },
  {
    id: "therapulse-deep-massager",
    name: "TheraPulse Deep Tissue Massager",
    category: "Wellness & Self-Care",
    categoryId: "wellness-self-care",
    price: 38000,
    summary:
      "Quiet percussion recovery gun with four interchangeable heads for neck, shoulder, and post-workout relief.",
    description:
      "Targeted muscle relief after long hours at a desk or training sessions, built with low-noise operation and quick-swap attachment heads.",
    highlights: [
      "6 adjustable speed levels",
      "USB-C rechargeable battery",
      "Compact carry case included",
    ],
    specs: [
      { label: "Speeds", value: "6 Levels" },
      { label: "Charging", value: "USB-C" },
    ],
    optionsLabel: "Color",
    options: ["Graphite", "Sand"],
    inStock: true,
    image: "/massage.jpg",
  },
  {
    id: "aerostride-knit-sneakers",
    name: "AeroStride Breathable Sneakers",
    category: "Kicks",
    categoryId: "kicks",
    price: 35000,
    summary:
      "Lightweight cushioned sole paired with an airy knit upper engineered for all-day walking comfort.",
    description:
      "Built for warm weather and long days on your feet with a breathable knit upper and flexible outsole that keeps weight down.",
    highlights: [
      "Slip-resistant rubber outsole",
      "Available in sizes 40 to 45",
      "Easy-clean mesh upper",
    ],
    specs: [
      { label: "Upper", value: "Breathable Knit" },
      { label: "Outsole", value: "Slip-Resistant Rubber" },
    ],
    optionsLabel: "Size (EU)",
    options: ["40", "41", "42", "43", "44", "45"],
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "voyage-ai-pocket-translator",
    name: "Voyage Offline Voice Translator & Hub",
    category: "Travel Essentials",
    categoryId: "travel-essentials",
    price: 55000,
    summary:
      "Two-way real-time voice translation across 40+ languages with built-in emergency power bank output.",
    description:
      "Pocket travel companion for two-way spoken translation and backup phone charging when you are on the move without reliable data.",
    highlights: [
      "Works with and without Wi-Fi",
      "Dual noise-canceling mics",
      "8-hour continuous battery",
    ],
    specs: [
      { label: "Languages", value: "40+ Supported" },
      { label: "Battery Life", value: "Up to 8 Hours" },
    ],
    inStock: true,
    image: "/voice.jpg",
  },
  {
    id: "sonicwave-wireless-headphones",
    name: "SonicWave Wireless Headphones",
    category: "Accessories",
    categoryId: "accessories",
    price: 28000,
    summary:
      "Over-ear wireless headphones with cushioned cups and clear sound for calls, commutes, and long listening sessions.",
    description:
      "Lightweight over-ear wireless audio with soft ear cushions and a foldable frame that packs easily into a backpack or carry-on.",
    highlights: [
      "Bluetooth wireless connection",
      "Built-in microphone",
      "Foldable travel-friendly frame",
    ],
    specs: [
      { label: "Connectivity", value: "Bluetooth Wireless" },
      { label: "Form Factor", value: "Foldable Over-Ear" },
    ],
    optionsLabel: "Color",
    options: ["Obsidian Black", "Slate Grey"],
    inStock: true,
    image: "/headset.jpg",
  },
  {
    id: "velocity-running-sneakers",
    name: "Velocity Cushion Running Shoes",
    category: "Kicks",
    categoryId: "kicks",
    price: 42000,
    summary:
      "Responsive running shoes with a padded collar and grippy sole for training and everyday wear.",
    description:
      "Cushioned everyday trainers balanced for road runs, workouts, and errands with steady grip and ankle support.",
    highlights: [
      "Shock-absorbing midsole",
      "Available in sizes 40 to 45",
      "Breathable upper",
    ],
    specs: [
      { label: "Midsole", value: "Shock-Absorbing Cushion" },
      { label: "Use", value: "Training & Everyday" },
    ],
    optionsLabel: "Size (EU)",
    options: ["40", "41", "42", "43", "44", "45"],
    inStock: true,
    image: "/shoes.jpg",
  },
  {
    id: "brickbuddy-learning-blocks",
    name: "BrickBuddy 120-Piece Building Blocks",
    category: "Kids & Play",
    categoryId: "kids-play",
    price: 22000,
    summary:
      "Colourful interlocking blocks with rounded edges that help children build, sort, and imagine for hours on end.",
    description:
      "A starter set designed to grow with your child, from simple stacking for toddlers to detailed builds for older kids. The pieces are smooth, sturdy, and easy to clean, and they come in a storage tub for quick tidy-ups.",
    highlights: [
      "120 pieces in bright, mixed colours",
      "Smooth rounded edges, safe for small hands",
      "Reusable storage tub included",
    ],
    specs: [
      { label: "Pieces", value: "120" },
      { label: "Recommended Age", value: "3 Years and Above" },
    ],
    inStock: true,
    image: "/block.jpg",
  },
];

// Dedicated catalog array: start with FEATURED_PRODUCTS and append extra catalog items here
export const PRODUCTS: ProductItem[] = [
  ...FEATURED_PRODUCTS,
  {
    id: "voltpack-20k-powerbank",
    name: "VoltPack 20,000mAh Fast Power Bank",
    category: "Smart Tech",
    categoryId: "smart-tech",
    price: 32000,
    summary:
      "High-capacity portable charger with USB-C fast charging for phones, tablets, and wireless earbuds.",
    description:
      "Built for long workdays and travel when wall power is unreliable. Delivers fast top-ups across multiple devices with built-in surge protection.",
    highlights: [
      "20,000mAh high-density cell capacity",
      "Dual USB-A plus USB-C output ports",
      "LED battery level indicator",
    ],
    specs: [
      { label: "Capacity", value: "20,000mAh" },
      { label: "Charging", value: "USB-C Fast Charge" },
    ],
    optionsLabel: "Color",
    options: ["Matte Black", "Midnight Blue"],
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "nomad-rolltop-weekender",
    name: "Nomad Water-Resistant Travel Backpack",
    category: "Travel Essentials",
    categoryId: "travel-essentials",
    price: 36000,
    summary:
      "Structured everyday and weekend pack with a padded laptop sleeve and weather-treated outer fabric.",
    description:
      "Keeps daily tech, chargers, and travel clothes organized without bulky compartments. Padded shoulder straps reduce strain during longer commutes.",
    highlights: [
      "Fits up to 15.6-inch laptop",
      "Water-repellent woven exterior",
      "Hidden rear valuables pocket",
    ],
    specs: [
      { label: "Laptop Fit", value: "Up to 15.6 in" },
      { label: "Material", value: "Water-Repellent Nylon" },
    ],
    optionsLabel: "Color",
    options: ["Charcoal", "Olive"],
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "atelier-heavy-cotton-tee",
    name: "Atelier Heavyweight Cotton Tee",
    category: "Apparel",
    categoryId: "apparel",
    price: 18000,
    summary:
      "Structured everyday crewneck tee cut from breathable heavyweight cotton for clean drape and durability.",
    description:
      "Holds its collar shape and clean silhouette wash after wash, pairing easily with joggers, chinos, or layered overshirts.",
    highlights: [
      "Breathable combed cotton fabric",
      "Reinforced ribbed collar",
      "Relaxed everyday fit",
    ],
    specs: [
      { label: "Fabric", value: "Heavyweight Cotton" },
      { label: "Fit", value: "Relaxed Crewneck" },
    ],
    optionsLabel: "Size",
    options: ["S", "M", "L", "XL"],
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "lumina-ambient-desk-lamp",
    name: "Lumina Warm LED Desk & Bedside Lamp",
    category: "Luxe Home & Living",
    categoryId: "luxe-home-living",
    price: 26000,
    summary:
      "Minimalist table lamp with dimmable warm and neutral light modes for workspaces and night tables.",
    description:
      "Soft, glare-controlled lighting suited for evening reading, desk work, or calming bedroom lighting with touch brightness control.",
    highlights: [
      "Touch dimmer with multiple brightness levels",
      "Warm and neutral light tones",
      "Compact weighted base",
    ],
    specs: [
      { label: "Control", value: "Touch Dimmer" },
      { label: "Power", value: "USB Powered" },
    ],
    optionsLabel: "Finish",
    options: ["Warm White", "Matte Black"],
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
  },
];

export function getProductById(id: string): ProductItem | undefined {
  return PRODUCTS.find((item) => item.id === id);
}

export function getRelatedProducts(
  product: ProductItem,
  limit = 4,
): ProductItem[] {
  const sameCategory = PRODUCTS.filter(
    (item) => item.id !== product.id && item.categoryId === product.categoryId,
  );
  const others = PRODUCTS.filter(
    (item) => item.id !== product.id && item.categoryId !== product.categoryId,
  );

  return [...sameCategory, ...others].slice(0, limit);
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}
