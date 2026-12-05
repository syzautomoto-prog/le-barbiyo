import Link from "next/link";
import type { ReactNode } from "react";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-40 md:px-8">
      <Link href="/" className="text-sm text-mute hover:text-lime">
        ← Retour à l&apos;accueil
      </Link>
      <h1 className="mt-6 font-display text-[clamp(2.2rem,6vw,4.5rem)] font-bold leading-none tracking-tight">{title}</h1>
      <div className="mt-12 space-y-8 text-paper/75 [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-paper">
        {children}
      </div>
    </article>
  );
}
