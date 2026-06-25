import { Shield, Sparkles, RefreshCcw, Truck } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      id: 1,
      icon: <Sparkles className="text-accent" size={24} />,
      title: "PREMIUM FABRICS",
      description: "Dense 500GSM French terry cotton, raw combed wool, and high-tensile technical ripstop nylon sourced from Europe and Japan.",
    },
    {
      id: 2,
      icon: <Truck className="text-accent" size={24} />,
      title: "EXPRESS SHIPPING",
      description: "Priority processing and worldwide express shipping with real-time GPS tracking. Free delivery on all capsule pre-orders.",
    },
    {
      id: 3,
      icon: <RefreshCcw className="text-accent" size={24} />,
      title: "EASY EXCHANGES",
      description: "Hassle-free 30-day size swaps and complete returns. Your visual satisfaction and structural fit are our absolute priorities.",
    },
    {
      id: 4,
      icon: <Shield className="text-accent" size={24} />,
      title: "LIMITED DROPS",
      description: "Strictly limited production runs. Only 50 copies ever made per item. Each piece has its individual batch serial code stitched.",
    },
  ];

  return (
    <section
      id="why-choose-us"
      className="bg-white text-zinc-900 py-24 px-4 md:px-8 border-b border-zinc-200/50"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-left mb-16 max-w-xl">
          <span className="text-[10px] font-mono tracking-[0.3em] text-accent uppercase block mb-3">
            TECHNICAL INTEGRITY
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight uppercase leading-none text-zinc-950">
            WHY WE FLY HIGHER<span className="text-accent font-black">.</span>
          </h2>
          <p className="text-zinc-600 font-sans text-xs md:text-sm mt-4 leading-relaxed">
            Every thread, stitch, and zipper is an intentional design choice. We do not manufacture mass product—we craft structured streetwear statements.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item) => (
            <div
              key={item.id}
              className="bg-[#FAF9F6] border border-zinc-200/60 p-8 rounded text-left transition-all hover:border-zinc-300 hover:bg-white group shadow-sm hover:shadow-md"
              data-cursor="hover"
            >
              <div className="mb-6 p-3 bg-white border border-zinc-150 rounded-lg w-fit transition-all group-hover:scale-110 shadow-sm">
                {item.icon}
              </div>
              
              <h3 className="text-lg font-display font-extrabold tracking-tight text-zinc-950 uppercase group-hover:text-accent transition-colors">
                {item.title}
              </h3>
              
              <p className="text-zinc-600 text-xs md:text-sm font-light leading-relaxed mt-3">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
