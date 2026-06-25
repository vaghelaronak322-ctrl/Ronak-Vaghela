import { motion } from "motion/react";
import { ArrowDown, Flame, Play } from "lucide-react";
import { HERO_IMAGE } from "../data";

interface HeroProps {
  onExploreClick: () => void;
  onShopClick: () => void;
}

export default function Hero({ onExploreClick, onShopClick }: HeroProps) {
  // Setup standard letter-by-letter strings
  const titleLine1 = "WE DON'T SELL CLOTHES.";
  const titleLine2 = "WE BUILD CONFIDENCE.";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.2,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", damping: 12, stiffness: 100 },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#FAF9F6] py-20"
    >
      {/* Background Image Container with Smooth Slow Zoom */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.65 }}
          transition={{ duration: 6, ease: "easeOut" }}
        />
        {/* Gradients to blend top header, bottom, and side visuals with elite glassmorphism feel */}
        <div className="absolute inset-0 bg-[#FAF9F6]/55 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6] via-transparent to-[#FAF9F6]/30" />
        <div className="absolute inset-0 bg-gradient-to-tr from-accent/10 via-secondary/5 to-transparent" />
      </div>

      {/* Floating interactive drops badge */}
      <div className="absolute top-28 md:top-32 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full border border-zinc-200 shadow-sm select-none">
        <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
        <span className="text-[9px] font-mono tracking-[0.2em] text-zinc-800 uppercase flex items-center gap-1">
          <Flame size={10} className="text-accent" /> LIMITED DROP #04 AVAILABLE NOW
        </span>
      </div>

      {/* Content Canvas */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 z-10 text-center flex flex-col items-center justify-center mt-12">
        {/* Oversized Cinematic Typography Reveal */}
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="font-display font-extrabold tracking-tight select-none uppercase max-w-4xl"
        >
          {/* Line 1 */}
          <div className="block overflow-hidden pb-1 text-zinc-900 text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-[1.2]">
            {titleLine1.split("").map((char, index) => (
              <motion.span
                key={`l1-${index}`}
                variants={letterVariants}
                className="inline-block origin-bottom"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </div>

          {/* Line 2 with highlight text - Styled beautifully proportional */}
          <div className="block overflow-hidden text-accent text-base sm:text-lg md:text-xl lg:text-2xl leading-[1.2] mt-2">
            {titleLine2.split("").map((char, index) => (
              <motion.span
                key={`l2-${index}`}
                variants={letterVariants}
                className="inline-block origin-bottom"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </div>
        </motion.h1>

        {/* Subtitle / Subheading with slide up */}
        <motion.p
          className="text-zinc-600 text-sm md:text-lg tracking-wider font-sans font-light mt-6 max-w-xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 1 }}
        >
          Premium Streetwear Designed For The Modern Generation.
        </motion.p>

        {/* Buttons / CTA controls */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 w-full max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
        >
          <button
            onClick={onShopClick}
            className="w-full sm:w-auto bg-zinc-950 hover:bg-accent text-white hover:text-white px-8 py-4 rounded-full font-mono font-bold text-xs tracking-widest transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg flex items-center justify-center gap-2"
            data-cursor="hover"
          >
            SHOP COLLECTION
          </button>
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto bg-white hover:bg-zinc-50 text-zinc-900 border border-zinc-200/80 shadow-sm px-8 py-4 rounded-full font-mono font-bold text-xs tracking-widest transition-all duration-300 flex items-center justify-center gap-2"
            data-cursor="hover"
          >
            <Play size={12} className="fill-zinc-900 text-zinc-900" />
            EXPLORE LOOKBOOK
          </button>
        </motion.div>

        {/* Scroll hint Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-400 hover:text-zinc-900 cursor-pointer transition-colors"
          onClick={() => {
            document.getElementById("brand-story")?.scrollIntoView({ behavior: "smooth" });
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ delay: 2.2, repeat: Infinity, duration: 2.5 }}
          data-cursor="hover"
        >
          <span className="text-[9px] tracking-widest font-mono font-medium">SCROLL DOWN</span>
          <ArrowDown size={14} className="animate-bounce text-accent" />
        </motion.div>
      </div>
    </section>
  );
}
