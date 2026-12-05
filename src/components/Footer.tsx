"use client";

import { useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import { site, nav } from "@/lib/content";

const WORD = "BARBIY'O";

/** Footer géant : chaque lettre réagit à la proximité de la souris. */
export function Footer() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [weights, setWeights] = useState<number[]>(() => WORD.split("").map(() => 0));

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const letters = ref.current?.querySelectorAll<HTMLElement>("span[data-l]");
    if (!letters) return;
    setWeights(
      Array.from(letters).map((l) => {
        const r = l.getBoundingClientRect();
        const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
        return Math.max(0, 1 - d / 320);
      }),
    );
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 pt-20" onPointerMove={onMove} onPointerLeave={() => setWeights(weights.map(() => 0))}>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-display text-lg font-semibold">{site.fullName}</p>
          <p className="mt-3 text-sm text-paper/60">
            {site.address}
            <br />
            {site.city}
          </p>
        </div>
        <nav aria-label="Pied de page" className="flex flex-col gap-2 text-sm text-paper/70">
          {nav.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-lime">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex flex-col gap-2 text-sm text-paper/70">
          <a href={site.booking} className="text-lime">
            Réserver sur Planity
          </a>
          <Link href="/mentions-legales/" className="hover:text-lime">
            Mentions légales
          </Link>
          <Link href="/confidentialite/" className="hover:text-lime">
            Confidentialité
          </Link>
        </div>
      </div>

      <p ref={ref} aria-label="Le Barbiy'O" className="mt-16 flex select-none justify-center whitespace-nowrap px-2 font-display font-bold leading-[0.8] tracking-tighter text-[clamp(4.5rem,21vw,22rem)]">
        {WORD.split("").map((c, i) => (
          <span
            key={i}
            data-l
            aria-hidden
            className="inline-block transition-[transform,color] duration-300 ease-out"
            style={{
              transform: `translateY(${-weights[i] * 18}%) scaleY(${1 + weights[i] * 0.25})`,
              color: weights[i] > 0.35 ? "var(--color-lime)" : undefined,
            }}
          >
            {c === " " ? " " : c}
          </span>
        ))}
      </p>
      <p className="pb-8 pt-6 text-center text-xs text-mute">© {new Date().getFullYear()} {site.fullName}</p>
    </footer>
  );
}
