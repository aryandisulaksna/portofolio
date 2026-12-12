"use client";

import Image from "next/image";
import { Cloud, HardDrives } from "@phosphor-icons/react";

type IconSpec = {
  src: string;
};

const ICON_MAP: Record<string, IconSpec> = {
  "Next.js": { src: "https://cdn.simpleicons.org/nextdotjs/000000" },
  React: { src: "https://cdn.simpleicons.org/react/61DAFB" },
  "Tailwind CSS": { src: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
  TypeScript: { src: "https://cdn.simpleicons.org/typescript/3178C6" },
  Python: { src: "https://cdn.simpleicons.org/python/3776AB" },
  Flask: { src: "https://cdn.simpleicons.org/flask/000000" },
  Supabase: { src: "https://cdn.simpleicons.org/supabase/3FCF8E" },
  Vercel: { src: "/vercel.svg" },
  "SQL Server": { src: "/logos/sql-server.svg" },
};

export default function TechStackRow({
  tags,
  hosting,
  reserveHeight = false,
}: {
  tags: string[];
  hosting?: string;
  reserveHeight?: boolean;
}) {
  const visibleTags = tags.slice(0, 4);
  const isCloud = hosting?.toLowerCase().includes("cloud");
  const isOnPrem = hosting?.toLowerCase().includes("on-premise");

  return (
    <div
      className={`flex flex-wrap items-center gap-1.5 ${
        reserveHeight ? "min-h-[54px] content-start" : ""
      }`}
    >
      {visibleTags.map((tag) => {
        const icon = ICON_MAP[tag];
        return (
          <span
            key={tag}
            title={tag}
            aria-label={tag}
            tabIndex={0}
            className="group/chip inline-flex h-6 items-center gap-1 rounded-full border border-zinc-950/10 bg-zinc-50 px-2 text-[10px] font-bold text-zinc-700 transition-colors hover:border-forest/30 hover:bg-white focus:outline-none focus:ring-2 focus:ring-forest/30"
          >
            {icon && (
              <Image
                src={icon.src}
                alt=""
                width={12}
                height={12}
                unoptimized
                className="size-3 shrink-0 object-contain grayscale opacity-60 transition-all duration-200 group-hover/chip:grayscale-0 group-hover/chip:opacity-100 group-focus/chip:grayscale-0 group-focus/chip:opacity-100"
              />
            )}
            <span>{tag}</span>
          </span>
        );
      })}

      {(isCloud || isOnPrem) && (
        <span
          title={isCloud ? "Cloud" : "On-premise"}
          aria-label={isCloud ? "Cloud" : "On-premise"}
          className="inline-flex h-6 items-center gap-1 rounded-full bg-forest/10 px-2 text-[10px] font-black text-forest"
        >
          {isCloud ? (
            <Cloud size={12} weight="bold" aria-hidden="true" />
          ) : (
            <HardDrives size={12} weight="bold" aria-hidden="true" />
          )}
          <span>{isCloud ? "Cloud" : "On-premise"}</span>
        </span>
      )}
    </div>
  );
}
