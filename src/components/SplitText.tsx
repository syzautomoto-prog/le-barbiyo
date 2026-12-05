"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ElementType } from "react";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  by?: "word" | "char";
  delay?: number;
  /** mots (index) à mettre en couleur d'accent */
  accent?: number[];
};

/**
 * Titre qui apparaît mot par mot (ou lettre par lettre), chaque élément
 * montant depuis un masque. Le texte reste lisible par les lecteurs d'écran.
 */
export function SplitText({ text, as: Tag = "h1", className, by = "word", delay = 0, accent = [] }: Props) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  let i = 0;

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, w) => (
        <span key={w} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          {(by === "char" ? word.split("") : [word]).map((part, c) => {
            const index = i++;
            return (
              <motion.span
                key={c}
                className={`inline-block ${accent.includes(w) ? "text-lime" : ""}`}
                initial={reduce ? false : { y: "110%", rotate: 6 }}
                animate={{ y: "0%", rotate: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: delay + index * (by === "char" ? 0.03 : 0.08) }}
              >
                {part}
              </motion.span>
            );
          })}
          {w < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
}
