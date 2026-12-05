"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { site } from "@/lib/content";

/** Barre d'action fixe en bas de l'écran sur mobile : réserver ou venir. Apparaît après le hero. */
export function MobileCallBar() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > window.innerHeight * 0.8));

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 120 }}
          animate={{ y: 0 }}
          exit={{ y: 120 }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className="fixed inset-x-3 bottom-3 z-40 flex gap-2 md:hidden"
        >
          <a href={site.booking} className="flex-1 rounded-full bg-lime py-4 text-center text-sm font-semibold text-ink shadow-2xl">
            Réserver
          </a>
          <a href={site.mapsUrl} target="_blank" rel="noopener" className="flex-1 rounded-full bg-electric py-4 text-center text-sm font-semibold text-ink shadow-2xl">
            Itinéraire
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
