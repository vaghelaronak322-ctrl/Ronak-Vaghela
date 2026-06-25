import { Product, Collection, MoodCard, LookbookItem, Testimonial } from "./types";

// Using high-resolution curated Unsplash streetwear model assets
export const HERO_IMAGE = "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1600&auto=format&fit=crop";
export const BRAND_STORY_IMAGE = "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1000&auto=format&fit=crop";
export const NIGHT_DRIVE_IMAGE = "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop";

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "WTF PUFF PRINT OVERSIZED HOODIE",
    price: 135,
    originalPrice: 180,
    category: "Oversized Hoodies",
    tag: "BESTSELLER",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["S", "M", "L", "XL"],
    description: "Engineered from 500GSM ultra-dense organic French terry cotton. Featuring high-density puff print logo on the chest, relaxed drop shoulders, a seamless kangaroo pouch, and structured double-layered hood geometry that retains its shape.",
    details: [
      "100% Organic French Terry Cotton (500GSM)",
      "High-density premium 3D Puff Print",
      "Pre-shrunk to maintain pristine fit",
      "Ribbed side panels for elevated mobility"
    ],
    stockCount: 12
  },
  {
    id: "prod-2",
    name: "SIGNATURE BOX-FIT GRAPHIC TEE",
    price: 65,
    category: "Oversized T-Shirts",
    tag: "LIMITED DROP",
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "An everyday statement. Crafted in heavy-combed 280GSM cotton jersey with raw distress edges on the neckline and hem. Oversized boxy silhouette with wide drop sleeves for an iconic street drape. Features the signature WTFlex back-graphic.",
    details: [
      "280GSM Heavyweight Combed Cotton",
      "Custom carbon wash for a subtle vintage distress",
      "Screen-printed high-contrast back graphic",
      "Reinforced double-ribbed neckline"
    ],
    stockCount: 18
  },
  {
    id: "prod-3",
    name: "RETRO WASH OVERSIZED SHIRT",
    price: 85,
    category: "Vintage Shirts",
    images: [
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["M", "L", "XL"],
    description: "Tailored luxury for warm-weather street exploration. Made of a highly-durable structured cotton-blend weave with retro wash styling, relaxed cuban collar, custom matte hardware buttons, and flat-felled seams.",
    details: [
      "Heavyweight textured cotton-flax weave",
      "Relaxed chest with straight hemline",
      "Matt-finished custom buttons",
      "Bio-enzyme washed for extreme comfort"
    ],
    stockCount: 22
  },
  {
    id: "prod-4",
    name: "WTF UTILITY PARACHUTE CARGOS",
    price: 115,
    category: "Premium Pants",
    tag: "LIMITED",
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?q=80&w=1000&auto=format&fit=crop"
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
    name: "WTF LOGO WOVEN BEANIE",
    price: 35,
    category: "Accessories",
    images: [
      "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["O/S"],
    description: "Subtle premium accessory. Crafted with fine double-layer extra-fine merino wool for optimum thermal capture and unmatched softness. Features a high-contrast woven brand utility label stitched at the fold.",
    details: [
      "100% Extra-fine Australian Merino Wool",
      "Four-way stretch ribbed knit construct",
      "Finished with a minimalist WTF label",
      "Hand wash recommended"
    ],
    stockCount: 45
  },
  {
    id: "prod-6",
    name: "WTF HEAVY DISTRESSED DENIM JACKET",
    price: 175,
    category: "Vintage Denim",
    tag: "LIMITED DROP",
    images: [
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?q=80&w=1000&auto=format&fit=crop"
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
    title: "Oversized Hoodies",
    description: "Breathable heavy silhouettes crafted in dense 500GSM organic cotton and premium fleece.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop",
    itemCount: 18
  },
  {
    id: "col-2",
    title: "Signature Graphic Tees",
    description: "Dense 280GSM organic cotton fabrics with drop shoulder drapes and original puff print back graphics.",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop",
    itemCount: 12
  },
  {
    id: "col-3",
    title: "Vintage Wash Shirts",
    description: "Elevating the casual street breeze with box-fit cuts, crisp utility lines and elegant tailoring.",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800&auto=format&fit=crop",
    itemCount: 9
  },
  {
    id: "col-4",
    title: "Utility Cargos & Pants",
    description: "Tactical knee articulations and bungee hems in ultra-high tensile technical ripstop fabrications.",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop",
    itemCount: 14
  }
];

export const MOODS: MoodCard[] = [
  {
    id: "mood-1",
    title: "Urban Rebel",
    description: "For those who set the culture, define trends, and move ahead of time.",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop",
    colorTheme: "from-zinc-950 to-zinc-900"
  },
  {
    id: "mood-2",
    title: "Distressed Archive",
    description: "Relaxed vintage structures blending raw edge aesthetics with ultimate comfort.",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=800&auto=format&fit=crop",
    colorTheme: "from-amber-950/20 to-zinc-950"
  },
  {
    id: "mood-3",
    title: "Daily Essentials",
    description: "Understated streetwear luxury. Simple base layers detailed to ultimate perfection.",
    image: "https://images.unsplash.com/photo-1618335829737-2228915674e0?q=80&w=800&auto=format&fit=crop",
    colorTheme: "from-stone-900 to-zinc-950"
  },
  {
    id: "mood-4",
    title: "Night Drive",
    description: "Dark, reflective technical silhouettes engineered to move seamlessly after midnight.",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
    colorTheme: "from-indigo-950/40 to-black"
  }
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: "look-1",
    title: "DUSK FLIGHT #01",
    location: "Shibuya Crossing, Tokyo",
    image: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?q=80&w=1200&auto=format&fit=crop",
    outfitProducts: ["prod-1", "prod-4"]
  },
  {
    id: "look-2",
    title: "RAW TEXTURES",
    location: "Brutalist Concrete Archive, Berlin",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop",
    outfitProducts: ["prod-2", "prod-4"]
  },
  {
    id: "look-3",
    title: "NEON CARAVAN #09",
    location: "Metro Station Exit, Seoul",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop",
    outfitProducts: ["prod-1", "prod-5", "prod-4"]
  },
  {
    id: "look-4",
    title: "SOUTHERN DRIFT",
    location: "Amalfi Coastal Lookout, Italy",
    image: "https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=1200&auto=format&fit=crop",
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
