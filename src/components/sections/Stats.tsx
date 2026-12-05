"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { stats } from "@/lib/content";

function Counter({ value, decimals, suffix }: { value: number; decimals: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- affichage direct sans animation
      setN(value);
      return;
    }
    const c = animate(0, value, { duration: 2, ease: [0.16, 1, 0.3, 1], onUpdate: setN });
    return () => c.stop();
  }, [inView, value, reduce]);

  return (
    <span ref={ref} className="tabular-nums">
      {n.toLocaleString("fr-FR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section aria-label="Chiffres clés" className="border-y border-white/10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`px-5 py-14 md:px-8 md:py-20 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} border-white/10 lg:border-l lg:first:border-l-0`}>
            <p className="font-display text-[clamp(3.4rem,8vw,7rem)] leading-none text-lime">
              <Counter {...s} />
            </p>
            <p className="mt-4 max-w-[14rem] text-sm text-paper/60">{s.label}</p>
          </div>
        ))}
      </div>
      <p className="mx-auto max-w-7xl px-5 pb-6 text-xs text-mute md:px-8">
        Note et nombre d&apos;avis : Planity, relevés le 30/11/2026.
      </p>
    </section>
  );
}
