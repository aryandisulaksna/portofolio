"use client";

import { useLanguage } from "../context/LanguageContext";

function FlagID() {
  return (
    <svg viewBox="0 0 20 14" className="h-3 w-4 rounded-[2px] shrink-0" aria-hidden="true">
      <rect width="20" height="7" fill="#dc2626" />
      <rect y="7" width="20" height="7" fill="#ffffff" />
    </svg>
  );
}

function FlagEN() {
  return (
    <svg viewBox="0 0 20 14" className="h-3 w-4 rounded-[2px] shrink-0" aria-hidden="true">
      <rect width="20" height="14" fill="#1e3a8a" />
      <path d="M0 0 L20 14 M20 0 L0 14" stroke="#ffffff" strokeWidth="2.4" />
      <path d="M0 0 L20 14 M20 0 L0 14" stroke="#dc2626" strokeWidth="1.2" />
      <path d="M10 0 V14 M0 7 H20" stroke="#ffffff" strokeWidth="3.6" />
      <path d="M10 0 V14 M0 7 H20" stroke="#dc2626" strokeWidth="2" />
    </svg>
  );
}

export default function LanguageToggle() {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center gap-0.5 rounded-full border border-white/50 bg-white/40 p-0.5 text-[11px] font-black backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.7)]"
    >
      <button
        type="button"
        onClick={() => setLocale("id")}
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 transition-all ${
          locale === "id"
            ? "bg-forest text-sun shadow-xs"
            : "text-zinc-600 hover:text-zinc-950"
        }`}
      >
        <FlagID />
        <span>ID</span>
      </button>
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 transition-all ${
          locale === "en"
            ? "bg-forest text-sun shadow-xs"
            : "text-zinc-600 hover:text-zinc-950"
        }`}
      >
        <FlagEN />
        <span>EN</span>
      </button>
    </div>
  );
}
