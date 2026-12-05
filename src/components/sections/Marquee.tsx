import { marquee } from "@/lib/content";

function Row({ reverse = false, outline = false }: { reverse?: boolean; outline?: boolean }) {
  const items = [...marquee, ...marquee];
  return (
    <div className="flex overflow-hidden">
      <div className={`marquee-track flex shrink-0 items-center gap-10 pr-10 ${reverse ? "reverse" : ""}`}>
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span
              className={`font-display text-4xl font-bold uppercase md:text-6xl ${
                outline ? "text-transparent [-webkit-text-stroke:1.5px_var(--color-paper)]" : "text-ink"
              }`}
            >
              {t}
            </span>
            <span aria-hidden className={`text-3xl ${outline ? "text-lime" : "text-electric"}`}>
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Deux bandeaux qui défilent en sens inverse, légèrement inclinés. */
export function Marquee() {
  return (
    <section aria-label="Nos formations en bref" className="relative overflow-hidden py-16">
      <div className="-rotate-2 bg-lime py-5">
        <Row />
      </div>
      <div className="mt-6 rotate-1 py-2">
        <Row reverse outline />
      </div>
    </section>
  );
}
