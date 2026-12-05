"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Barre de progression de lecture en haut de l'écran. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-electric via-sky to-lime"
    />
  );
}
