import { motion } from "motion/react";
import { Sparkles, Eye } from "lucide-react";
import { MOODS } from "../data";

interface ShopByMoodProps {
  onMoodSelect: (categoryName: string) => void;
}

export default function ShopByMood({ onMoodSelect }: ShopByMoodProps) {
  // Map moods to matching catalog filters
  const getCategoryFromMood = (moodId: string) => {
    switch (moodId) {
      case "mood-1": // Urban Rebel
        return "Oversized T-Shirts";
      case "mood-2": // Weekend Escape
        return "Linen Shirts";
      case "mood-3": // Daily Essentials
        return "Accessories";
      case "mood-4": // Night Drive
        return "Premium Bottomwear";
      default:
        return "ALL";
    }
  };

  return (
    <section
      id="shop-mood"
      className="bg-white text-zinc-900 py-24 px-4 md:px-8 border-b border-zinc-100"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-mono tracking-[0.3em] text-accent uppercase inline-flex items-center gap-1.5 justify-center">
            <Sparkles size={11} className="text-accent animate-spin" /> MATCH THE MOOD
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight uppercase leading-none mt-4 select-none text-zinc-950">
            CHOOSE YOUR FREQUENCY<span className="text-accent font-black">.</span>
          </h2>
          <p className="text-zinc-600 font-sans text-xs md:text-sm mt-4">
            Do not just buy garments. Align with a lifestyle statement. Select a sonic frequency and fit aesthetic below.
          </p>
        </div>

        {/* Mood Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOODS.map((mood, index) => {
            const categoryMatch = getCategoryFromMood(mood.id);
            return (
              <motion.div
                key={mood.id}
                className="group relative h-[480px] overflow-hidden rounded bg-zinc-50 border border-zinc-150 cursor-pointer flex flex-col justify-end p-8 shadow-md hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => onMoodSelect(categoryMatch)}
                data-cursor="hover"
                data-cursor-text="MATCH"
              >
                {/* Background Image Parallax with Scale on hover */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={mood.image}
                    alt={mood.title}
                    className="w-full h-full object-cover grayscale-[30%] opacity-75 transition-all duration-1000 ease-out group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-95"
                    referrerPolicy="no-referrer"
                  />
                  {/* Backdrop Color Tint Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${mood.colorTheme} via-black/20 to-transparent transition-opacity duration-500`} />
                </div>

                {/* Content Overlay */}
                <div className="relative z-10 text-left">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono text-accent tracking-widest uppercase">
                      FIT SET: 0{index + 1}
                    </span>
                    <Eye size={12} className="text-zinc-500 group-hover:text-accent transition-colors" />
                  </div>

                  <h3 className="text-2xl font-display font-extrabold tracking-tight text-white uppercase mt-2 group-hover:translate-x-1.5 transition-transform duration-300">
                    {mood.title}
                  </h3>

                  <p className="text-zinc-400 text-xs font-light mt-3 leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                    {mood.description}
                  </p>

                  {/* Aesthetic spec line */}
                  <div className="flex items-center gap-2 mt-6 pt-4 border-t border-white/5 text-[9px] font-mono text-zinc-500 tracking-widest uppercase">
                    <span>SECTOR: 0{index + 1}</span>
                    <span>•</span>
                    <span className="text-zinc-300 group-hover:text-accent transition-colors">SHOP {categoryMatch.split(" ")[0]}</span>
                  </div>
                </div>

                {/* Outer frame accent hover box */}
                <div className="absolute inset-4 border border-white/0 group-hover:border-white/5 rounded transition-all duration-500 pointer-events-none" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
