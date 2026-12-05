"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Preloader court (≈1,3 s) : un trait de tondeuse balaie l'écran et un compteur
 * monte, puis le rideau se lève. Une fois par session, jamais en mouvement réduit.
 */
export function Preloader() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("barbiyo-preloaded") === "1";
      sessionStorage.setItem("barbiyo-preloaded", "1");
    } catch {}
    if (reduce || seen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- décision unique au montage
      setShow(false);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    let raf = 0;
    const loop = (t: number) => {
      const p = Math.min(1, (t - start) / 1100);
      setCount(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(loop);
      else setTimeout(() => setShow(false), 200);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!show) document.documentElement.style.overflow = "";
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          role="status"
          aria-label="Chargement"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-6 overflow-hidden bg-ink"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <p className="font-display text-[22vw] leading-none text-paper md:text-[12rem]">
            {count}
            <span className="text-lime">%</span>
          </p>
          <div className="relative h-2 w-[60vw] max-w-md overflow-hidden rounded-full bg-white/10">
            <div
              className="absolute inset-y-0 left-0 bg-[repeating-linear-gradient(-45deg,#ff3d7f_0_10px,#f7f3ea_10px_20px,#2de2e6_20px_30px)]"
              style={{ width: `${count}%` }}
            />
          </div>
          <p className="text-xs uppercase tracking-[0.4em] text-mute">Le Barbiy&apos;O · Vitry</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
