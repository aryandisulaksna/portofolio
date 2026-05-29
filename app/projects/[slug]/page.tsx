import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Tag } from "@phosphor-icons/react/dist/ssr";
import { projects } from "../../data/projects";
import ProjectCarousel from "../../components/ProjectCarousel";
import type { Metadata } from "next";

// ─── Static params ────────────────────────────────────────────────────────────
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — Aryandi Sulaksana`,
    description: project.summary,
  };
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  // Adjacent projects for prev/next nav
  const idx = projects.indexOf(project);
  const prev = projects[idx - 1] ?? null;
  const next = projects[idx + 1] ?? null;

  return (
    <main className="mx-auto w-[min(calc(100%-1.5rem),860px)] pb-28 pt-20 md:pt-24">
      {/* Back */}
      <Link
        href="/#portofolio"
        className="inline-flex items-center gap-2 rounded-full border border-zinc-950/8 bg-white px-4 py-2 text-sm font-bold text-zinc-600 transition-all hover:border-forest/30 hover:text-forest"
      >
        <ArrowLeft size={16} weight="bold" /> Kembali ke Portofolio
      </Link>

      {/* Header */}
      <div className="mt-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-sun-light px-3 py-1 text-xs font-black text-forest">
            {project.type}
          </span>
          <span className="text-sm text-zinc-400">{project.year}</span>
        </div>
        <h1 className="mt-4 text-3xl font-black leading-tight text-zinc-950 md:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-600 text-justify md:text-lg">
          {project.description}
        </p>
      </div>

      {/* Tags */}
      <div className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-950/8 px-3 py-1.5 text-xs font-bold text-zinc-600"
          >
            <Tag size={11} weight="bold" />
            {tag}
          </span>
        ))}
      </div>

      {/* Thumbnail */}
      <div className="mt-10 overflow-hidden rounded-2xl border border-zinc-950/6 bg-zinc-50 shadow-[0_16px_60px_oklch(18%_0.025_145_/_0.14)]">
        <Image
          src={project.thumbnail}
          alt={project.title}
          width={1200}
          height={675}
          className="w-full object-contain"
          priority
        />
      </div>

      {/* Highlights */}
      <div className="mt-12">
        <h2 className="text-xl font-black text-zinc-950">Highlights</h2>
        <ul className="mt-5 grid gap-3">
          {project.highlights.map((h) => (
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
      {/* Gallery — carousel */}
      {project.images.length > 0 && (
        <div className="mt-12">
          <h2 className="mb-5 text-xl font-black text-zinc-950">Gallery</h2>
          <ProjectCarousel images={project.images} title={project.title} />
        </div>
      )}

      {/* Live URL */}
      {project.liveUrl && (
        <div className="mt-10">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-forest px-6 py-3 font-black text-zinc-50 transition-all hover:bg-zinc-900"
          >
            Lihat Live <ArrowUpRight size={18} weight="bold" />
          </a>
        </div>
      )}

      {/* Prev / Next */}
      <div className="mt-16 grid gap-4 border-t border-zinc-950/8 pt-10 grid-cols-1 sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/projects/${prev.slug}`}
            className="group flex flex-col gap-1 rounded-2xl border border-zinc-950/6 bg-white p-5 transition-all hover:border-forest/20 hover:shadow-[0_8px_30px_oklch(18%_0.025_145_/_0.1)]"
          >
            <span className="text-xs font-bold text-zinc-400">← Sebelumnya</span>
            <span className="font-black text-zinc-950 transition-colors group-hover:text-forest">{prev.title}</span>
          </Link>
        ) : <div />}
        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="group flex flex-col gap-1 rounded-2xl border border-zinc-950/6 bg-white p-5 text-right transition-all hover:border-forest/20 hover:shadow-[0_8px_30px_oklch(18%_0.025_145_/_0.1)]"
          >
            <span className="text-xs font-bold text-zinc-400">Berikutnya →</span>
            <span className="font-black text-zinc-950 transition-colors group-hover:text-forest">{next.title}</span>
          </Link>
        ) : <div />}
      </div>
    </main>
  );
}
