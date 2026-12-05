"use client";

import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import type { ReactNode, MouseEvent } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "lime" | "ghost" | "electric";
  className?: string;
  strength?: number;
};

const styles = {
  lime: "bg-lime text-ink",
  electric: "bg-electric text-white",
  ghost: "border border-white/25 text-paper hover:border-white/60",
};

/** Bouton qui est attiré par la souris (désactivé au tactile et en mouvement réduit). */
export function MagneticButton({ href, children, variant = "lime", className = "", strength = 0.35 }: Props) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={href}
      data-cursor="magnet"
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={`group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-4 text-sm font-semibold tracking-wide transition-colors ${styles[variant]} ${className}`}
    >
      <span className="relative z-10 flex items-center gap-3">{children}</span>
      {variant !== "ghost" && (
        <span
          aria-hidden
          className="absolute inset-0 translate-y-full rounded-full bg-white transition-transform duration-500 ease-out-expo group-hover:translate-y-0"
        />
      )}
    </motion.a>
  );
}
