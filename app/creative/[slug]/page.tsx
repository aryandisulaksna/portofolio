import { notFound } from "next/navigation";
import { creativeWorks } from "../../data/creative";
import CreativeDetailClient from "../../components/CreativeDetailClient";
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

  return <CreativeDetailClient work={work} prev={prev} next={next} />;
}
