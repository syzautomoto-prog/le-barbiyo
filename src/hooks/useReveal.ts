"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Révèle les enfants marqués [data-reveal] quand le conteneur entre à l'écran,
 * avec un léger décalage (stagger). Sans mouvement si l'utilisateur le demande.
 */
export function useReveal<T extends HTMLElement>(options?: { stagger?: number; y?: number }) {
  const ref = useRef<T>(null);

  useGSAP(
    () => {
      const items = ref.current?.querySelectorAll<HTMLElement>("[data-reveal]");
      if (!items?.length) return;
      if (prefersReducedMotion()) {
        gsap.set(items, { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        items,
        { opacity: 0, y: options?.y ?? 48 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: options?.stagger ?? 0.09,
          scrollTrigger: { trigger: ref.current, start: "top 80%" },
        },
      );
    },
    { scope: ref },
  );

  return ref;
}
