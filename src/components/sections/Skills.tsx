"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { skills } from "@/lib/content";
import { SkillIcon } from "@/components/Icons";

/**
 * Galerie des formations en scroll horizontal « pinné » (ordinateur) :
 * on descend, les panneaux défilent de droite à gauche, avec un parallax
 * sur les visuels. Sur mobile : rangée qui se fait glisser au doigt.
 */
export function Skills() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const el = track.current!;
        // Le rail devient une bande pleine largeur déplacée par GSAP (sinon : défilement natif).
        el.style.overflow = "visible";
        el.style.width = "max-content";
        el.style.scrollSnapType = "none";
        const distance = () => el.scrollWidth - window.innerWidth + 64;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        el.querySelectorAll<HTMLElement>("[data-parallax]").forEach((v) => {
          gsap.fromTo(
            v,
            { xPercent: -14 },
            {
              xPercent: 14,
              ease: "none",
              scrollTrigger: { trigger: v, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            },
          );
        });
        return () => {
          el.style.overflow = el.style.width = el.style.scrollSnapType = "";
          ScrollTrigger.refresh();
        };
      });
      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <section ref={section} id="savoir-faire" className="relative overflow-hidden bg-lime text-ink md:min-h-[100svh]">
      <div className="flex h-full flex-col justify-center py-20 md:py-0">
        <div className="mx-auto mb-10 flex w-full max-w-7xl items-end justify-between gap-12 px-5 md:px-8">
          <h2 className="font-display text-[clamp(3rem,9vw,8rem)] leading-[0.9]">
            Le savoir-
            <br />
            faire.
          </h2>
          <p className="hidden max-w-[16rem] text-sm text-ink/70 md:block">Faites défiler : six spécialités, une même exigence du détail.</p>
        </div>

        <div
          ref={track}
          data-cursor="drag"
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:px-8"
        >
          {skills.map((f) => (
            <article
              key={f.title}
              className="group relative flex h-[440px] w-[82vw] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-[32px] p-7 text-white sm:w-[380px] md:h-[62vh] md:w-[34vw] md:max-w-[520px]"
              style={{ background: `hsl(${f.hue} 30% 12%)` }}
            >
              <div
                data-parallax
                aria-hidden
                className="absolute inset-[-10%] transition-transform duration-[1.2s] ease-out-expo group-hover:scale-110"
                style={{
                  background: `radial-gradient(circle at 70% 25%, hsl(${f.hue} 100% 60% / .55), transparent 50%), radial-gradient(circle at 10% 100%, hsl(${(f.hue + 60) % 360} 90% 45% / .45), transparent 55%)`,
                }}
              >
                <SkillIcon name={f.icon} className="absolute right-[8%] top-[12%] h-[50%] w-[50%] text-white/40 [filter:drop-shadow(0_0_12px_currentColor)]" />
              </div>
              <span className="relative font-display text-sm font-semibold tracking-widest text-white/80">{f.tag}</span>
              <div className="relative">
                <h3 className="font-display text-4xl leading-none md:text-5xl">{f.title}</h3>
                <p className="mt-3 max-w-xs text-white/85">{f.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
