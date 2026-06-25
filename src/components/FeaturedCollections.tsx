import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS } from "../data";

interface FeaturedCollectionsProps {
  onCollectionSelect: (categoryName: string) => void;
}

export default function FeaturedCollections({ onCollectionSelect }: FeaturedCollectionsProps) {
  // Map category slugs based on database values
  const getCategoryQuery = (colId: string) => {
    switch (colId) {
      case "col-1":
        return "Summer Collection";
      case "col-2":
        return "Oversized T-Shirts";
      case "col-3":
        return "Linen Shirts";
      case "col-4":
        return "Premium Bottomwear";
      default:
        return "ALL";
    }
  };

  return (
    <section
      id="collections"
      className="bg-[#FAF9F6] text-zinc-900 py-24 px-4 md:px-8 border-b border-zinc-200/50"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="text-left">
            <span className="text-[10px] font-mono tracking-[0.3em] text-accent uppercase block mb-3">
              CURATED EDITIONS
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight uppercase leading-none text-zinc-950">
              FEATURED COLLECTIONS<span className="text-accent font-black">.</span>
            </h2>
          </div>
          <p className="text-zinc-600 font-sans text-xs md:text-sm max-w-sm text-left">
            Crafted for heavy layering, coastal breezes, and perfect oversized structure. Select an edition to explore items.
          </p>
        </div>

        {/* Collections Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {COLLECTIONS.map((col, index) => {
            const categoryQuery = getCategoryQuery(col.id);
            return (
              <motion.div
                key={col.id}
                className="group relative aspect-[3/4.2] overflow-hidden rounded bg-zinc-50 border border-zinc-200 cursor-pointer flex flex-col justify-end p-6 shadow-md hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => onCollectionSelect(categoryQuery)}
                data-cursor="hover"
                data-cursor-text="OPEN"
              >
                {/* Background Image with Hover Zoom */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img
                    src={col.image}
                    alt={col.title}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle dark overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10 transition-opacity duration-500 group-hover:opacity-90" />
                </div>

                {/* Card Content */}
                <div className="relative z-10 text-left">
                  <span className="text-[9px] font-mono text-accent tracking-widest uppercase">
                    {col.itemCount} PIECES AVAILABLE
                  </span>
                  
                  <h3 className="text-xl font-display font-extrabold tracking-tight text-white uppercase mt-2 group-hover:text-accent transition-colors">
                    {col.title}
                  </h3>
                  
                  <p className="text-zinc-400 text-xs font-light mt-2 line-clamp-2 leading-relaxed transition-opacity duration-300 opacity-80 group-hover:opacity-100">
                    {col.description}
                  </p>

                  {/* Slide-Up Interactive Action Button */}
                  <div className="overflow-hidden mt-6 h-0 opacity-0 group-hover:h-8 group-hover:opacity-100 transition-all duration-300 flex items-center gap-1.5 text-xs font-mono font-bold text-black bg-white px-4 py-1.5 rounded-full w-fit">
                    <span>EXPLORE DROP</span>
                    <ArrowUpRight size={13} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
