import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const DEFAULT_ITEMS = [
  { text: "Maker", duration: 4500, isPrimary: true },
  { text: "3D", duration: 2000, isPrimary: false },
  { text: "IP", duration: 2000, isPrimary: false },
  { text: "Forge", duration: 2000, isPrimary: false },
];

/**
 * Smooth vertical text flip for the second part of the BlockMaker logo.
 * Supports per-word durations and distinct styling between the primary brand
 * ("Maker") and secondary technical micro-badges ("3D", "IP", "Forge"), inside
 * a fixed min-width container so sibling elements never shift.
 */
export default function LayoutTextFlip({
  words = DEFAULT_ITEMS,
  duration = 2800,
  className = "",
  wordClassName = "",
  onWordChange,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isFirstRender = useRef(true);

  const items = words.map((w) =>
    typeof w === "string" ? { text: w, duration, isPrimary: true } : w
  );
  const activeItem = items[currentIndex] || items[0];

  useEffect(() => {
    if (!items || items.length <= 1) return undefined;
    const stepDuration = activeItem?.duration ?? duration;
    const timer = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, stepDuration);
    return () => clearTimeout(timer);
  }, [currentIndex, items.length, activeItem?.duration, duration]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    onWordChange?.(currentIndex, activeItem);
  }, [currentIndex, activeItem, onWordChange]);

  const isPrimary = activeItem?.isPrimary !== false;

  return (
    <span
      className={`relative inline-flex h-[30px] sm:h-[34px] min-w-[92px] sm:min-w-[106px] items-center overflow-hidden align-middle ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={activeItem.text}
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 10, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className={
            isPrimary
              ? `inline-block whitespace-nowrap leading-none ${activeItem.className || wordClassName}`
              : `ml-1.5 inline-flex items-center whitespace-nowrap rounded-md border px-2 py-0.5 text-[13px] sm:text-[14px] font-semibold leading-none tracking-wide backdrop-blur-sm ${activeItem.className || ""}`
          }
          style={isPrimary ? { WebkitTextFillColor: "transparent" } : undefined}
        >
          {activeItem.text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
