"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.22,
  });

  return (
    <motion.div
      aria-hidden
      className="fixed left-0 top-0 z-[110] h-[2px] w-full origin-left bg-signal"
      style={{ scaleX }}
    />
  );
}
