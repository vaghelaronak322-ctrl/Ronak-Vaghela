import { useRef, useState } from "react";
import { motion } from "motion/react";
import { Eye, MapPin, Sparkles, ShoppingCart, Info, ArrowLeft, ArrowRight } from "lucide-react";
import { LOOKBOOK_ITEMS, PRODUCTS } from "../data";
import { Product } from "../types";

interface HorizontalLookbookProps {
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
}

export default function HorizontalLookbook({ onProductClick, onAddToCart }: HorizontalLookbookProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeLookId, setActiveLookId] = useState<string | null>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -400, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 400, behavior: "smooth" });
    }
  };

  // Get active products for a lookbook outfit
  const getLookbookProducts = (productIds: string[]): Product[] => {
    return PRODUCTS.filter((p) => productIds.includes(p.id));
  };

  return (
    <section
      id="lookbook"
      className="bg-[#FAF9F6] text-zinc-900 py-24 px-4 md:px-8 border-b border-zinc-200/50 overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="text-left">
            <span className="text-[10px] font-mono tracking-[0.3em] text-accent uppercase block mb-3">
              STREETWEAR JOURNAL
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight uppercase leading-none text-zinc-950">
              INTERACTIVE LOOKBOOK<span className="text-accent font-black">.</span>
            </h2>
          </div>
          
          <div className="flex items-center gap-4">
            <p className="hidden md:block text-zinc-600 font-mono text-xs tracking-wider uppercase">
              DRAG TO EXPLORE SHEETS
            </p>
            {/* Nav Arrows */}
            <div className="flex gap-2">
              <button
                onClick={scrollLeft}
                className="p-3 bg-white border border-zinc-200 rounded-full text-zinc-900 hover:text-accent hover:bg-zinc-100 shadow-sm transition-colors"
                data-cursor="hover"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                onClick={scrollRight}
                className="p-3 bg-white border border-zinc-200 rounded-full text-zinc-900 hover:text-accent hover:bg-zinc-100 shadow-sm transition-colors"
                data-cursor="hover"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Dragging Track */}
        <div
          ref={scrollContainerRef}
          className="flex gap-8 overflow-x-auto scrollbar-hide pb-8 snap-x snap-mandatory cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: "none" }}
          data-cursor="drag"
        >
          {LOOKBOOK_ITEMS.map((item, index) => {
            const featuredProducts = getLookbookProducts(item.outfitProducts);
            const isSidebarOpen = activeLookId === item.id;

            return (
              <div
                key={item.id}
                className="min-w-[320px] md:min-w-[500px] lg:min-w-[700px] aspect-[16/10] relative rounded overflow-hidden bg-zinc-50 border border-zinc-200 snap-center flex-shrink-0 shadow-xl group"
              >
                {/* Background Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/35 pointer-events-none" />

                {/* Hotspot Floating Badge */}
                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-zinc-200/50 shadow-sm flex items-center gap-1.5 text-[9px] font-mono tracking-widest text-zinc-900">
                  <MapPin size={11} className="text-accent" />
                  <span>{item.location}</span>
                </div>

                {/* Bottom Left Look Info */}
                <div className="absolute bottom-6 left-6 text-left max-w-xs md:max-w-md">
                  <span className="text-[9px] font-mono text-accent tracking-widest uppercase">
                    EDITORIALS: VOL.0{index + 1}
                  </span>
                  <h3 className="text-xl md:text-2xl font-display font-extrabold tracking-tight text-white uppercase mt-1">
                    {item.title}
                  </h3>
                  
                  {/* Outfit trigger Button */}
                  <button
                    onClick={() => setActiveLookId(isSidebarOpen ? null : item.id)}
                    className="mt-4 flex items-center gap-2 bg-white text-black hover:bg-accent hover:text-white px-4 py-2 rounded-full text-[10px] font-mono font-bold tracking-widest transition-all uppercase shadow-md"
                    data-cursor="hover"
                  >
                    <Eye size={12} />
                    <span>{isSidebarOpen ? "CLOSE OUTFIT" : "VIEW OUTFIT"}</span>
                  </button>
                </div>

                {/* Hotspot Overlay Trigger Dot */}
                <motion.div
                  className="absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer hidden md:block"
                  animate={{ scale: [1, 1.25, 1] }}
                  transition={{ repeat: Infinity, duration: 2.5 }}
                  onClick={() => setActiveLookId(isSidebarOpen ? null : item.id)}
                  data-cursor="hover"
                  data-cursor-text="HOTSPOT"
                >
                  <div className="w-10 h-10 rounded-full bg-accent/25 backdrop-blur-sm border border-accent flex items-center justify-center shadow-lg">
                    <div className="w-3 h-3 rounded-full bg-accent" />
                  </div>
                </motion.div>

                {/* Slide-In Outfit Drawer Panel */}
                <motion.div
                  className="absolute top-0 right-0 w-[240px] md:w-[320px] h-full bg-white/95 border-l border-zinc-200 p-6 flex flex-col justify-between z-20 backdrop-blur-md overflow-y-auto shadow-2xl"
                  initial={{ x: "100%" }}
                  animate={{ x: isSidebarOpen ? 0 : "100%" }}
                  transition={{ type: "spring", damping: 25, stiffness: 220 }}
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between pb-4 border-b border-zinc-200">
                      <span className="text-[10px] font-mono text-zinc-800 tracking-widest uppercase flex items-center gap-1">
                        <Sparkles size={11} className="text-accent" /> WEAR IT NOW
                      </span>
                      <button
                        onClick={() => setActiveLookId(null)}
                        className="text-zinc-500 hover:text-zinc-900 font-mono text-[9px] uppercase tracking-wider font-bold"
                      >
                        CLOSE
                      </button>
                    </div>

                    {/* Outfit Product List */}
                    <div className="mt-6 space-y-5 text-left">
                      {featuredProducts.map((p) => (
                        <div key={p.id} className="group/prod flex items-center gap-3.5 bg-zinc-50/60 p-2.5 rounded border border-zinc-200 hover:border-accent transition-all shadow-sm">
                          <img
                            src={p.images[0]}
                            alt={p.name}
                            className="w-14 h-18 object-cover rounded bg-white border border-zinc-100 shadow-sm"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-[11px] font-sans font-black tracking-tight text-zinc-950 uppercase truncate group-hover/prod:text-accent transition-colors">
                              {p.name}
                            </h4>
                            <p className="text-[10px] font-mono text-zinc-600 mt-1">${p.price}</p>
                            
                            <div className="flex items-center gap-2 mt-2">
                              <button
                                onClick={() => onProductClick(p)}
                                className="text-[9px] font-mono text-zinc-500 hover:text-zinc-950 flex items-center gap-0.5"
                              >
                                <Info size={9} /> INFO
                              </button>
                              <button
                                onClick={() => onAddToCart(p, p.sizes[0] || "M")}
                                className="text-[9px] font-mono text-accent hover:text-accent/80 flex items-center gap-0.5 ml-2 font-bold"
                              >
                                <ShoppingCart size={9} /> ADD
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Bundle Add Action */}
                  <div className="pt-6 border-t border-zinc-200 mt-6">
                    <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">COMPLETE LOOK BUNDLE</p>
                    <p className="text-lg font-black text-zinc-950 mt-1">
                      ${featuredProducts.reduce((sum, p) => sum + p.price, 0)}
                    </p>
                    <button
                      onClick={() => {
                        featuredProducts.forEach((p) => onAddToCart(p, p.sizes[0] || "M"));
                        setActiveLookId(null);
                      }}
                      className="w-full mt-4 bg-zinc-950 text-white hover:bg-accent py-2.5 rounded text-[10px] font-mono font-bold tracking-widest transition-all uppercase shadow-md"
                    >
                      ADD OUTFIT TO BAG
                    </button>
                  </div>
                </motion.div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
