import { ArrowUp, Instagram, Twitter, Compass } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="footer" className="bg-[#FAF9F6] text-zinc-500 py-16 md:py-24 px-4 md:px-8 border-t border-zinc-200 font-mono text-[11px] tracking-widest relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 text-left">
        
        {/* Left Column - Brand identity display */}
        <div className="md:col-span-4 space-y-6">
          <div className="flex items-center gap-1.5 select-none">
            <span className="text-zinc-950 font-display font-extrabold tracking-tight text-lg uppercase">
              WHAT THE
            </span>
            <span className="bg-accent text-white px-2 py-0.5 rounded font-display font-black text-lg tracking-tight uppercase shadow-sm">
              FLEX
            </span>
          </div>
          <p className="font-sans font-light text-xs text-zinc-600 max-w-sm tracking-normal leading-relaxed">
            Premium luxury + raw streetwear statements designed for those who refusal to blend in. Sourced responsibly, crafted painstakingly, delivered priority.
          </p>
          <div className="flex gap-4">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-zinc-950 transition-colors" data-cursor="hover">
              <Instagram size={16} />
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-zinc-950 transition-colors" data-cursor="hover">
              <Compass size={16} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-zinc-950 transition-colors" data-cursor="hover">
              <Twitter size={16} />
            </a>
          </div>
        </div>

        {/* Column 2 - Collections links */}
        <div className="md:col-span-2.5 space-y-4">
          <p className="text-zinc-900 font-bold text-xs uppercase">COLLECTIONS</p>
          <ul className="space-y-2.5 list-none p-0 m-0">
            {["Summer Resort", "Oversized Heavy", "Linen Resort", "Parachute Technical"].map((link) => (
              <li key={link}>
                <a
                  href="#product-showcase"
                  className="hover:text-accent transition-colors uppercase text-zinc-500 hover:text-zinc-950"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("product-showcase")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 - Brand and Editorial links */}
        <div className="md:col-span-2.5 space-y-4">
          <p className="text-zinc-900 font-bold text-xs uppercase">EDITORIAL</p>
          <ul className="space-y-2.5 list-none p-0 m-0">
            {["About Us", "Contact", "Store Directory", "Founder Notes"].map((link) => (
              <li key={link}>
                <a
                  href="#brand-story"
                  className="hover:text-accent transition-colors uppercase text-zinc-500 hover:text-zinc-950"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("brand-story")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4 - Policy & Returns links */}
        <div className="md:col-span-3 space-y-4">
          <p className="text-zinc-900 font-bold text-xs uppercase">CUSTOMER DECREES</p>
          <ul className="space-y-2.5 list-none p-0 m-0 text-zinc-500">
            <li><span className="hover:text-zinc-950 cursor-pointer uppercase">SHIPPING & LOGISTICS</span></li>
            <li><span className="hover:text-zinc-950 cursor-pointer uppercase">HASSLE-FREE RETURNS</span></li>
            <li><span className="hover:text-zinc-950 cursor-pointer uppercase">DATA PROTECTION BILL</span></li>
            <li><span className="hover:text-zinc-950 cursor-pointer uppercase">CERTIFICATE OF ORIGIN</span></li>
          </ul>
        </div>

      </div>

      {/* Footer Bottom Sheet */}
      <div className="max-w-7xl mx-auto border-t border-zinc-200 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-[10px] text-zinc-500">
        <div>
          <p>© {new Date().getFullYear()} WHAT THE FLEX STREETWEAR LTD. ALL RIGHTS SECURED.</p>
          <p className="mt-1">CRAFTED FOR THE HIGH-FASHION URBAN GENERATION.</p>
        </div>

        {/* Scroll back to top */}
        <button
          onClick={handleScrollToTop}
          className="flex items-center gap-1.5 text-zinc-600 hover:text-zinc-950 transition-colors bg-white border border-zinc-200 px-4 py-2.5 rounded-full shadow-sm"
          data-cursor="hover"
        >
          <span>BACK TO SURFACE</span>
          <ArrowUp size={11} />
        </button>
      </div>
    </footer>
  );
}
