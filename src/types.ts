export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  tag?: string; // e.g., "BESTSELLER", "LIMITED DROP", "SOLD OUT"
  images: string[];
  sizes: string[];
  description: string;
  details: string[];
  stockCount?: number;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  quantity: number;
}

export interface Collection {
  id: string;
  title: string;
  description: string;
  image: string;
  itemCount: number;
}

export interface MoodCard {
  id: string;
  title: string;
  description: string;
  image: string;
  colorTheme: string; // e.g., Slate, Sand, Desert, Obsidian
}

export interface LookbookItem {
  id: string;
  title: string;
  location: string;
  image: string;
  outfitProducts: string[]; // IDs of products worn
}

export interface Testimonial {
  id: string;
  name: string;
  handle: string;
  quote: string;
  rating: number;
  avatar: string;
}
