import { Product, Collection, MoodCard, LookbookItem, Testimonial } from "./types";

// Using generated image paths
export const HERO_IMAGE = "/src/assets/images/streetwear_hero_1782280078287.jpg";
export const BRAND_STORY_IMAGE = "/src/assets/images/brand_story_model_1782280095125.jpg";
export const NIGHT_DRIVE_IMAGE = "/src/assets/images/night_drive_mood_1782280110711.jpg";

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "HEAVYWEIGHT BOXI HOODIE",
    price: 185,
    originalPrice: 240,
    category: "Oversized T-Shirts",
    tag: "BESTSELLER",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1511105612320-2e62a04dd044?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    description: "Engineered from 500GSM ultra-dense organic French terry cotton. Featuring high-density double stitches, relaxed drop shoulders, a seamless kangaroo pouch, and structured hood geometry that retains its shape.",
    details: [
      "100% Organic French Terry Cotton",
      "Pre-shrunk to maintain pristine fit",
      "Ribbed side panels for elevated mobility",
      "Made in Portugal"
    ],
    stockCount: 12
  },
  {
    id: "prod-2",
    name: "RAW EDGE OVERSIZED TEE",
    price: 85,
    category: "Oversized T-Shirts",
    tag: "LIMITED DROP",
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "An everyday statement. Crafted in a heavy-combed 280GSM cotton jersey with raw distress edges on the neckline and hem. Oversized boxy silhouette with wide sleeves for an iconic street drape.",
    details: [
      "280GSM Heavyweight Combed Cotton",
      "Custom carbon wash for a subtle vintage distress",
      "Reinforced double-ribbed neckline",
      "Sourced from local sustainable mills"
    ],
    stockCount: 18
  },
  {
    id: "prod-3",
    name: "RESORT LINEN COLLAR SHIRT",
    price: 135,
    category: "Linen Shirts",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: ["M", "L", "XL"],
    description: "Tailored luxury for warm-weather exploration. Made of highly-breathable premium Italian flax linen, styled with an relaxed resort cuban collar, subtle tonal buttons, and flat-felled durable seams.",
    details: [
      "100% Premium Italian Flax Linen",
      "Breathable, lightweight, open-weave structure",
      "Relaxed chest with curved hemline",
      "Bio-enzyme washed for extreme softness"
    ],
    stockCount: 22
  },
  {
    id: "prod-4",
    name: "UTILITY PARACHUTE BOTTOMWEAR",
    price: 195,
    category: "Premium Bottomwear",
    tag: "LIMITED",
    images: [
      "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: ["XS", "S", "M", "L"],
    description: "Re-imagining military utility for urban flight. High-tensile Japanese nylon ripstop fabric with adjustable bungee cords at the waist and ankles. Multi-pocket design featuring hidden zip cargo compartments.",
    details: [
      "Japanese Technical Nylon Ripstop",
      "YKK premium water-resistant zippers",
      "Bungee adjustable drawcords at hems",
      "Anatomical knee pleats for maximum articulation"
    ],
    stockCount: 8
  },
  {
    id: "prod-5",
    name: "SLATE WOOL BEANIE",
    price: 55,
    category: "Accessories",
    images: [
      "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: ["O/S"],
    description: "Subtle premium accessory. Crafted with fine double-layer extra-fine merino wool for optimum thermal capture and unmatched softness. Features a high-contrast woven brand utility label stitched at the fold.",
    details: [
      "100% Extra-fine Australian Merino Wool",
      "Four-way stretch ribbed knit construct",
      "Finished with a minimalist black label",
      "Hand wash recommended"
    ],
    stockCount: 45
  },
  {
    id: "prod-6",
    name: "DISTRESSED DENIM TRUCKER JACKET",
    price: 260,
    category: "Summer Collection",
    tag: "LIMITED DROP",
    images: [
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    description: "Crafted in 14oz rigid Japanese selvedge denim, heavily hand-abraded for an authentic worn-in aesthetic. Classic panel construction with heavy-duty metal hardware and hand-stitched pockets.",
    details: [
      "14oz Rigid Japanese Selvedge Denim",
      "Custom heavy-metal hardware fasteners",
      "Slightly cropped waist with oversized arms",
      "Hand-finished in local custom wash labs"
    ],
    stockCount: 14
  }
];

export const COLLECTIONS: Collection[] = [
  {
    id: "col-1",
    title: "Summer Resort",
    description: "Breathable silhouettes crafted in luxurious Italian linen and featherweight knits.",
    image: "https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?auto=format&fit=crop&w=800&q=80",
    itemCount: 18
  },
  {
    id: "col-2",
    title: "Heavyweight Boxy Tees",
    description: "Dense 280GSM organic cotton fabrics with drop shoulder drapes.",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
    itemCount: 12
  },
  {
    id: "col-3",
    title: "Linen Uniform",
    description: "Elevating the casual breeze with crisp lines and elegant tailoring.",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
    itemCount: 9
  },
  {
    id: "col-4",
    title: "Parachute Bottomwear",
    description: "Tactical knee articulations in ultra-high tensile technical ripstop fabrications.",
    image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=800&q=80",
    itemCount: 14
  }
];

export const MOODS: MoodCard[] = [
  {
    id: "mood-1",
    title: "Urban Rebel",
    description: "For those who set the culture, define trends, and move ahead of time.",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
    colorTheme: "from-zinc-950 to-zinc-900"
  },
  {
    id: "mood-2",
    title: "Weekend Escape",
    description: "Relaxed resort structures blending high craftsmanship with absolute rest.",
    image: "https://images.unsplash.com/photo-1534126416832-a88fdf2911c2?auto=format&fit=crop&w=800&q=80",
    colorTheme: "from-amber-950/20 to-zinc-950"
  },
  {
    id: "mood-3",
    title: "Daily Essentials",
    description: "Understated luxury. Simple base layers detailed to ultimate perfection.",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
    colorTheme: "from-stone-900 to-zinc-950"
  },
  {
    id: "mood-4",
    title: "Night Drive",
    description: "Dark, reflective technical silhouettes engineered to move seamlessly after midnight.",
    image: NIGHT_DRIVE_IMAGE,
    colorTheme: "from-indigo-950/40 to-black"
  }
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: "look-1",
    title: "DUSK FLIGHT #01",
    location: "Shibuya Crossing, Tokyo",
    image: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=1200&q=80",
    outfitProducts: ["prod-1", "prod-4"]
  },
  {
    id: "look-2",
    title: "RAW TEXTURES",
    location: "Brutalist Concrete Archive, Berlin",
    image: BRAND_STORY_IMAGE,
    outfitProducts: ["prod-2", "prod-4"]
  },
  {
    id: "look-3",
    title: "NEON CARAVAN #09",
    location: "Metro Station Exit, Seoul",
    image: HERO_IMAGE,
    outfitProducts: ["prod-1", "prod-5", "prod-4"]
  },
  {
    id: "look-4",
    title: "SOUTHERN DRIFT",
    location: "Amalfi Coastal Lookout, Italy",
    image: "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=80",
    outfitProducts: ["prod-3"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Alexander Vance",
    handle: "@alexv_nyc",
    quote: "The 500GSM Boxy Hoodie is a masterpiece. It literally sits perfectly on the shoulders and feels incredibly solid. Truly elite craftsmanship.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80"
  },
  {
    id: "test-2",
    name: "Elena Rostova",
    handle: "@elena.rost",
    quote: "Usually, oversized wear just looks bulky, but WHAT THE FLEX tailors the drape with perfection. The raw edges are wonderfully distressed.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80"
  },
  {
    id: "test-3",
    name: "Marcus Thorne",
    handle: "@marcus_t",
    quote: "Their tactical parachute pants survived an entire multi-city trip with zero issues. Love the YKK zip integration and ripped texture.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80"
  }
];

export const MARQUEE_TEXTS = [
  "WHAT THE FLEX",
  "LIMITED DROP #04 AVAILABLE",
  "500GSM HEAVYWEIGHT French Terry",
  "DESIGNED FOR THE MODERN GENERATION",
  "REFUSE TO BLEND IN",
  "EXCLUSIVELY HAND-FINISHED",
  "150K+ ENTHUSIASTS STRONG",
  "FREE EXPRESS WORLDWIDE SHIPPING"
];
