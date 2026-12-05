"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type State = "default" | "link" | "magnet" | "drag" | "text";

/**
 * Curseur personnalisé : un point + un anneau qui change selon l'élément survolé
 * (lien, bouton magnétique, zone à glisser). Uniquement avec une souris.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<State>("default");
  const [hidden, setHidden] = useState(true);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 380, damping: 32, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- activation unique côté client
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor], a, button, input, textarea, select, label");
      if (!el) return setState("default");
      const c = el.dataset.cursor as State | undefined;
      if (c) return setState(c);
      if (el.matches("input, textarea, select")) return setState("text");
      setState("link");
    };
    const leave = () => setHidden(true);

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  const ring = {
    default: { scale: 1, opacity: 0.6 },
    link: { scale: 1.8, opacity: 1 },
    magnet: { scale: 2.4, opacity: 0.9 },
    drag: { scale: 2.6, opacity: 1 },
    text: { scale: 0.6, opacity: 0.8 },
  }[state];

  return (
    <div aria-hidden className={`pointer-events-none fixed inset-0 z-[100] transition-opacity ${hidden ? "opacity-0" : "opacity-100"}`}>
      <motion.div
        style={{ x: rx, y: ry }}
        className="absolute -left-5 -top-5 flex h-10 w-10 items-center justify-center"
      >
        <motion.div
          animate={ring}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className={`flex h-10 w-10 items-center justify-center rounded-full border ${
            state === "drag" ? "border-lime bg-lime text-ink" : "border-paper/70"
          } ${state === "magnet" ? "mix-blend-difference" : ""}`}
        >
          {state === "drag" && <span className="text-[5px] font-bold uppercase tracking-widest">Glisser</span>}
        </motion.div>
      </motion.div>
      <motion.div style={{ x, y }} className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full bg-lime" />
    </div>
  );
}
