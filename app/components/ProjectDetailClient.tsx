"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Tag } from "@phosphor-icons/react";
import type { Project } from "../data/projects";
import { getLocalizedProject } from "../data/projectsEn";
import { useLanguage } from "../context/LanguageContext";
import { getT } from "../data/translations";
import ProjectCarousel from "./ProjectCarousel";
import LanguageToggle from "./LanguageToggle";

export default function ProjectDetailClient({
  project,
  prev,
  next,
}: {
  project: Project;
  prev: Project | null;
  next: Project | null;
}) {
  const { locale } = useLanguage();
  const t = getT(locale);
  const item = getLocalizedProject(project, locale);

  const statusLabel =
    item.status === "production"
      ? locale === "en"
        ? "Production"
        : "Produksi"
      : locale === "en"
        ? "Prototype"
        : "Prototipe";

  return (
    <main className="mx-auto w-[min(calc(100%-1.5rem),860px)] pb-28 pt-20 md:pt-24">
      {/* Top Bar: Back + Language Toggle */}
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/#portofolio"
          className="inline-flex items-center gap-2 rounded-full border border-zinc-950/8 bg-white px-4 py-2 text-sm font-bold text-zinc-600 transition-all hover:border-forest/30 hover:text-forest"
        >
          <ArrowLeft size={16} weight="bold" /> {t.detail.backToPortfolio}
        </Link>
        <LanguageToggle />
      </div>

      {/* Header */}
      <div className="mt-8">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={
              item.status === "production"
                ? "rounded-full bg-forest px-3 py-1 text-xs font-black text-sun"
                : "rounded-full border border-zinc-400/50 px-3 py-1 text-xs font-bold text-zinc-500"
            }
          >
            {statusLabel}
          </span>
          <span className="rounded-full bg-sun-light px-3 py-1 text-xs font-black text-forest">
            {item.type}
          </span>
          <span className="text-sm text-zinc-400">{item.year}</span>
        </div>
        <h1 className="mt-4 text-3xl font-black leading-tight text-zinc-950 md:text-5xl">
          {item.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-600 md:text-lg">
          {item.description}
        </p>
      </div>

      {/* Tags & Metric */}
      {(item.tags.length > 0 || item.metric) && (
        <div className="mt-6 flex flex-wrap gap-2">
          {item.metric && (
            <span className="inline-flex items-center rounded-full bg-forest/10 px-3 py-1.5 text-xs font-black text-forest">
              {item.metric}
            </span>
          )}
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
      )}

      {/* Structured Case Details */}
      <div className="mt-8 grid gap-4 rounded-2xl border border-zinc-950/8 bg-white p-6 shadow-sm sm:grid-cols-2">
        {item.problem && (
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-forest">
              {locale === "en" ? "Problem" : "Masalah"}
            </p>
            <p className="mt-1 text-sm leading-6 text-zinc-700">{item.problem}</p>
          </div>
        )}
        <div>
          <p className="text-xs font-black uppercase tracking-wider text-forest">
            {locale === "en" ? "Solution" : "Solusi"}
          </p>
          <p className="mt-1 text-sm leading-6 text-zinc-700">{item.solution}</p>
        </div>
        <div className="sm:col-span-2">
          <p className="text-xs font-black uppercase tracking-wider text-forest">
            {locale === "en" ? "My role" : "Peran saya"}
          </p>
          <p className="mt-1 text-sm leading-6 text-zinc-700">{item.myRole}</p>
        </div>
        {item.result && (
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-forest">
              {locale === "en" ? "Result" : "Hasil"}
            </p>
            <p className="mt-1 text-sm leading-6 text-zinc-700">{item.result}</p>
          </div>
        )}
        {(item.tags.length > 0 || item.hosting) && (
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-forest">
              {locale === "en" ? "Stack and hosting" : "Stack dan hosting"}
            </p>
            <p className="mt-1 text-sm leading-6 text-zinc-700">
              {[item.tags.length > 0 ? item.tags.join(", ") : null, item.hosting]
                .filter(Boolean)
                .join(" · ")}
            </p>
          </div>
        )}
      </div>

      {/* Thumbnail */}
      <div className="mt-10">
        <div className="overflow-hidden rounded-2xl border border-zinc-950/6 bg-zinc-50 shadow-[0_16px_60px_oklch(18%_0.025_145_/_0.14)]">
          <Image
            src={item.thumbnail}
            alt={item.title}
            width={1200}
            height={675}
            className="w-full object-contain"
            priority
          />
        </div>
        <p className="mt-2 text-center text-xs text-zinc-400">
          {locale === "en"
            ? "Illustrative mockup. No real data shown."
            : "Mockup ilustrasi. Tidak menampilkan data asli."}
        </p>
      </div>

      {/* Key Features */}
      <div className="mt-12">
        <h2 className="text-xl font-black text-zinc-950">
          {locale === "en" ? "Key features" : "Fitur Utama"}
        </h2>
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

      {/* Gallery */}
      {item.images.length > 0 && (
        <div className="mt-12">
          <h2 className="mb-5 text-xl font-black text-zinc-950">{t.detail.gallery}</h2>
          <ProjectCarousel images={item.images} title={item.title} />
          <p className="mt-2 text-center text-xs text-zinc-400">
            {locale === "en"
              ? "Illustrative mockup. No real data shown."
              : "Mockup ilustrasi. Tidak menampilkan data asli."}
          </p>
        </div>
      )}

      {/* Live URL */}
      {item.liveUrl && (
        <div className="mt-10">
          <a
            href={item.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-forest px-6 py-3 font-black text-zinc-50 transition-all hover:bg-zinc-900"
          >
            {t.detail.liveDemo} <ArrowUpRight size={18} weight="bold" />
          </a>
        </div>
      )}

      {/* Prev / Next */}
      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-zinc-950/8 pt-10 sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/projects/${prev.slug}`}
            className="group flex flex-col gap-1 rounded-2xl border border-zinc-950/6 bg-white p-5 transition-all hover:border-forest/20 hover:shadow-[0_8px_30px_oklch(18%_0.025_145_/_0.1)]"
          >
            <span className="text-xs font-bold text-zinc-400">← {locale === "en" ? "Previous" : "Sebelumnya"}</span>
            <span className="font-black text-zinc-950 transition-colors group-hover:text-forest">{prev.title}</span>
          </Link>
        ) : <div />}
        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="group flex flex-col gap-1 rounded-2xl border border-zinc-950/6 bg-white p-5 text-right transition-all hover:border-forest/20 hover:shadow-[0_8px_30px_oklch(18%_0.025_145_/_0.1)]"
          >
            <span className="text-xs font-bold text-zinc-400">{locale === "en" ? "Next" : "Berikutnya"} →</span>
            <span className="font-black text-zinc-950 transition-colors group-hover:text-forest">{next.title}</span>
          </Link>
        ) : <div />}
      </div>
    </main>
  );
}
