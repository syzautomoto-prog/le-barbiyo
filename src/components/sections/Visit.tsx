"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { hours, site } from "@/lib/content";
import { useReveal } from "@/hooks/useReveal";
import { MagneticButton } from "@/components/MagneticButton";

type Field = { name: string; label: string; type?: string; autoComplete?: string; multiline?: boolean; validate: (v: string) => string | null };

const fields: Field[] = [
  { name: "nom", label: "Prénom", autoComplete: "given-name", validate: (v) => (v.trim().length < 2 ? "Indiquez votre prénom." : null) },
  {
    name: "tel",
    label: "Téléphone",
    type: "tel",
    autoComplete: "tel",
    validate: (v) => (/^(\+33|0)[1-9](\s?\d{2}){4}$/.test(v.trim()) ? null : "Numéro au format 06 12 34 56 78."),
  },
  { name: "message", label: "Votre question (groupe, mariage, événement...)", multiline: true, validate: (v) => (v.trim().length < 5 ? "Écrivez quelques mots." : null) },
];

function FloatingField({ field, error, onBlur }: { field: Field; error: string | null; onBlur: (v: string) => void }) {
  const [value, setValue] = useState("");
  const [touched, setTouched] = useState(false);
  const valid = touched && !error && value.length > 0;
  const cls = `peer w-full rounded-2xl border bg-transparent px-5 pb-3 pt-7 text-base outline-none transition-colors ${
    error ? "border-signal" : valid ? "border-lime" : "border-white/15 focus:border-sky"
  }`;
  const common = {
    id: field.name,
    name: field.name,
    value,
    placeholder: " ",
    "aria-invalid": !!error,
    "aria-describedby": error ? `${field.name}-err` : undefined,
    onBlur: () => {
      setTouched(true);
      onBlur(value);
    },
  };
  return (
    <div className="relative">
      {field.multiline ? (
        <textarea {...common} rows={4} onChange={(e) => setValue(e.target.value)} className={`${cls} resize-none`} />
      ) : (
        <input {...common} type={field.type ?? "text"} autoComplete={field.autoComplete} onChange={(e) => setValue(e.target.value)} className={cls} />
      )}
      <label
        htmlFor={field.name}
        className="pointer-events-none absolute left-5 top-5 origin-left text-paper/50 transition-all duration-300 peer-focus:top-2.5 peer-focus:scale-75 peer-focus:text-sky peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:scale-75"
      >
        {field.label}
      </label>
      <AnimatePresence>
        {valid && (
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute right-5 top-5 text-lime" aria-hidden>
            ✓
          </motion.span>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {error && (
          <motion.p id={`${field.name}-err`} initial={{ opacity: 0 }} animate={{ opacity: 1, x: [0, -6, 6, -3, 0] }} exit={{ opacity: 0 }} className="mt-2 text-sm text-signal">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Infos pratiques + réservation + formulaire pour les questions (groupes, événements). */
export function Visit() {
  const ref = useReveal<HTMLElement>();
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Record<string, string | null> = {};
    fields.forEach((f) => (next[f.name] = f.validate(String(data.get(f.name) ?? ""))));
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;
    // À BRANCHER : envoi vers le service de formulaire choisi (voir README).
    setSent(true);
  };

  return (
    <section ref={ref} id="infos" className="mx-auto grid max-w-7xl gap-14 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-2">
      <div>
        <h2 data-reveal className="font-display text-[clamp(3rem,9vw,8rem)] leading-[0.9]">
          Passe
          <br />
          <span className="text-lime">au salon.</span>
        </h2>
        <address data-reveal className="mt-8 font-display text-3xl not-italic leading-tight">
          {site.address}
          <br />
          <span className="text-paper/60">{site.city}</span>
        </address>
        <dl data-reveal className="mt-8 divide-y divide-white/10 border-y border-white/10 text-sm">
          {hours.map((h) => (
            <div key={h.day} className="flex justify-between gap-4 py-4">
              <dt className="text-paper/60">{h.day}</dt>
              <dd>{h.value}</dd>
            </div>
          ))}
        </dl>
        <div data-reveal className="mt-8 flex flex-wrap gap-3">
          <MagneticButton href={site.booking}>Réserver sur Planity →</MagneticButton>
          <MagneticButton href={site.mapsUrl} variant="ghost">
            Itinéraire ↗
          </MagneticButton>
        </div>
      </div>

      <div data-reveal className="glass h-max rounded-[32px] p-6 md:p-10">
        <h3 className="font-display text-4xl">Une question ?</h3>
        <p className="mt-2 text-paper/60">Groupe, mariage, événement : laissez un message, on vous rappelle.</p>
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div key="ok" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mt-8 rounded-[24px] bg-lime p-8 text-ink" role="status">
              <p className="font-display text-4xl">Bien reçu !</p>
              <p className="mt-2">On vous rappelle très vite.</p>
            </motion.div>
          ) : (
            <motion.form key="form" onSubmit={submit} noValidate className="mt-8 grid gap-4" exit={{ opacity: 0, y: -20 }}>
              {fields.map((f) => (
                <FloatingField key={f.name} field={f} error={errors[f.name] ?? null} onBlur={(v) => setErrors((e) => ({ ...e, [f.name]: f.validate(v) }))} />
              ))}
              <button type="submit" data-cursor="magnet" className="mt-2 rounded-full bg-electric py-5 font-semibold text-ink transition-colors hover:bg-lime">
                Envoyer
              </button>
              <p className="text-xs text-mute">
                Vos coordonnées servent uniquement à vous répondre. <a href="/confidentialite/" className="underline">Confidentialité</a>
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
