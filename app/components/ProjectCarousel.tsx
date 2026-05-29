"use client";

import { useState } from "react";
import Image from "next/image";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";

export default function ProjectCarousel({ images, title }: { images: string[]; title: string }) {
  const [current, setCurrent] = useState(0);

  if (images.length === 0) return null;
  if (images.length === 1) return (
    <div className="overflow-hidden rounded-2xl border border-zinc-950/6 bg-zinc-50">
      <Image src={images[0]} alt={title} width={1200} height={800} className="w-full object-contain" />
    </div>
  );

  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);
  const next = () => setCurrent((c) => (c + 1) % images.length);

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div className="relative overflow-hidden rounded-2xl border border-zinc-950/6 bg-zinc-50">
        <Image
          key={current}
          src={images[current]}
          alt={`${title} — ${current + 1}`}
          width={1200}
          height={800}
          className="w-full object-contain"
        />

        {/* Prev / Next buttons */}
        <button
          onClick={prev}
          className="absolute left-3 top-1/2 -translate-y-1/2 grid size-9 place-items-center rounded-full bg-white/90 shadow-md backdrop-blur-sm transition hover:bg-white"
          aria-label="Sebelumnya"
        >
          <CaretLeft size={16} weight="bold" />
        </button>
        <button
          onClick={next}
          className="absolute right-3 top-1/2 -translate-y-1/2 grid size-9 place-items-center rounded-full bg-white/90 shadow-md backdrop-blur-sm transition hover:bg-white"
          aria-label="Berikutnya"
        >
          <CaretRight size={16} weight="bold" />
        </button>

        {/* Counter badge */}
        <span className="absolute bottom-3 right-3 rounded-full bg-zinc-950/60 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
          {current + 1} / {images.length}
        </span>
      </div>

      {/* Thumbnail strip */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`shrink-0 overflow-hidden rounded-lg border-2 transition ${
              i === current ? "border-forest" : "border-transparent opacity-50 hover:opacity-80"
            }`}
          >
            <Image
              src={img}
              alt={`Thumbnail ${i + 1}`}
              width={120}
              height={80}
              className="h-14 w-20 object-cover"
              unoptimized
            />
          </button>
        ))}
      </div>
    </div>
  );
}
