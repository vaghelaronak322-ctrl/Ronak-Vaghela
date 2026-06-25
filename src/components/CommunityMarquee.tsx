import { Flame, Instagram, Sparkles } from "lucide-react";
import { MARQUEE_TEXTS } from "../data";

const COMMUNITY_IMAGES = [
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=300&h=300&q=80",
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=300&h=300&q=80",
  "https://images.unsplash.com/photo-1554412933-514a83d2f3c8?auto=format&fit=crop&w=300&h=300&q=80",
  "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=300&h=300&q=80",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&h=300&q=80",
  "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=300&h=300&q=80",
  "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=300&h=300&q=80",
];

export default function CommunityMarquee() {
  return (
    <section
      id="community"
      className="bg-[#FAF9F6] text-zinc-900 py-24 border-b border-zinc-200/50 overflow-hidden relative"
    >
      {/* CSS keyframes styled explicitly in component to guarantee infinite scrolling across containers */}
      <style>{`
        @keyframes marquee-left {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee-left {
          display: flex;
          width: max-content;
          animation: marquee-left 35s linear infinite;
        }
        .animate-marquee-right {
          display: flex;
          width: max-content;
          animation: marquee-right 35s linear infinite;
        }
        .animate-marquee-fast {
          display: flex;
          width: max-content;
          animation: marquee-left 20s linear infinite;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-16 text-center">
        <span className="text-[10px] font-mono tracking-[0.3em] text-accent uppercase inline-flex items-center gap-1.5 justify-center">
          <Instagram size={12} className="text-accent" /> COMMUNITY FEED
        </span>
        <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight uppercase leading-none mt-4 select-none text-zinc-950">
          JOIN 150K+ ENTHUSIASTS<span className="text-accent font-black">.</span>
        </h2>
        <p className="text-zinc-600 font-sans text-xs md:text-sm mt-4 max-w-lg mx-auto">
          Share your custom drape using the hashtag <span className="text-zinc-900 font-bold">#WHATTHEFLEX</span> on socials to be featured in our permanent lookup archives.
        </p>
      </div>

      {/* Marquee Row 1: Brand Statements & Mottos */}
      <div className="border-y border-zinc-200 py-4 overflow-hidden relative flex">
        <div className="animate-marquee-left whitespace-nowrap">
          {[...MARQUEE_TEXTS, ...MARQUEE_TEXTS].map((text, idx) => (
            <div key={idx} className="inline-flex items-center gap-4 mx-8 font-display font-extrabold text-base md:text-lg tracking-wider text-zinc-700 uppercase">
              <span>{text}</span>
              <Flame size={16} className="text-accent" />
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Row 2: Customer Lifestyle Photo Grid */}
      <div className="py-8 overflow-hidden relative flex">
        <div className="animate-marquee-right whitespace-nowrap">
          {[...COMMUNITY_IMAGES, ...COMMUNITY_IMAGES].map((img, idx) => (
            <div
              key={idx}
              className="inline-block mx-4 w-40 h-40 md:w-52 md:h-52 rounded overflow-hidden bg-white border border-zinc-200 relative group cursor-pointer shadow-md"
              data-cursor="hover"
              data-cursor-text="INSTAGRAM"
            >
              <img
                src={img}
                alt="Community fashion post"
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Instagram size={20} className="text-white" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Row 3: Styling Handles */}
      <div className="border-y border-zinc-200 py-3 overflow-hidden relative flex">
        <div className="animate-marquee-fast whitespace-nowrap">
          {[
            "@alexv_nyc", "@elena.rost", "@marcus_t", "@johan_sthlm", "@street_tokyo", "@paris_couture", "@minimalist_wear", "@hypebeast_jp",
            "@alexv_nyc", "@elena.rost", "@marcus_t", "@johan_sthlm", "@street_tokyo", "@paris_couture", "@minimalist_wear", "@hypebeast_jp"
          ].map((handle, idx) => (
            <div key={idx} className="inline-flex items-center gap-3 mx-10 font-mono text-[11px] font-bold tracking-widest text-zinc-600 uppercase">
              <Sparkles size={11} className="text-zinc-400" />
              <span className="hover:text-accent transition-colors">{handle}</span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
