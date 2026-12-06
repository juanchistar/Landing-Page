import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Aceternity-inspired LayoutTextFlip adapted for React + Framer Motion.
 * Smoothly flips between words vertically while fluidly animating container width.
 */
export default function LayoutTextFlip({
  words = ["Maker", "Chain", "Forge", "3D", "IP"],
  duration = 3800,
  className = "",
  wordClassName = "",
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!words || words.length <= 1) return undefined;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % words.length);
    }, duration);
    return () => clearInterval(interval);
  }, [words, duration]);

  return (
    <motion.span
      layout
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`relative inline-flex items-center overflow-hidden align-baseline ${className}`}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[currentIndex]}
          initial={{ y: -22, opacity: 0, filter: "blur(4px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: 22, opacity: 0, filter: "blur(4px)" }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className={`inline-block whitespace-nowrap ${wordClassName}`}
          style={{ WebkitTextFillColor: "transparent" }}
        >
          {words[currentIndex]}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}
