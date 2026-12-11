import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Tag } from "@phosphor-icons/react/dist/ssr";
import { creativeWorks } from "../../data/creative";
import ProjectCarousel from "../../components/ProjectCarousel";
import type { Metadata } from "next";

export function generateStaticParams() {
  return creativeWorks.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = creativeWorks.find((w) => w.slug === slug);
  if (!work) return {};
  return {
    title: `${work.title} — Aryandi Sulaksana`,
    description: work.summary,
  };
}

export default async function CreativePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = creativeWorks.find((w) => w.slug === slug);
  if (!work) notFound();

  const idx = creativeWorks.indexOf(work);
  const prev = creativeWorks[idx - 1] ?? null;
  const next = creativeWorks[idx + 1] ?? null;

  const categoryColor: Record<string, string> = {
    Event: "bg-blue-50 text-blue-700",
    Design: "bg-purple-50 text-purple-700",
    Photography: "bg-amber-50 text-amber-700",
    Video: "bg-red-50 text-red-700",
    Branding: "bg-pink-50 text-pink-700",
  };

  return (
    <main className="mx-auto w-[min(calc(100%-1.5rem),860px)] pb-28 pt-20 md:pt-24">
      <Link
        href="/#creative"
        className="inline-flex items-center gap-2 rounded-full border border-zinc-950/8 bg-white px-4 py-2 text-sm font-bold text-zinc-600 transition-all hover:border-forest/30 hover:text-forest"
      >
        <ArrowLeft size={16} weight="bold" /> Kembali ke Creative Work
      </Link>

      <div className="mt-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-black ${categoryColor[work.category] ?? "bg-zinc-100 text-zinc-700"}`}>
            {work.category}
          </span>
          <span className="text-sm text-zinc-400">{work.year}</span>
        </div>
        <h1 className="mt-4 text-3xl font-black leading-tight text-zinc-950 md:text-5xl">
          {work.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-600 text-justify md:text-lg">
          {work.description}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {work.tags.map((tag) => (
          <span key={tag} className="inline-flex items-center gap-1.5 rounded-full border border-zinc-950/8 px-3 py-1.5 text-xs font-bold text-zinc-600">
            <Tag size={11} weight="bold" />
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border border-zinc-950/6 bg-zinc-50 shadow-[0_16px_60px_oklch(18%_0.025_145_/_0.14)]">
        <Image
          src={work.thumbnail}
          alt={work.title}
          width={1200}
          height={675}
          className="w-full object-cover"
          priority
        />
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-black text-zinc-950">Highlights</h2>
        <ul className="mt-5 grid gap-3">
          {work.highlights.map((h) => (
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

      {work.images.length > 1 && (
        <div className="mt-12">
          <h2 className="mb-5 text-xl font-black text-zinc-950">Gallery</h2>
          <ProjectCarousel images={work.images} title={work.title} />
        </div>
      )}

      <p className="mt-10 rounded-xl bg-zinc-50 px-4 py-3 text-xs text-zinc-500 border border-zinc-950/6">
        * Beberapa karya ditampilkan tanpa identitas perusahaan untuk menjaga kerahasiaan klien.
      </p>

      <div className="mt-12 grid gap-4 border-t border-zinc-950/8 pt-10 grid-cols-1 sm:grid-cols-2">
        {prev ? (
          <Link href={`/creative/${prev.slug}`} className="group flex flex-col gap-1 rounded-2xl border border-zinc-950/6 bg-white p-5 transition-all hover:border-forest/20 hover:shadow-[0_8px_30px_oklch(18%_0.025_145_/_0.1)]">
            <span className="text-xs font-bold text-zinc-400">← Sebelumnya</span>
            <span className="font-black text-zinc-950 transition-colors group-hover:text-forest">{prev.title}</span>
          </Link>
        ) : <div />}
        {next ? (
          <Link href={`/creative/${next.slug}`} className="group flex flex-col gap-1 rounded-2xl border border-zinc-950/6 bg-white p-5 text-right transition-all hover:border-forest/20 hover:shadow-[0_8px_30px_oklch(18%_0.025_145_/_0.1)]">
            <span className="text-xs font-bold text-zinc-400">Berikutnya →</span>
            <span className="font-black text-zinc-950 transition-colors group-hover:text-forest">{next.title}</span>
          </Link>
        ) : <div />}
      </div>
    </main>
  );
}
