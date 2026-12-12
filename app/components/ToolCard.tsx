"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const SI = "https://cdn.simpleicons.org";

type Tool = {
  name: string;
  color: string;
  slug?: string;       // Simple Icons CDN slug
  localGray?: string;  // path ke file di /public untuk versi gray (pakai CSS filter)
  localColor?: string; // path ke file di /public untuk versi berwarna
  wordmark?: string;   // clean text wordmark when logo is not in simple-icons
  scale?: number;      // optional scale for legibility (e.g. VMware, Hikvision)
};

export const toolsData: Tool[] = [
  // Infrastructure
  { name: "VMware",         slug: "vmware",   color: "607078", scale: 1.25 },
  { name: "Windows Server", color: "0078D4",  localGray: "/logos/windows-server.svg", localColor: "/logos/windows-server.svg" },
  { name: "SQL Server",     color: "CC2927",  localGray: "/logos/sql-server.svg",     localColor: "/logos/sql-server.svg" },
  { name: "MikroTik",       slug: "mikrotik", color: "CC0000" },
  { name: "Zabbix",         color: "D40000",  localGray: "/logos/zabbix.svg",         localColor: "/logos/zabbix.svg" },
  { name: "PRTG",           color: "003B73",  localGray: "/logos/prtg.svg",           localColor: "/logos/prtg.svg" },
  { name: "Dahua",          color: "E31E24",  localGray: "/Dahua_Technology_logo.svg",  localColor: "/Dahua_Technology_logo.svg" },
  { name: "Hikvision",      color: "E31E24",  localGray: "/Hikvision_logo.svg",          localColor: "/Hikvision_logo.svg", scale: 1.25 },
  // Development
  { name: "Python",            slug: "python",     color: "3776AB" },
  { name: "Flask",             slug: "flask",      color: "000000" },
  { name: "PHP (CodeIgniter)", slug: "php",        color: "777BB4" },
  { name: "MySQL",             slug: "mysql",      color: "4479A1" },
  { name: "Next.js",           slug: "nextdotjs",  color: "000000" },
  { name: "TypeScript",        slug: "typescript", color: "3178C6" },
  { name: "Supabase",          slug: "supabase",   color: "3FCF8E" },
  { name: "Vercel",            color: "000000",    localGray: "/vercel.svg", localColor: "/vercel.svg" },
  // AI-assisted development
  { name: "AI-assisted development (OpenAI Codex)", color: "000000", localGray: "/codex-color.svg",       localColor: "/codex-color.svg" },
  { name: "AI-assisted development (Antigravity)",  color: "4285F4", localGray: "/antigravity-color.svg", localColor: "/antigravity-color.svg" },
];

function ToolCard({ tool, index }: { tool: Tool; index: number }) {
  const isLocal = !!tool.localColor;
  const isCdn   = !!tool.slug;
  const isWord  = !!tool.wordmark;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col items-center gap-3 rounded-2xl border border-zinc-950/6 bg-white px-4 py-6 shadow-[0_4px_20px_oklch(18%_0.025_145_/_0.06)] transition-all duration-300 hover:shadow-[0_12px_40px_oklch(18%_0.025_145_/_0.12)] active:shadow-[0_12px_40px_oklch(18%_0.025_145_/_0.12)] cursor-default select-none"
    >
      <div
        className="relative flex size-10 items-center justify-center"
        style={tool.scale ? { transform: `scale(${tool.scale})` } : undefined}
      >
        {isLocal ? (
          <Image
            src={tool.localColor!}
            alt={tool.name}
            width={40}
            height={40}
            className="size-10 object-contain transition-all duration-300"
            style={{ filter: "grayscale(1) opacity(0.5) brightness(0.8)" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLImageElement).style.filter = "none"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLImageElement).style.filter = "grayscale(1) opacity(0.5) brightness(0.8)"; }}
            onTouchStart={(e) => { (e.currentTarget as HTMLImageElement).style.filter = "none"; }}
            onTouchEnd={(e) => { (e.currentTarget as HTMLImageElement).style.filter = "grayscale(1) opacity(0.5) brightness(0.8)"; }}
            unoptimized
          />
        ) : isCdn ? (
          <Image
            src={`${SI}/${tool.slug}/${tool.color}`}
            alt={tool.name}
            width={40}
            height={40}
            className="size-10 object-contain transition-all duration-300"
            style={{ filter: "grayscale(1) opacity(0.5) brightness(0.8)" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLImageElement).style.filter = "none"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLImageElement).style.filter = "grayscale(1) opacity(0.5) brightness(0.8)"; }}
            onTouchStart={(e) => { (e.currentTarget as HTMLImageElement).style.filter = "none"; }}
            onTouchEnd={(e) => { (e.currentTarget as HTMLImageElement).style.filter = "grayscale(1) opacity(0.5) brightness(0.8)"; }}
            unoptimized
          />
        ) : isWord ? (
          <span
            className="flex size-10 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 font-mono text-xs font-black tracking-tight text-zinc-400 transition-colors duration-300 group-hover:border-transparent"
            style={{ ["--hover-color" as string]: tool.color }}
          >
            <span className="transition-colors duration-300 group-hover:text-zinc-900">
              {tool.wordmark}
            </span>
          </span>
        ) : null}
      </div>

      <p className="text-center text-[11px] font-bold leading-tight text-zinc-500 transition-colors duration-300 group-hover:text-zinc-900 group-active:text-zinc-900 w-full break-words">
        {tool.name}
      </p>
    </motion.div>
  );
}

export default function ToolsGrid() {
  return (
    <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
      {toolsData.map((tool, i) => (
        <ToolCard key={tool.name} tool={tool} index={i} />
      ))}
    </div>
  );
}
