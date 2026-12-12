"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Tag } from "@phosphor-icons/react";
import type { CreativeWork } from "../data/creative";
import { getLocalizedCreativeWork } from "../data/creativeEn";
import { useLanguage } from "../context/LanguageContext";
import { getT } from "../data/translations";
import ProjectCarousel from "./ProjectCarousel";
import LanguageToggle from "./LanguageToggle";

export default function CreativeDetailClient({
  work,
  prev,
  next,
}: {
  work: CreativeWork;
  prev: CreativeWork | null;
  next: CreativeWork | null;
}) {
  const { locale } = useLanguage();
  const t = getT(locale);
  const item = getLocalizedCreativeWork(work, locale);
  const prevItem = prev ? getLocalizedCreativeWork(prev, locale) : null;
  const nextItem = next ? getLocalizedCreativeWork(next, locale) : null;

  const categoryColor: Record<string, string> = {
    Event: "bg-blue-50 text-blue-700",
    Design: "bg-purple-50 text-purple-700",
    Photography: "bg-amber-50 text-amber-700",
    Video: "bg-red-50 text-red-700",
    Branding: "bg-pink-50 text-pink-700",
  };

  return (
    <main className="mx-auto w-[min(calc(100%-1.5rem),860px)] pb-28 pt-20 md:pt-24">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/#creative"
          className="inline-flex items-center gap-2 rounded-full border border-zinc-950/8 bg-white px-4 py-2 text-sm font-bold text-zinc-600 transition-all hover:border-forest/30 hover:text-forest"
        >
          <ArrowLeft size={16} weight="bold" /> {t.detail.backToCreative}
        </Link>
        <LanguageToggle />
      </div>

      <div className="mt-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-black ${categoryColor[item.category] ?? "bg-zinc-100 text-zinc-700"}`}>
            {item.category}
          </span>
          <span className="text-sm text-zinc-400">{item.year}</span>
        </div>
        <h1 className="mt-4 text-3xl font-black leading-tight text-zinc-950 md:text-5xl">
          {item.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-600 text-justify md:text-lg">
          {item.description}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-950/8 px-3 py-1.5 text-xs font-bold text-zinc-600"
          >
            <Tag size={11} weight="bold" />
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border border-zinc-950/6 bg-zinc-50 shadow-[0_16px_60px_oklch(18%_0.025_145_/_0.14)]">
        <Image
          src={item.thumbnail}
          alt={item.title}
          width={1200}
          height={675}
          className="w-full object-contain"
          priority
        />
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-black text-zinc-950">{t.detail.highlights}</h2>
        <ul className="mt-5 grid gap-3">
          {item.highlights.map((h) => (
            <li key={h} className="flex items-start gap-3">
              <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-sun text-forest">
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="text-sm leading-7 text-zinc-700">{h}</span>
            </li>
          ))}
        </ul>
      </div>

      {item.images.length > 0 && (
        <div className="mt-12">
          <h2 className="mb-5 text-xl font-black text-zinc-950">{t.detail.gallery}</h2>
          <ProjectCarousel images={item.images} title={item.title} />
        </div>
      )}

      <div className="mt-16 grid gap-4 border-t border-zinc-950/8 pt-10 grid-cols-1 sm:grid-cols-2">
        {prevItem ? (
          <Link
            href={`/creative/${prevItem.slug}`}
            className="group flex flex-col gap-1 rounded-2xl border border-zinc-950/6 bg-white p-5 transition-all hover:border-forest/20 hover:shadow-[0_8px_30px_oklch(18%_0.025_145_/_0.1)]"
          >
            <span className="text-xs font-bold text-zinc-400">← {locale === "en" ? "Previous" : "Sebelumnya"}</span>
            <span className="font-black text-zinc-950 transition-colors group-hover:text-forest">{prevItem.title}</span>
          </Link>
        ) : <div />}
        {nextItem ? (
          <Link
            href={`/creative/${nextItem.slug}`}
            className="group flex flex-col gap-1 rounded-2xl border border-zinc-950/6 bg-white p-5 text-right transition-all hover:border-forest/20 hover:shadow-[0_8px_30px_oklch(18%_0.025_145_/_0.1)]"
          >
            <span className="text-xs font-bold text-zinc-400">{locale === "en" ? "Next" : "Berikutnya"} →</span>
            <span className="font-black text-zinc-950 transition-colors group-hover:text-forest">{nextItem.title}</span>
          </Link>
        ) : <div />}
      </div>
    </main>
  );
}
