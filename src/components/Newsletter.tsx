import { useState, FormEvent } from "react";
import { Mail, CheckCircle2, Copy, Check } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribed(true);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText("WTF15");
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <section
      id="newsletter"
      className="bg-white text-zinc-900 py-24 px-4 md:px-8 border-b border-zinc-200/50 relative overflow-hidden"
    >
      {/* Decorative ambient lighting backdrops */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <span className="text-[10px] font-mono tracking-[0.3em] text-accent uppercase inline-block mb-4 animate-pulse">
          EXCLUSIVE COMMUNIQUE
        </span>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight uppercase leading-tight select-none text-zinc-950">
          GET EARLY ACCESS TO EVERY DROP<span className="text-accent font-black">.</span>
        </h2>
        
        <p className="text-zinc-600 font-sans text-xs md:text-sm mt-4 max-w-lg mx-auto leading-relaxed">
          Sign up below to join our early access list. Get instant SMS notification sheets, access drops 2 hours before the public, and enjoy premium pre-order options.
        </p>

        <div className="mt-12 max-w-md mx-auto">
          {!isSubscribed ? (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-400">
                  <Mail size={16} />
                </div>
                <input
                  required
                  type="email"
                  placeholder="ENTER YOUR EMAIL ADRESSE"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-[#FAF9F6] border border-zinc-200 text-xs text-zinc-900 rounded-full pl-10 pr-4 py-4 w-full focus:outline-none focus:border-accent font-mono tracking-widest uppercase transition-colors shadow-inner"
                />
              </div>
              <button
                type="submit"
                className="bg-zinc-950 hover:bg-accent text-white font-mono font-bold text-xs tracking-widest uppercase px-8 py-4 rounded-full transition-all duration-300 transform active:scale-95 flex-shrink-0 shadow-md"
                data-cursor="hover"
              >
                JOIN THE CLUB
              </button>
            </form>
          ) : (
            <div className="bg-[#FAF9F6] border border-zinc-200 p-6 md:p-8 rounded-lg text-left animate-fadeIn shadow-sm">
              <div className="flex items-center gap-3 text-emerald-600 mb-4">
                <CheckCircle2 size={24} />
                <span className="font-sans font-black uppercase tracking-wider text-sm">YOU&apos;RE IN THE ARCHIVES</span>
              </div>
              
              <p className="text-zinc-600 text-xs md:text-sm leading-relaxed font-sans font-light">
                We have added your address to the batch list. As a welcome premium, copy your pre-order passcode below to unlock <span className="text-zinc-950 font-bold">15% discount sheets</span> on your active shopping cart checkout.
              </p>

              <div className="flex items-center justify-between bg-white border border-zinc-200 p-4 rounded mt-6 font-mono shadow-sm">
                <div>
                  <p className="text-[9px] text-zinc-500 uppercase tracking-widest font-semibold">YOUR DECREE CODE</p>
                  <p className="text-xl font-black text-accent mt-1">WTF15</p>
                </div>
                <button
                  onClick={handleCopyCode}
                  className="bg-zinc-950 hover:bg-accent hover:text-white text-white px-4 py-3 rounded-full transition-all active:scale-95 flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase shadow-sm"
                  data-cursor="hover"
                >
                  {isCopied ? (
                    <>
                      <Check size={12} className="text-emerald-400" />
                      <span className="text-emerald-400">COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>COPY CODE</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="text-[10px] font-mono text-zinc-500 mt-6 uppercase">
          *No spam. Unsubscribe anytime. We respect your attention span.
        </p>
      </div>
    </section>
  );
}
