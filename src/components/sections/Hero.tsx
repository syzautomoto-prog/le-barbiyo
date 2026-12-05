"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { SplitText } from "@/components/SplitText";
import { MagneticButton } from "@/components/MagneticButton";
import { site } from "@/lib/content";

/**
 * Hero plein écran : néons jaune, rose et cyan qui dérivent, enseigne de barbier
 * géante dont les rayures tournent, titre révélé lettre par lettre.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const poleY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const poleR = useTransform(scrollYProgress, [0, 1], [8, -6]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="grain relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-32 md:pb-24">
      <div aria-hidden className="absolute inset-0">
        <div className="blob absolute -left-[25%] -top-[25%] h-[70vmax] w-[70vmax] rounded-full bg-electric/35 blur-[130px]" />
        <div className="blob absolute -right-[20%] top-[5%] h-[55vmax] w-[55vmax] rounded-full bg-sky/25 blur-[130px] [animation-delay:-6s]" />
        <div className="blob absolute bottom-[-35%] left-[25%] h-[55vmax] w-[55vmax] rounded-full bg-lime/25 blur-[130px] [animation-delay:-12s]" />
      </div>

      {/* Enseigne de barbier */}
      <motion.div
        aria-hidden
        style={reduce ? undefined : { y: poleY, rotate: poleR }}
        className="absolute right-[9%] top-[13%] h-[22%] w-[46px] md:right-[6%] md:top-[12%] md:h-[58%] md:w-[clamp(70px,8vw,120px)]"
      >
        <div className="absolute -top-6 left-1/2 h-8 w-[130%] -translate-x-1/2 rounded-t-full bg-gradient-to-b from-zinc-200 to-zinc-500" />
        <div className="relative h-full overflow-hidden rounded-[999px] border-4 border-zinc-300/80 shadow-[0_0_80px_rgba(255,61,127,.45)]">
          <div className="pole-stripes absolute inset-x-0 top-0 h-[200%] bg-[repeating-linear-gradient(-35deg,#f7f3ea_0_34px,#ff3d7f_34px_68px,#f7f3ea_68px_102px,#2de2e6_102px_136px)]" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-white/25" />
        </div>
        <div className="absolute -bottom-6 left-1/2 h-8 w-[130%] -translate-x-1/2 rounded-b-full bg-gradient-to-t from-zinc-200 to-zinc-500" />
      </motion.div>

      <motion.div style={reduce ? undefined : { y: textY, opacity: fade }} className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-paper/90 md:tracking-[0.2em]"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-lime" /> Vitry-sur-Seine · ouvert 7j/7
        </motion.p>

        <SplitText
          text="Frais. Net. Barbiy'O."
          by="char"
          className="font-display text-[clamp(4.2rem,15vw,15rem)] leading-[0.86]"
          accent={[2]}
          delay={0.2}
        />
        <p aria-hidden className="neon-flicker mt-2 font-display text-[clamp(1.2rem,2.6vw,2rem)] text-electric [text-shadow:0_0_18px_#ff3d7f]">
          Barbier · coiffeur homme
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="max-w-xl text-lg text-paper/75 md:text-xl"
          >
            Dégradés au millimètre, barbe au rasoir, coupe enfant. Coupe à 15 €, coupe + barbe à 20 €, avenue Rouget de Lisle.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.8 }}
            className="flex flex-wrap gap-3"
          >
            <MagneticButton href={site.booking}>
              Réserver <span aria-hidden>→</span>
            </MagneticButton>
            <MagneticButton href="#tarifs" variant="ghost">
              Voir les tarifs
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
