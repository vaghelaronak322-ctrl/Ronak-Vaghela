import { useState } from "react";
import { TESTIMONIALS } from "../data";
import { Star, ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const prevSlide = () => {
    setActiveIdx((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIdx((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const active = TESTIMONIALS[activeIdx];

  return (
    <section
      id="testimonials"
      className="bg-[#FAF9F6] text-zinc-900 py-24 px-4 md:px-8 border-b border-zinc-200/50"
    >
      <div className="max-w-4xl mx-auto text-center relative">
        <span className="text-[10px] font-mono tracking-[0.3em] text-accent uppercase inline-block mb-4">
          VERIFIED CRITIQUES
        </span>
        
        <Quote size={40} className="mx-auto text-zinc-200/80 mb-8" />

        {/* Text Area with Animations */}
        <div className="min-h-[220px] md:min-h-[180px] flex items-center justify-center relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <p className="text-xl md:text-2xl font-sans font-light italic leading-relaxed text-zinc-800 max-w-3xl mx-auto">
                &ldquo;{active.quote}&rdquo;
              </p>

              {/* Stars Row */}
              <div className="flex items-center justify-center gap-1">
                {Array.from({ length: active.rating }).map((_, i) => (
                  <Star key={i} size={14} className="fill-accent text-accent" />
                ))}
              </div>

              {/* User Portrait Block */}
              <div className="flex items-center justify-center gap-3">
                <img
                  src={active.avatar}
                  alt={active.name}
                  className="w-10 h-10 rounded-full object-cover border border-zinc-200 shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left">
                  <p className="text-xs font-mono font-bold text-zinc-950 uppercase tracking-wider">{active.name}</p>
                  <p className="text-[10px] font-mono text-zinc-500 mt-0.5">{active.handle}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation sliders */}
        <div className="flex items-center justify-center gap-4 mt-12">
          <button
            onClick={prevSlide}
            className="p-3 bg-white border border-zinc-200 rounded-full text-zinc-400 hover:text-accent hover:border-zinc-300 transition-colors shadow-sm"
            data-cursor="hover"
          >
            <ArrowLeft size={14} />
          </button>
          
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500 font-bold">
            <span className="text-zinc-900">0{activeIdx + 1}</span>
            <span>/</span>
            <span>0{TESTIMONIALS.length}</span>
          </div>

          <button
            onClick={nextSlide}
            className="p-3 bg-white border border-zinc-200 rounded-full text-zinc-400 hover:text-accent hover:border-zinc-300 transition-colors shadow-sm"
            data-cursor="hover"
          >
            <ArrowRight size={14} />
          </button>
        </div>

      </div>
    </section>
  );
}
