"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { nav, site } from "@/lib/content";

/** Navbar qui se cache en descendant et revient en remontant ; menu plein écran sur mobile. */
export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 160 && !open);
    setSolid(y > 40);
  });

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8"
      >
        <nav
          aria-label="Navigation principale"
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-3 transition-colors duration-500 md:px-6 ${
            solid || open ? "glass" : "bg-transparent"
          }`}
        >
          <Link href="/" className="flex items-center gap-3" aria-label={`${site.fullName}, accueil`}>
            <span className="font-display text-2xl leading-none tracking-wide">
              Le Barbiy&apos;<span className="text-lime">O</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="group relative text-sm text-paper/80 transition-colors hover:text-paper">
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-lime transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={site.booking}
              className="hidden rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-ink sm:inline-block"
            >
              Réserver
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-white/20 md:hidden"
            >
              <span className={`absolute h-px w-5 bg-paper transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-1"}`} />
              <span className={`absolute h-px w-5 bg-paper transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-1"}`} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-electric px-6 pb-10 pt-28 text-ink md:hidden"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="flex flex-col gap-2">
              {nav.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a href={l.href} onClick={() => setOpen(false)} className="font-display text-6xl">
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="space-y-2">
              <a href={site.booking} className="block font-display text-3xl text-ink">
                Réserver sur Planity →
              </a>
              <p className="text-sm text-ink/80">
                {site.address}, {site.city}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
