"use client";

import { TiltCard } from "@/components/TiltCard";
import { useReveal } from "@/hooks/useReveal";
import { prices, extras, site } from "@/lib/content";

export function Prices() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} id="tarifs" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="mb-14 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <h2 data-reveal className="font-display text-[clamp(3rem,9vw,8rem)] leading-[0.9]">
          Les tarifs.
          <br />
          <span className="text-electric">Affichés.</span>
        </h2>
        <p data-reveal className="max-w-sm text-paper/60">
          Pas de mauvaise surprise au moment de payer : le prix affiché, c&apos;est le prix. Réservation en ligne en 30 secondes.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {prices.map((o) => (
          <div data-reveal key={o.title} className="h-full">
            <TiltCard className={o.featured ? "border-lime/60" : ""} glow={o.featured ? "255 210 63" : "255 61 127"}>
              <div className="flex h-full flex-col p-8">
                {o.featured && (
                  <span className="mb-6 self-start rounded-full bg-lime px-3 py-1 text-xs font-semibold text-ink">Le plus choisi</span>
                )}
                <h3 className="font-display text-3xl">{o.title}</h3>
                <p className="mt-1 text-sm text-mute">{o.detail}</p>
                <p className="my-8 font-display text-8xl">
                  {o.price}
                  <span className="ml-1 text-2xl text-mute">€</span>
                </p>
                <ul className="mb-8 flex-1 space-y-3 text-sm text-paper/75">
                  {o.perks.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden className="text-lime">
                        ●
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
                <a
                  href={site.booking}
                  className={`rounded-full py-3.5 text-center text-sm font-semibold transition-colors ${
                    o.featured ? "bg-lime text-ink hover:bg-white" : "border border-white/20 hover:bg-white hover:text-ink"
                  }`}
                >
                  Réserver
                </a>
              </div>
            </TiltCard>
          </div>
        ))}
      </div>

      <div data-reveal className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {extras.map((e) => (
          <div key={e.label} className="flex items-center justify-between rounded-2xl border border-white/10 px-5 py-4 text-sm">
            <span className="text-paper/70">{e.label}</span>
            <span className="font-semibold text-lime">{e.price}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
