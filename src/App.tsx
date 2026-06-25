/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import DropCountdown from "./components/DropCountdown";
import BrandStory from "./components/BrandStory";
import FeaturedCollections from "./components/FeaturedCollections";
import ShopByMood from "./components/ShopByMood";
import HorizontalLookbook from "./components/HorizontalLookbook";
import ProductShowcase from "./components/ProductShowcase";
import WhyChooseUs from "./components/WhyChooseUs";
import CommunityMarquee from "./components/CommunityMarquee";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import ProductDetailModal from "./components/ProductDetailModal";
import CustomCursor from "./components/CustomCursor";

import { CartItem, Product } from "./types";

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedFilter, setSelectedFilter] = useState("ALL");

  // Add Item to cart with chosen size
  const handleAddToCart = (product: Product, size: string) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === size
      );

      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx].quantity += 1;
        return copy;
      } else {
        return [...prev, { product, selectedSize: size, quantity: 1 }];
      }
    });
    // Open cart drawer immediately for premium customer shopping path!
    setIsCartOpen(true);
  };

  // Update item quantity inside cart
  const handleUpdateQuantity = (productId: string, size: string, change: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.selectedSize === size) {
            return { ...item, quantity: Math.max(1, item.quantity + change) };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove individual item from cart
  const handleRemoveItem = (productId: string, size: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.selectedSize === size))
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Connect collection click to target filtering
  const handleCollectionSelect = (categoryName: string) => {
    setSelectedFilter(categoryName);
    const element = document.getElementById("product-showcase");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Connect CTA navigation
  const handleExploreLookbook = () => {
    document.getElementById("lookbook")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleShopCollection = () => {
    setSelectedFilter("ALL");
    document.getElementById("product-showcase")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-[#FAF9F6] text-zinc-900 min-h-screen relative font-sans selection:bg-accent selection:text-white antialiased overflow-x-hidden">
      {/* Custom Mouse Follower Spring Cursor */}
      <CustomCursor />

      {/* Ticker Timer announcement */}
      <DropCountdown />

      {/* Navigation Header */}
      <Header
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
      />

      {/* Main Sections */}
      <main>
        {/* Cinematic landing hero banner */}
        <Hero
          onExploreClick={handleExploreLookbook}
          onShopClick={handleShopCollection}
        />

        {/* Brand manifesto with brutalist parallax */}
        <BrandStory />

        {/* Large edition collection masonry */}
        <FeaturedCollections onCollectionSelect={handleCollectionSelect} />

        {/* Shop By Mood department grids */}
        <ShopByMood onMoodSelect={handleCollectionSelect} />

        {/* Dragging lookbook hotspots slider */}
        <HorizontalLookbook
          onProductClick={(p) => setSelectedProduct(p)}
          onAddToCart={handleAddToCart}
        />

        {/* Interactive Shopping Catalog Grid */}
        <ProductShowcase
          onProductClick={(p) => setSelectedProduct(p)}
          onAddToCart={handleAddToCart}
          selectedFilter={selectedFilter}
          setSelectedFilter={setSelectedFilter}
        />

        {/* Sourcing & technical benefits layout */}
        <WhyChooseUs />

        {/* Double infinite scrolling social marq */}
        <CommunityMarquee />

        {/* verified reviews block slider */}
        <Testimonials />

        {/* Early access newsletter capture with coupon codes */}
        <Newsletter />
      </main>

      {/* Brand footer details */}
      <Footer />

      {/* Shopping Cart Side panel drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Product Detail overlay modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
