"use client";

import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react";
import { useLanguage } from "./context/LanguageContext";

export default function NotFound() {
  const { locale } = useLanguage();

  return (
    <main className="mx-auto flex min-h-[75vh] w-[min(calc(100%-2rem),640px)] flex-col items-center justify-center py-24 text-center">
      <meta name="robots" content="noindex" />
      <span className="rounded-full bg-sun-light px-4 py-1.5 font-mono text-xs font-black uppercase tracking-widest text-forest">
        404
      </span>
      <h1 className="mt-5 text-3xl font-black text-zinc-950 sm:text-4xl">
        {locale === "en" ? "Page not found" : "Halaman tidak ditemukan"}
      </h1>
      <p className="mt-3 text-sm leading-7 text-zinc-600">
        {locale === "en"
          ? "The page you are looking for does not exist or has been moved."
          : "Halaman yang Anda cari tidak tersedia atau sudah dipindahkan."}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-black text-zinc-50 hover:bg-zinc-900 transition-colors"
        >
          <ArrowLeft size={16} weight="bold" />
          {locale === "en" ? "Back to Home" : "Kembali ke Beranda"}
        </Link>
        <Link
          href="/#portofolio"
          className="rounded-xl border border-zinc-950/12 bg-white px-5 py-3 text-sm font-bold text-zinc-800 hover:border-forest/30 transition-colors"
        >
          {locale === "en" ? "View Projects" : "Lihat Portofolio"}
        </Link>
        <Link
          href="/#kontak"
          className="rounded-xl border border-zinc-950/12 bg-white px-5 py-3 text-sm font-bold text-zinc-800 hover:border-forest/30 transition-colors"
        >
          {locale === "en" ? "Contact" : "Kontak"}
        </Link>
      </div>
    </main>
  );
}
