import type { Skill } from "@/lib/content";

const paths: Record<Skill["icon"], React.ReactNode> = {
  clipper: (
    <>
      <path d="M44 20 H84 L80 108 Q64 118 48 108 Z" />
      <path d="M40 20 H88" />
      <path d="M48 10 V20 M58 10 V20 M70 10 V20 M80 10 V20" />
      <circle cx="64" cy="64" r="8" />
    </>
  ),
  razor: (
    <>
      <path d="M18 74 L84 30 Q96 24 100 34 L38 84 Z" />
      <path d="M38 84 Q46 104 30 114" />
      <circle cx="40" cy="82" r="4" />
    </>
  ),
  scissors: (
    <>
      <circle cx="34" cy="94" r="14" />
      <circle cx="94" cy="94" r="14" />
      <path d="M44 84 L100 18" />
      <path d="M84 84 L28 18" />
    </>
  ),
  kid: (
    <>
      <circle cx="64" cy="50" r="26" />
      <path d="M40 40 Q52 18 72 26 Q86 30 90 44" />
      <path d="M54 56 Q64 64 74 56" />
      <path d="M30 116 Q30 88 64 88 Q98 88 98 116" />
    </>
  ),
  drop: (
    <>
      <path d="M64 14 Q30 60 30 80 A34 34 0 0 0 98 80 Q98 60 64 14 Z" />
      <path d="M48 82 Q50 96 64 98" />
    </>
  ),
  jar: (
    <>
      <rect x="26" y="50" width="76" height="58" rx="12" />
      <rect x="22" y="30" width="84" height="20" rx="6" />
      <path d="M44 78 H84" />
    </>
  ),
};

export function SkillIcon({ name, className }: { name: Skill["icon"]; className?: string }) {
  return (
    <svg viewBox="0 0 128 128" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {paths[name]}
    </svg>
  );
}
