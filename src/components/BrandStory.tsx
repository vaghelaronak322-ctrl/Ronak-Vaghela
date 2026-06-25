import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { BRAND_STORY_IMAGE } from "../data";

export default function BrandStory() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Bind scrolling offsets relative to viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Scale from 1.05 down to 0.95 or up depending on scroll
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const imageTranslateY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      id="brand-story"
      ref={containerRef}
      className="bg-white text-zinc-900 py-24 md:py-36 px-4 md:px-8 overflow-hidden border-b border-zinc-100"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Side: Brand Narrative */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <span className="text-[10px] font-mono tracking-[0.3em] text-accent uppercase mb-4">
            OUR MANIFESTO
          </span>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight leading-tight uppercase max-w-2xl select-none text-zinc-950">
            CREATED FOR PEOPLE WHO REFUSE TO BLEND IN<span className="text-accent font-black">.</span>
          </h2>

          <div className="mt-8 space-y-6 text-zinc-600 text-sm md:text-base leading-relaxed font-sans font-light max-w-xl">
            <p>
              We began with a simple irritation: high fashion felt too soft, and mainstream streetwear felt too cheap. WHAT THE FLEX was born in the shadows of concrete structures, designed for those who navigate the urban grid with intent.
            </p>
            <p>
              Every garment is a fortress of confidence. We source ultra-dense raw cotton, execute custom heavy enzyme washes, and engineer shapes that structure your presence. We do not do seasons. We drop limited collections when inspiration demands it.
            </p>
            <p>
              WHAT THE FLEX isn&apos;t just apparel—it&apos;s a shared subculture. A movement of 150,000+ creators, rebels, and modern visionaries who believe that true luxury lies in simplicity, weight, and complete unapologetic volume.
            </p>
          </div>

          {/* Core Stat Boxes */}
          <div className="grid grid-cols-3 gap-6 pt-10 border-t border-zinc-150 mt-12 max-w-md">
            <div>
              <p className="text-2xl md:text-3xl font-sans font-black text-zinc-950">500G</p>
              <p className="text-[9px] font-mono tracking-wider text-zinc-500 uppercase mt-1">FRENCH TERRY</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-sans font-black text-zinc-950">100%</p>
              <p className="text-[9px] font-mono tracking-wider text-zinc-500 uppercase mt-1">PRE-SHRUNK</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-sans font-black text-zinc-950">LIMITED</p>
              <p className="text-[9px] font-mono tracking-wider text-zinc-500 uppercase mt-1">BATCH DROPS</p>
            </div>
          </div>
        </div>

        {/* Right Side: Portrait image with smooth scroll-parallax scaling */}
        <div className="lg:col-span-5 relative flex justify-center">
          <div className="relative w-full max-w-md aspect-[3/4] overflow-hidden rounded bg-zinc-50 border border-zinc-100 shadow-2xl">
            {/* Parallax Container */}
            <motion.div
              className="absolute inset-0 w-full h-[116%]"
              style={{
                scale: imageScale,
                y: imageTranslateY,
              }}
              data-cursor="view"
              data-cursor-text="STORY"
            >
              <img
                src={BRAND_STORY_IMAGE}
                alt="WHAT THE FLEX Streetwear Brutalist Portrait"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {/* Overlay shadow borders */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6]/30 via-transparent to-transparent" />
            </motion.div>
          </div>

          {/* Floating graphic element */}
          <div className="absolute -bottom-6 -left-6 bg-white border border-zinc-200/85 text-zinc-500 p-6 hidden sm:block font-mono text-[9px] tracking-widest uppercase rounded shadow-2xl select-none">
            <p className="text-zinc-950 font-black">WHAT THE FLEX MANIFESTO #01</p>
            <p className="mt-1 text-zinc-600">GERMANY / BERLIN SECTOR</p>
            <p className="text-zinc-400 mt-2">COORDINATES: 52.5200° N</p>
          </div>
        </div>

      </div>
    </section>
  );
}
