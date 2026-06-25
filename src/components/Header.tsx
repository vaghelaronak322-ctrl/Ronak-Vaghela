import { useState, useEffect } from "react";
import { ShoppingBag, Menu, X, ArrowUpRight } from "lucide-react";

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

export default function Header({ cartCount, onCartClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md py-4 border-b border-zinc-200/80 shadow-sm text-zinc-900"
          : "bg-transparent py-6 border-b border-transparent text-zinc-850"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Mobile Menu Trigger */}
        <button
          id="mobile-menu-open-btn"
          onClick={() => setIsMobileMenuOpen(true)}
          className="md:hidden text-zinc-900 hover:text-accent transition-colors"
          data-cursor="hover"
        >
          <Menu size={22} />
        </button>

        {/* Brand Logo - Highlighted Block Typography */}
        <div
          onClick={() => scrollToSection("hero")}
          className="cursor-pointer flex items-center gap-1.5 hover:opacity-90 transition-all select-none"
          data-cursor="hover"
        >
          <span className="text-zinc-950 font-display font-extrabold tracking-tight text-sm sm:text-base uppercase">
            WHAT THE
          </span>
          <span className="bg-accent text-white px-2 py-0.5 rounded font-display font-black text-sm sm:text-base tracking-tight uppercase shadow-sm">
            FLEX
          </span>
        </div>

        {/* Desktop Navigation Link items */}
        <nav className="hidden md:flex items-center gap-8 text-[11px] font-mono tracking-widest text-zinc-600">
          {[
            { name: "STORY", target: "brand-story" },
            { name: "COLLECTIONS", target: "collections" },
            { name: "MOODS", target: "shop-mood" },
            { name: "LOOKBOOK", target: "lookbook" },
            { name: "NEW ARRIVALS", target: "product-showcase" },
          ].map((item) => (
            <button
              key={item.name}
              onClick={() => scrollToSection(item.target)}
              className="relative py-1 group overflow-hidden cursor-pointer"
              data-cursor="hover"
            >
              <span className="block transition-transform duration-300 group-hover:-translate-y-full text-zinc-800">
                {item.name}
              </span>
              <span className="absolute top-0 left-0 block text-accent transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                {item.name}
              </span>
            </button>
          ))}
        </nav>

        {/* Action Controls (Cart & Call To Action) */}
        <div className="flex items-center gap-4">
          <button
            id="checkout-cart-trigger"
            onClick={onCartClick}
            className="relative p-2.5 text-zinc-900 bg-white hover:bg-zinc-50 border border-zinc-200 hover:border-zinc-300 rounded-full shadow-sm transition-all flex items-center justify-center"
            data-cursor="hover"
            data-cursor-text="BAG"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-white text-[9px] font-mono font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white animate-scaleIn">
                {cartCount}
              </span>
            )}
          </button>
          <button
            onClick={() => scrollToSection("product-showcase")}
            className="hidden sm:flex items-center gap-1 bg-zinc-950 hover:bg-accent text-white hover:text-white px-5 py-2 rounded-full text-[10px] font-mono font-bold tracking-widest transition-all uppercase shadow-md hover:scale-105 active:scale-95"
            data-cursor="hover"
          >
            SHOP NOW
            <ArrowUpRight size={12} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-[#FAF9F6] z-50 flex flex-col justify-between p-8 animate-fadeIn">
          {/* Top Panel */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 select-none">
              <span className="text-zinc-950 font-display font-extrabold tracking-tight text-sm sm:text-base uppercase">
                WHAT THE
              </span>
              <span className="bg-accent text-white px-2 py-0.5 rounded font-display font-black text-sm sm:text-base tracking-tight uppercase shadow-sm">
                FLEX
              </span>
            </div>
            <button
              id="mobile-menu-close-btn"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-zinc-900 hover:text-accent transition-colors p-2"
            >
              <X size={24} />
            </button>
          </div>

          {/* Nav Items */}
          <div className="flex flex-col gap-6 text-2xl font-bold tracking-wider text-left text-zinc-900 mt-12">
            {[
              { name: "Brand Story", target: "brand-story" },
              { name: "Collections", target: "collections" },
              { name: "Shop By Mood", target: "shop-mood" },
              { name: "Lookbook", target: "lookbook" },
              { name: "New Arrivals", target: "product-showcase" },
            ].map((item, index) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.target)}
                className="text-left py-1 hover:text-accent transition-colors flex items-center justify-between group border-b border-zinc-200 pb-2"
                style={{ animationDelay: `${index * 75}ms` }}
              >
                <span>{item.name}</span>
                <ArrowUpRight size={20} className="text-zinc-400 group-hover:text-accent transition-colors" />
              </button>
            ))}
          </div>

          {/* Footer of Menu */}
          <div className="border-t border-zinc-200 pt-8 font-mono text-[10px] text-zinc-500 tracking-widest uppercase flex flex-col gap-4">
            <div>
              <p className="text-zinc-600">JOIN THE CLUB</p>
              <p className="text-zinc-700 font-bold">GET 15% OFF YOUR FIRST DROP PRE-ORDER</p>
            </div>
            <div className="flex gap-4 text-zinc-600">
              <span className="hover:text-zinc-900 cursor-pointer">INSTAGRAM</span>
              <span>•</span>
              <span className="hover:text-zinc-900 cursor-pointer">TIKTOK</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
