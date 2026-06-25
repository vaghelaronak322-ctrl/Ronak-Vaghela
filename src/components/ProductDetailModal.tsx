import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ShoppingBag, ShieldCheck, RefreshCw, Truck, Sparkles, Check } from "lucide-react";
import { Product } from "../types";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

export default function ProductDetailModal({ product, onClose, onAddToCart }: ProductDetailModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [addedSuccess, setAddedSuccess] = useState(false);

  if (!product) return null;

  // Initialize selected size if empty
  if (!selectedSize && product.sizes.length > 0) {
    setSelectedSize(product.sizes[0]);
  }

  const handleAddToBag = () => {
    onAddToCart(product, selectedSize);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay blur */}
        <motion.div
          className="absolute inset-0 bg-black/40 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal Sheet Panel */}
        <motion.div
          className="relative bg-[#FAF9F6] border border-zinc-200 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto z-10 p-6 md:p-8 text-zinc-900 shadow-2xl"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 220 }}
        >
          {/* Close trigger button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-900 p-2 border border-zinc-200 hover:border-zinc-300 rounded-full transition-colors bg-white z-20 shadow-sm"
            data-cursor="hover"
          >
            <X size={18} />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-4">
            
            {/* Left Frame Column: Product Image Gallery */}
            <div className="md:col-span-6 flex flex-col gap-4">
              <div className="aspect-[3/4] w-full rounded overflow-hidden bg-white border border-zinc-200 relative shadow-sm">
                <img
                  src={product.images[activeImageIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {product.tag && (
                  <span className="absolute top-4 left-4 bg-accent text-white text-[9px] font-mono font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {product.tag}
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-2">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImageIndex(i)}
                      className={`w-16 h-20 rounded overflow-hidden bg-white border transition-all shadow-sm ${
                        activeImageIndex === i ? "border-accent scale-105" : "border-zinc-200 hover:border-zinc-400"
                      }`}
                      data-cursor="hover"
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Frame Column: Product Information Specs */}
            <div className="md:col-span-6 flex flex-col justify-between text-left">
              <div>
                <span className="text-[10px] font-mono text-accent tracking-widest uppercase">
                  {product.category}
                </span>
                
                <h3 className="text-xl md:text-2xl font-display font-extrabold tracking-tight text-zinc-950 uppercase mt-2">
                  {product.name}
                </h3>

                <div className="flex items-baseline gap-3 mt-3">
                  <span className="text-2xl font-mono font-black text-zinc-950">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm font-mono text-zinc-400 line-through">${product.originalPrice}</span>
                  )}
                </div>

                <div className="mt-6 border-t border-zinc-200 pt-6">
                  <p className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">DESCRIPTION</p>
                  <p className="text-xs md:text-sm text-zinc-600 leading-relaxed font-sans font-light">
                    {product.description}
                  </p>
                </div>

                {/* Sizes selection widget */}
                <div className="mt-6">
                  <p className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-3">SELECT FIT SIZE</p>
                  <div className="flex gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-12 h-12 rounded border font-mono text-xs font-bold transition-all shadow-sm ${
                          selectedSize === size
                            ? "bg-zinc-950 text-white border-zinc-950 scale-110"
                            : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400"
                        }`}
                        data-cursor="hover"
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  <p className="text-[9px] font-mono text-zinc-500 mt-2.5 uppercase">Model is 185cm wearing size L (Oversized fit recommendation).</p>
                </div>

                {/* Product spec bullet points */}
                <div className="mt-6 border-t border-zinc-200 pt-6">
                  <p className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-3">FABRIC SPECIFICATIONS</p>
                  <ul className="space-y-1.5 text-xs text-zinc-600 list-none font-sans font-light">
                    {product.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="h-1 w-1 bg-accent rounded-full" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Purchase button trigger */}
              <div className="mt-8 pt-6 border-t border-zinc-200 flex flex-col gap-4">
                <button
                  onClick={handleAddToBag}
                  className={`w-full py-4 rounded-full text-xs font-mono font-black tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-md ${
                    addedSuccess
                      ? "bg-emerald-600 text-white hover:bg-emerald-700"
                      : "bg-zinc-950 text-white hover:bg-accent"
                  }`}
                  data-cursor="hover"
                >
                  {addedSuccess ? (
                    <>
                      <Check size={14} />
                      <span>ADDED SUCCESSFULLY</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={14} />
                      <span>ADD OUTWEAR TO BAG</span>
                    </>
                  )}
                </button>

                {/* Features bar */}
                <div className="grid grid-cols-3 gap-2 text-center text-[9px] font-mono text-zinc-500 uppercase tracking-wider">
                  <div className="flex items-center justify-center gap-1">
                    <Truck size={10} className="text-zinc-400" />
                    <span>EXPRESS SHIP</span>
                  </div>
                  <div className="flex items-center justify-center gap-1 border-x border-zinc-200">
                    <RefreshCw size={10} className="text-zinc-400" />
                    <span>30-DAY EXCH</span>
                  </div>
                  <div className="flex items-center justify-center gap-1">
                    <ShieldCheck size={10} className="text-zinc-400" />
                    <span>100% GENUINE</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
