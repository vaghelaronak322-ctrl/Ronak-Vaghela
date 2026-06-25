import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorType, setCursorType] = useState<"default" | "hover" | "view" | "drag">("default");
  const [cursorText, setCursorText] = useState("");

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 40, stiffness: 400, mass: 0.6 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Detect mobile touch devices - disable custom cursor
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    setIsVisible(true);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const hoverElement = target.closest("[data-cursor]");
      if (hoverElement) {
        const type = hoverElement.getAttribute("data-cursor") as any;
        setCursorType(type || "hover");
        
        const text = hoverElement.getAttribute("data-cursor-text") || "";
        setCursorText(text);
      } else {
        setCursorType("default");
        setCursorText("");
      }
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <motion.div
      id="custom-cursor"
      className="fixed top-0 left-0 pointer-events-none z-50 flex items-center justify-center rounded-full mix-blend-difference"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        translateX: "-50%",
        translateY: "-50%",
        width: cursorType === "view" ? 80 : cursorType === "drag" ? 70 : cursorType === "hover" ? 50 : 16,
        height: cursorType === "view" ? 80 : cursorType === "drag" ? 70 : cursorType === "hover" ? 50 : 16,
        backgroundColor: cursorType === "default" ? "rgba(255, 255, 255, 1)" : "rgba(255, 255, 255, 0.9)",
      }}
      animate={{
        scale: 1,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      {(cursorType === "view" || cursorType === "drag") && (
        <span className="text-[10px] font-mono tracking-widest text-black font-bold uppercase select-none">
          {cursorText || (cursorType === "view" ? "VIEW" : "DRAG")}
        </span>
      )}
    </motion.div>
  );
}
