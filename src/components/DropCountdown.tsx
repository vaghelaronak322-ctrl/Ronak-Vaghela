import { useEffect, useState } from "react";
import { Sparkles, Flame } from "lucide-react";

export default function DropCountdown() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 28,
    minutes: 42,
    seconds: 15,
  });

  useEffect(() => {
    // Generate a ticking effect that loops or counts down realistically
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 24, minutes: 0, seconds: 0 }; // reset
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatNum = (num: number) => String(num).padStart(2, "0");

  return (
    <div id="drop-countdown" className="bg-secondary text-white py-3 border-b border-secondary/20 shadow-sm overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono">
        
        {/* Left Side: Pulse Alert */}
        <div className="flex items-center gap-2 tracking-widest text-zinc-100">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
          <span className="text-white font-bold uppercase">NEXT DROP #04</span>
          <span className="hidden sm:inline text-white/40">|</span>
          <span className="hidden sm:inline uppercase text-[10px] text-white flex items-center gap-1">
            <Flame size={12} className="text-white" /> ONLY 50 PIECES PER ITEM
          </span>
        </div>

        {/* Center Side: Countdown Ticker */}
        <div className="flex items-center gap-3">
          <span className="text-[10px] tracking-wider text-zinc-200 uppercase">RELEASING IN</span>
          <div className="flex items-center gap-1.5 font-bold text-sm">
            <div className="bg-white text-secondary px-2 py-0.5 rounded shadow-sm font-black">
              {formatNum(timeLeft.hours)}
            </div>
            <span className="text-white/60 animate-pulse">:</span>
            <div className="bg-white text-secondary px-2 py-0.5 rounded shadow-sm font-black">
              {formatNum(timeLeft.minutes)}
            </div>
            <span className="text-white/60 animate-pulse">:</span>
            <div className="bg-white text-secondary px-2 py-0.5 rounded shadow-sm font-black">
              {formatNum(timeLeft.seconds)}
            </div>
          </div>
        </div>

        {/* Right Side: Limited Status */}
        <div className="flex items-center gap-4 text-zinc-100 text-[10px] tracking-widest">
          <div className="flex items-center gap-1">
            <span className="text-white">★</span>
            <span>4.9 RATING</span>
          </div>
          <div className="hidden lg:flex items-center gap-1">
            <Sparkles size={11} className="text-white" />
            <span>150K+ STRONG</span>
          </div>
        </div>
      </div>
    </div>
  );
}
