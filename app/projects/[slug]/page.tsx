import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import { projects } from "../../data/projects";
import ProjectDetailClient from "../../components/ProjectDetailClient";
import type { Metadata } from "next";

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

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const idx = projects.indexOf(project);
  const prev = projects[idx - 1] ?? null;
  const next = projects[idx + 1] ?? null;

  const mp4Path = path.join(process.cwd(), "public", "demos", `${slug}.mp4`);
  const jpgPath = path.join(process.cwd(), "public", "demos", `${slug}.jpg`);
  const demoVideoUrl = fs.existsSync(mp4Path) ? `/demos/${slug}.mp4` : undefined;
  const demoPosterUrl = fs.existsSync(jpgPath) ? `/demos/${slug}.jpg` : undefined;

  return (
    <ProjectDetailClient
      project={project}
      prev={prev}
      next={next}
      demoVideoUrl={demoVideoUrl}
      demoPosterUrl={demoPosterUrl}
    />
  );
}
