"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";

export default function CardCarousel({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = useCallback(() => setCurrent((c) => (c + 1) % images.length), [images.length]);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + images.length) % images.length), [images.length]);

  // Auto-advance every 3.5s
  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(next, 3500);
  }, [next]);

  useEffect(() => {
    if (images.length <= 1) return;
    startTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [images.length, startTimer]);

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    prev();
    startTimer();
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    next();
    startTimer();
  };

  const handleDot = (e: React.MouseEvent, i: number) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrent(i);
    startTimer();
  };

  return (
    <div className="group/carousel relative overflow-hidden">
      {/* Images */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
        {images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={`${title} — ${i + 1}`}
            fill
            className={`object-cover transition-opacity duration-500 ${
              i === current ? "opacity-100" : "opacity-0"
            }`}
            sizes="(max-width: 640px) 100vw, 25vw"
            unoptimized={src.startsWith("/")}
          />
        ))}

        {/* Gradient overlay bottom */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-zinc-950/20 to-transparent" />
      </div>

      {/* Arrows — only show if multiple images */}
      {images.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-2 top-1/2 z-10 -translate-y-1/2 grid size-7 place-items-center rounded-full bg-white/70 opacity-0 shadow backdrop-blur-sm transition-all duration-200 group-hover/carousel:opacity-100 hover:bg-white"
            aria-label="Sebelumnya"
          >
            <CaretLeft size={13} weight="bold" className="text-zinc-800" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 grid size-7 place-items-center rounded-full bg-white/70 opacity-0 shadow backdrop-blur-sm transition-all duration-200 group-hover/carousel:opacity-100 hover:bg-white"
            aria-label="Berikutnya"
          >
            <CaretRight size={13} weight="bold" className="text-zinc-800" />
          </button>

          {/* Dot indicators */}
          <div className="absolute bottom-1 left-1/2 z-10 flex -translate-x-1/2 gap-0.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={(e) => handleDot(e, i)}
                aria-label={`Slide ${i + 1}`}
                className="flex min-h-6 min-w-6 items-center justify-center p-1"
              >
                <span
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === current ? "w-4 bg-white" : "w-1.5 bg-white/50"
                  }`}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
