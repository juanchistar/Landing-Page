import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Smooth vertical text flip for the second part of the BlockMaker logo.
 * Uses a fixed min-width and overflow-hidden without `layout` so sibling text
 * ("Block") and navbar links never shift horizontally.
 */
export default function LayoutTextFlip({
  words = ["Maker", "3D", "IP", "Forge"],
  duration = 2800,
  className = "",
  wordClassName = "",
  onWordChange,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (!words || words.length <= 1) return undefined;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % words.length);
    }, duration);
    return () => clearInterval(interval);
  }, [words, duration]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    onWordChange?.(currentIndex, words[currentIndex]);
  }, [currentIndex, words, onWordChange]);

  return (
    <span
      className={`relative inline-flex min-w-[84px] sm:min-w-[100px] items-center overflow-hidden align-baseline ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[currentIndex]}
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 10, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className={`inline-block whitespace-nowrap ${wordClassName}`}
          style={{ WebkitTextFillColor: "transparent" }}
        >
          {words[currentIndex]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
