export interface CategoryItem {
  id: string;
  name: string;
  itemsSummary: string;
  productCount: number;
  image: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  price: number;
  summary: string;
  highlights: string[];
  image: string;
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
    id: "tech-essentials",
    name: "Tech Essentials",
    itemsSummary: "Headphones, power accessories, mobile gear",
    productCount: 14,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "smart-living",
    name: "Smart Living",
    itemsSummary: "Portable blenders, smart home devices, kitchen aids",
    productCount: 11,
    image:
      "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "accessories",
    name: "Accessories",
    itemsSummary: "Wristwatches, earbuds, everyday jewelry",
    productCount: 18,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "car-gadgets",
    name: "Car Gadgets",
    itemsSummary: "Dash cams, GPS trackers, magnetic phone mounts",
    productCount: 9,
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "ai-travel-aid",
    name: "AI Travel Aid",
    itemsSummary: "Smart translators, compact power banks, travel adapters",
    productCount: 7,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "wellness-aid",
    name: "Wellness Aid",
    itemsSummary: "Percussion massagers, smart scales, health monitors",
    productCount: 10,
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "kicks",
    name: "Kicks",
    itemsSummary: "Everyday sneakers, running trainers, casual footwear",
    productCount: 16,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "apparel",
    name: "Apparel",
    itemsSummary: "Knitwear, breathable tees, everyday wardrobe pieces",
    productCount: 22,
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "kids-toy",
    name: "Kids Toy",
    itemsSummary: "Building blocks, plush companions, learning sets",
    productCount: 12,
    image:
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=900&q=80",
  },
];

export const FEATURED_PRODUCTS: ProductItem[] = [
  {
    id: "pro-extract-blender",
    name: "ProExtract Heavy-Duty Blender",
    category: "Smart Living",
    categoryId: "smart-living",
    price: 50000,
    badge: "Best Seller",
    summary:
      "High-torque stainless blade system built for smoothies, dry spices, and daily meal prep without overheating.",
    highlights: [
      "Video demo included on product page",
      "2-liter shatter-resistant jar",
      "1-year replacement warranty",
    ],
    image:
      "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=900&q=80",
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
    highlights: [
      "3ATM everyday splash resistance",
      "Luminous hour markers",
      "Includes gift presentation box",
    ],
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "driveguard-dual-dashcam",
    name: "DriveGuard 1080p Dual Dash Cam",
    category: "Car Gadgets",
    categoryId: "car-gadgets",
    price: 45000,
    summary:
      "Wide-angle front and cabin recording with night clarity and automatic loop storage for daily commuters.",
    highlights: [
      "170-degree wide lens coverage",
      "Motion-triggered parking monitor",
      "Plug-and-play windshield mount",
    ],
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "therapulse-deep-massager",
    name: "TheraPulse Deep Tissue Massager",
    category: "Wellness Aid",
    categoryId: "wellness-aid",
    price: 38000,
    summary:
      "Quiet percussion recovery gun with four interchangeable heads for neck, shoulder, and post-workout relief.",
    highlights: [
      "6 adjustable speed levels",
      "USB-C rechargeable battery",
      "Compact carry case included",
    ],
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "aerostride-knit-sneakers",
    name: "AeroStride Breathable Sneakers",
    category: "Kicks",
    categoryId: "kicks",
    price: 35000,
    summary:
      "Lightweight cushioned sole paired with an airy knit upper engineered for all-day walking comfort.",
    highlights: [
      "Slip-resistant rubber outsole",
      "Available in sizes 40 to 45",
      "Easy-clean mesh upper",
    ],
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "voyage-ai-pocket-translator",
    name: "Voyage Offline Voice Translator & Hub",
    category: "AI Travel Aid",
    categoryId: "ai-travel-aid",
    price: 55000,
    summary:
      "Two-way real-time voice translation across 40+ languages with built-in emergency power bank output.",
    highlights: [
      "Works with and without Wi-Fi",
      "Dual noise-canceling mics",
      "8-hour continuous battery",
    ],
    image:
      "https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "sonicwave-wireless-headphones",
    name: "SonicWave Wireless Headphones",
    category: "Accessories",
    categoryId: "accessories",
    price: 28000,
    summary:
      "Over-ear wireless headphones with cushioned cups and clear sound for calls, commutes, and long listening sessions.",
    highlights: [
      "Bluetooth wireless connection",
      "Built-in microphone",
      "Foldable travel-friendly frame",
    ],
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "velocity-running-sneakers",
    name: "Velocity Cushion Running Shoes",
    category: "Kicks",
    categoryId: "kicks",
    price: 42000,
    summary:
      "Responsive running shoes with a padded collar and grippy sole for training and everyday wear.",
    highlights: [
      "Shock-absorbing midsole",
      "Available in sizes 40 to 45",
      "Breathable upper",
    ],
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  },
];

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}
