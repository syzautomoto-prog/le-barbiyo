"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import { team, site } from "@/lib/content";

/**
 * L'équipe et la réputation, en carrousel qu'on fait glisser (souris ou doigt),
 * avec boutons pour le clavier. Aucun avis inventé : la note renvoie vers Planity.
 */
export function Team() {
  const viewport = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [bounds, setBounds] = useState({ left: 0, right: 0 });

  useEffect(() => {
    const measure = () => setBounds({ left: Math.min(0, viewport.current!.offsetWidth - trackRef.current!.scrollWidth), right: 0 });
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const step = (dir: 1 | -1) => {
    const w = (trackRef.current!.firstElementChild as HTMLElement).offsetWidth + 20;
    animate(x, Math.max(bounds.left, Math.min(0, x.get() - dir * w)), { type: "spring", stiffness: 260, damping: 32 });
  };

  return (
    <section id="equipe" className="overflow-hidden py-24 md:py-32">
      <div className="mx-auto mb-12 flex max-w-7xl flex-wrap items-end justify-between gap-6 px-5 md:px-8">
        <h2 className="font-display text-[clamp(3rem,9vw,8rem)] leading-[0.9]">
          Trois barbiers.
          <br />
          <span className="text-sky">Une signature.</span>
        </h2>
        <div className="flex gap-3">
          <button type="button" onClick={() => step(-1)} aria-label="Précédent" className="grid h-14 w-14 place-items-center rounded-full border border-white/20 text-xl transition-colors hover:bg-white hover:text-ink">
            ←
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Suivant" className="grid h-14 w-14 place-items-center rounded-full border border-white/20 text-xl transition-colors hover:bg-white hover:text-ink">
            →
          </button>
        </div>
      </div>

      <div ref={viewport} className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div ref={trackRef} data-cursor="drag" drag="x" dragConstraints={bounds} dragElastic={0.12} style={{ x }} className="flex w-max gap-5">
          {team.map((m) => (
            <figure key={m.name} className="relative flex h-[420px] w-[78vw] shrink-0 select-none flex-col justify-end overflow-hidden rounded-[28px] bg-ink-2 p-8 ring-1 ring-white/10 sm:w-[340px]">
              <div
                aria-hidden
                className="absolute inset-0"
                style={{ background: `radial-gradient(circle at 50% 30%, hsl(${m.hue} 100% 60% / .5), transparent 60%)` }}
              />
              <span aria-hidden className="absolute left-1/2 top-[14%] -translate-x-1/2 font-display text-[11rem] leading-none text-white/90 [text-shadow:0_0_40px_currentColor]" style={{ color: `hsl(${m.hue} 100% 65%)` }}>
                {m.name[0]}
              </span>
              <figcaption className="relative">
                <p className="font-display text-5xl">{m.name}</p>
                <p className="text-sm uppercase tracking-[0.2em] text-paper/60">{m.role}</p>
                <p className="mt-3 text-xs text-mute">Photo à venir</p>
              </figcaption>
            </figure>
          ))}
          <a
            href={site.booking}
            className="flex h-[420px] w-[78vw] shrink-0 select-none flex-col justify-between rounded-[28px] bg-lime p-8 text-ink sm:w-[340px]"
          >
            <span className="font-display text-[7rem] leading-none">4,9</span>
            <span>
              <span className="block font-display text-4xl leading-none">300 avis</span>
              <span className="mt-2 block text-sm">Note moyenne sur Planity. Lire les avis et réserver →</span>
            </span>
          </a>
          <div className="flex h-[420px] w-[78vw] shrink-0 select-none flex-col justify-between rounded-[28px] bg-electric p-8 text-ink sm:w-[340px]">
            <span className="text-sm uppercase tracking-[0.2em]">Au salon</span>
            <span>
              <span className="block font-display text-4xl leading-none">Reuzel · Mr Bear Family</span>
              <span className="mt-2 block text-sm">Les produits pros utilisés au salon, aussi en vente sur place.</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
