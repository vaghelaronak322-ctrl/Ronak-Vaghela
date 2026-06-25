import { useState, useEffect, MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Filter, ShoppingCart, Eye, Heart, Sparkles, SlidersHorizontal } from "lucide-react";
import { PRODUCTS } from "../data";
import { Product } from "../types";

interface ProductShowcaseProps {
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
  selectedFilter: string;
  setSelectedFilter: (filter: string) => void;
}

const CATEGORIES = ["ALL", "Oversized T-Shirts", "Linen Shirts", "Premium Bottomwear", "Accessories", "Summer Collection"];

export default function ProductShowcase({
  onProductClick,
  onAddToCart,
  selectedFilter,
  setSelectedFilter,
}: ProductShowcaseProps) {
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [favorites, setFavorites] = useState<string[]>([]);

  // Pre-fill default sizes
  useEffect(() => {
    const defaults: Record<string, string> = {};
    PRODUCTS.forEach((p) => {
      defaults[p.id] = p.sizes[0] || "M";
    });
    setSelectedSizes(defaults);
  }, []);

  const filteredProducts =
    selectedFilter === "ALL"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedFilter);

  const toggleFavorite = (id: string, e: MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="product-showcase"
      className="bg-white text-zinc-900 py-24 px-4 md:px-8 border-b border-zinc-100"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="text-left">
            <span className="text-[10px] font-mono tracking-[0.3em] text-accent uppercase block mb-3">
              SHOP DEPARTMENTS
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight uppercase leading-none select-none text-zinc-950">
              NEW ARRIVALS<span className="text-accent font-black">.</span>
            </h2>
          </div>

          {/* Size Alert Banner */}
          <div className="bg-secondary/5 border border-secondary/15 p-4 rounded flex items-center gap-3 max-w-sm text-left">
            <span className="bg-accent text-white text-xs px-2 py-0.5 rounded font-mono font-bold">BATCH DROP</span>
            <div>
              <p className="text-[10px] font-mono tracking-wider font-semibold uppercase text-secondary">LIMITED PRODUCTION RUN</p>
              <p className="text-[9px] font-mono text-zinc-600 mt-0.5 uppercase">No restocks planned for standard capsules.</p>
            </div>
          </div>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-6 border-b border-zinc-100 mb-12">
          <SlidersHorizontal size={14} className="text-zinc-400 mr-2 flex-shrink-0" />
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`px-5 py-2.5 rounded-full text-[10px] font-mono tracking-widest font-bold uppercase transition-all duration-300 border flex-shrink-0 ${
                selectedFilter === cat
                  ? "bg-secondary text-white border-secondary shadow-lg scale-105"
                  : "bg-zinc-50 text-zinc-600 border-zinc-200/80 hover:text-zinc-950 hover:border-zinc-400"
              }`}
              data-cursor="hover"
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Showcase Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((p, index) => {
              const isHovered = hoveredProduct === p.id;
              const sizeSelected = selectedSizes[p.id] || "M";
              const isFav = favorites.includes(p.id);

              return (
                <motion.div
                  layout
                  key={p.id}
                  className="group flex flex-col h-full text-left cursor-pointer"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  onClick={() => onProductClick(p)}
                  onMouseEnter={() => setHoveredProduct(p.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                >
                  
                  {/* Photo Canvas Container */}
                  <div className="relative aspect-[3/4] w-full bg-zinc-50 overflow-hidden rounded border border-zinc-150 shadow-md hover:shadow-lg transition-shadow duration-300">
                    
                    {/* Badge Pill Overlay */}
                    {p.tag && (
                      <span className="absolute top-4 left-4 z-10 bg-accent text-white text-[9px] font-mono font-black tracking-widest px-2.5 py-1 rounded-full uppercase">
                        {p.tag}
                      </span>
                    )}

                    {/* Favorite Button */}
                    <button
                      onClick={(e) => toggleFavorite(p.id, e)}
                      className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-md hover:bg-white p-2.5 rounded-full border border-zinc-200/60 text-zinc-800 shadow-sm transition-all hover:scale-110"
                      data-cursor="hover"
                    >
                      <Heart
                        size={14}
                        className={isFav ? "fill-accent text-accent" : "text-zinc-600"}
                      />
                    </button>

                    {/* Image Swapping - Default to Alt on hover */}
                    <div className="absolute inset-0 w-full h-full transition-transform duration-1000 ease-out group-hover:scale-105">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                          isHovered && p.images[1] ? "opacity-0" : "opacity-100"
                        }`}
                        referrerPolicy="no-referrer"
                      />
                      {p.images[1] && (
                        <img
                          src={p.images[1]}
                          alt={`${p.name} detail view`}
                          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                            isHovered ? "opacity-100" : "opacity-0"
                          }`}
                          referrerPolicy="no-referrer"
                        />
                      )}
                    </div>

                    {/* Urgency overlay if stock is low */}
                    {p.stockCount && p.stockCount <= 12 && (
                      <div className="absolute bottom-4 left-4 z-10 bg-white/90 backdrop-blur-sm border border-zinc-200/50 px-3 py-1 rounded text-[9px] font-mono text-accent font-black uppercase flex items-center gap-1 shadow-sm">
                        <Sparkles size={10} className="text-accent animate-pulse" /> ONLY {p.stockCount} LEFT IN BATCH
                      </div>
                    )}

                    {/* Inline Quick-Add Overlay on Hover */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950 via-zinc-900/90 to-transparent p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10 text-center">
                      <p className="text-[9px] font-mono text-zinc-300 uppercase tracking-widest mb-3">SELECT FIT SIZE</p>
                      
                      {/* Sizes Buttons */}
                      <div className="flex flex-wrap items-center justify-center gap-1.5">
                        {p.sizes.map((size) => (
                          <button
                            key={size}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedSizes((prev) => ({ ...prev, [p.id]: size }));
                            }}
                            className={`w-10 h-10 rounded border font-mono text-xs font-bold transition-all ${
                              sizeSelected === size
                                ? "bg-accent text-white border-accent scale-115"
                                : "bg-black/60 text-white border-white/20 hover:border-white/50"
                            }`}
                            data-cursor="hover"
                          >
                            {size}
                          </button>
                        ))}
                      </div>

                      {/* Quick Add trigger */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddToCart(p, sizeSelected);
                        }}
                        className="w-full mt-4 bg-white hover:bg-accent hover:text-white text-zinc-950 py-3 rounded-full text-[10px] font-mono font-extrabold tracking-widest transition-all uppercase flex items-center justify-center gap-1.5 hover:scale-102 active:scale-98 shadow-md"
                        data-cursor="hover"
                      >
                        <ShoppingCart size={11} /> ADD TO BAG
                      </button>
                    </div>

                  </div>

                  {/* Product Copy Block */}
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">{p.category}</p>
                      <h3 className="text-sm font-display font-extrabold tracking-tight text-zinc-900 uppercase mt-1 group-hover:text-accent transition-colors truncate">
                        {p.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      {p.originalPrice && (
                        <p className="text-[10px] font-mono text-zinc-400 line-through">${p.originalPrice}</p>
                      )}
                      <p className="text-sm font-mono font-bold text-zinc-950 mt-0.5">${p.price}</p>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
