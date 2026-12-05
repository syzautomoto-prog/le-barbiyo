"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { about } from "@/lib/content";

/** Texte qui s'allume mot par mot, au rythme du scroll. */
export function About() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const words = ref.current?.querySelectorAll(".w");
      if (!words?.length || prefersReducedMotion()) return;
      gsap.fromTo(
        words,
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 70%", end: "bottom 60%", scrub: true },
        },
      );
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="apropos" className="mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-40">
      <p className="mb-10 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-mute">
        <span className="h-px w-10 bg-lime" /> Le salon
      </p>
      <p className="font-display text-[clamp(1.7rem,4.2vw,3.6rem)] font-semibold leading-[1.15] tracking-tight">
        {about.split(" ").map((w, i) => (
          <span key={i} className="w">
            {w}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
