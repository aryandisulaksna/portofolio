"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import {
  ArrowRight, ArrowUpRight, Asterisk, Camera, CheckCircle,
  Code, DesktopTower, EnvelopeSimple, GraduationCap,
  HardDrives, Network, Sparkle, Wrench, LinkedinLogo,
} from "@phosphor-icons/react/dist/ssr";
import { AnimatedCounter, CursorGlow, MotionA, MotionDiv, MotionSpan, Reveal, TiltCard } from "./components/Motion";
import ToolsGrid from "./components/ToolCard";
import CardCarousel from "./components/CardCarousel";
import WhatsAppButton from "./components/WhatsAppButton";
import ContactForm from "./components/ContactForm";
import LanguageToggle from "./components/LanguageToggle";
import { useLanguage } from "./context/LanguageContext";
import { getT } from "./data/translations";
import { projects } from "./data/projects";
import { creativeWorks } from "./data/creative";

// ─── Data ─────────────────────────────────────────────────────────────────────

const navItems = ["Profil", "Keahlian", "Portofolio", "Creative", "Pengalaman", "Kontak"];

const marqueeItems = [
  "IT Engineer", "Network Infrastructure", "Web Development", "SaaS",
  "Next.js", "Python", "CCTV", "IP-PABX", "VMware",
  "Videography", "Livestreaming", "MikroTik", "Asset Management",
];

const services = [
  { icon: Network,      title: "Network Infrastructure",         body: "Membangun, mengelola, dan memantau infrastruktur jaringan perusahaan — router, switch, wireless, hingga troubleshooting koneksi end-to-end.", accent: "bg-sun" },
  { icon: Code,         title: "Web, SaaS & Aplikasi Internal",  body: "Membangun landing page, SaaS, dan aplikasi internal dengan Next.js, Node.js, Python, PHP, dan MySQL. Dari ide sampai deploy.", accent: "bg-forest" },
  { icon: DesktopTower, title: "IT Support & Helpdesk",          body: "Technical support end user, troubleshooting software & hardware, instalasi OS dan aplikasi, serta training penggunaan sistem.", accent: "bg-sun" },
  { icon: HardDrives,   title: "Server, NAS & VMware",           body: "Maintenance server, pengelolaan NAS, backup data, administrasi Windows Server, SQL Server, dan virtualisasi VMware vSphere.", accent: "bg-forest" },
  { icon: Camera,       title: "Foto, Video & Livestreaming",    body: "Fotografi & videografi profesional, editing dengan DaVinci Resolve, CapCut, Photoshop, Canva. OBS untuk livestreaming & video jockey.", accent: "bg-sun" },
  { icon: Wrench,       title: "CCTV, IP-PABX & Asset Mgmt",    body: "Instalasi CCTV, konfigurasi IP-PABX, pengelolaan inventaris perangkat IT, dan dokumentasi aset untuk operasional bisnis yang rapi.", accent: "bg-forest" },
];

const timeline = [
  {
    period: "Des 2014 – Mei 2021",
    periodEn: "Dec 2014 – May 2021",
    role: "IT Support — Mega Persada Group",
    roleEn: "IT Support — Mega Persada Group",
    desc: "Technical support end user, maintenance jaringan & server, pengelolaan software, dan pengembangan infrastruktur teknologi. (6 tahun 5 bulan)",
    descEn: "End-user technical support, network & server maintenance, software management, and IT infrastructure development. (6 years 5 months)",
  },
  {
    period: "Mei 2021 – Sekarang",
    periodEn: "May 2021 – Present",
    role: "IT Engineer — Yanfeng Global Automotive",
    roleEn: "IT Engineer — Yanfeng Global Automotive",
    desc: "Mengelola infrastruktur jaringan & teknologi perusahaan multinasional, monitoring performa sistem, manajemen hardware/software, dan koordinasi vendor.",
    descEn: "Managing multinational company network & technology infrastructure, system performance monitoring, hardware/software management, and vendor coordination.",
  },
  {
    period: "2020",
    periodEn: "2020",
    role: "S1 Sistem Informasi — Univ. Kebangsaan Bdg",
    roleEn: "B.Sc. Information Systems — Univ. Kebangsaan Bdg",
    desc: "Lulus Sarjana Sistem Informasi. Diperkuat sertifikasi Coursera (System Administration, Technical Support, Networking) dan MikroTik Certified.",
    descEn: "Bachelor of Information Systems graduate. Strengthened with Coursera certifications (System Administration, Technical Support, Networking) and MikroTik Certified.",
  },
];

// ─── Section Title ────────────────────────────────────────────────────────────

function SectionTitle({ kicker, title }: { kicker: string; title: ReactNode }) {
  return (
    <Reveal className="mb-10 flex flex-col gap-4">
      <div className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-sun-light px-4 py-1.5 w-fit">
        <Sparkle size={12} weight="fill" className="text-forest" aria-hidden="true" />
        <p className="font-mono text-xs font-black uppercase tracking-widest text-forest">{kicker}</p>
      </div>
      <h2 className="text-2xl font-black leading-tight text-zinc-950 sm:text-3xl md:text-4xl lg:text-5xl">
        {title}
      </h2>
    </Reveal>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  const { locale } = useLanguage();
  const t = getT(locale);

  return (
    <>
      <a className="skip-link" href="#main">Lewati ke konten</a>
      <CursorGlow />
      <WhatsAppButton />

      {/* ── Navbar ─────────────────────────────────────────────────────────── */}
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3">
        <MotionDiv
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-[1180px] glass rounded-2xl px-3 py-2 shadow-[0_8px_40px_oklch(18%_0.025_145_/_0.12)]"
        >
          <nav className="flex items-center justify-between gap-2">
            <a className="flex items-center gap-2 shrink-0" href="#top">
              <span className="relative grid size-9 place-items-center rounded-xl bg-forest pulse-ring overflow-hidden shrink-0">
                <Image src="/logo.png" alt="Aryandi Sulaksana" width={36} height={36} className="size-9 object-cover" />
              </span>
              <span className="hidden font-black text-zinc-900 sm:inline">Aryandi.</span>
            </a>

            <div className="hidden items-center gap-0.5 md:flex">
              {t.nav.map((item) => (
                <a key={item.id} className="rounded-xl px-4 py-2 text-sm font-bold text-zinc-900 drop-shadow-[0_1px_6px_rgba(255,255,255,0.9)] transition-all hover:bg-white/60 hover:text-zinc-950" href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <LanguageToggle />
              <a href="#kontak" className="shrink-0 rounded-xl bg-forest px-4 py-2 text-sm font-black text-zinc-50 hover:bg-zinc-900 active:scale-95 transition-all">
                {t.navCta}
              </a>
            </div>
          </nav>
        </MotionDiv>
      </header>

      <main id="main" className="overflow-x-hidden">

        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section id="top" className="px-4 pt-24 pb-16 md:pt-32">
          <div className="mx-auto max-w-[1180px]">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">

              {/* Copy */}
              <div>
                <MotionDiv initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                  className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-sun-light px-4 py-2 text-sm font-bold text-forest">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-forest" />
                  </span>
                  {t.hero.badge}
                </MotionDiv>

                <MotionDiv initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
                  <h1 className="mt-5 text-4xl font-black leading-[1] tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
                    <span className="block">{t.hero.titleStart}</span>
                    <span className="block text-sun">{t.hero.titleHighlight}</span>
                  </h1>
                </MotionDiv>

                <MotionDiv initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
                  <p className="mt-5 text-base leading-7 text-zinc-600">
                    {locale === "en" ? (
                      <>I am <strong className="font-black text-zinc-900">Aryandi Sulaksana</strong> — an IT Specialist with 10+ years of experience. Network infrastructure, web &amp; SaaS, VMware, CCTV, IP-PABX, photography, video, and livestreaming — all delivered with the same standard: solid, well-documented, and impactful.</>
                    ) : (
                      <>Saya <strong className="font-black text-zinc-900">Aryandi Sulaksana</strong> — IT Specialist dengan 10+ tahun pengalaman. Network infrastructure, web &amp; SaaS, VMware, CCTV, IP-PABX, foto, video, dan livestreaming — semua dikerjakan dengan standar yang sama: solid, terdokumentasi, dan berdampak nyata.</>
                    )}
                  </p>
                </MotionDiv>

                <MotionDiv initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
                  className="mt-6 flex flex-wrap gap-3">
                  <a href="#portofolio" className="inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-black text-zinc-50 active:scale-95 transition-transform">
                    {t.hero.ctaPrimary} <ArrowRight size={16} weight="bold" />
                  </a>
                  <a href="#profil" className="inline-flex items-center gap-2 rounded-xl border-2 border-zinc-950/12 bg-white/80 px-5 py-3 text-sm font-black text-zinc-900 active:scale-95 transition-transform">
                    {locale === "en" ? "About Me" : "Tentang Saya"}
                  </a>
                </MotionDiv>

                <MotionDiv initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.45 }}
                  className="mt-8 flex gap-8 border-t border-zinc-950/8 pt-6">
                  {[{ val: 10, suffix: "+", label: locale === "en" ? "Years" : "Tahun" }, { val: 16, suffix: "+", label: "Tools" }, { val: 4, suffix: "", label: locale === "en" ? "Certifications" : "Sertifikasi" }].map(({ val, suffix, label }) => (
                    <div key={label}>
                      <p className="text-2xl font-black text-zinc-950"><AnimatedCounter value={val} suffix={suffix} /></p>
                      <p className="text-xs font-semibold text-zinc-500">{label}</p>
                    </div>
                  ))}
                </MotionDiv>
              </div>

              {/* Visual — desktop only */}
              <MotionDiv initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }}
                className="hidden lg:block relative">
                <div className="absolute -inset-6 rounded-full bg-sun/20 blur-3xl" aria-hidden="true" />
                <div className="relative overflow-hidden rounded-3xl shadow-[0_24px_60px_oklch(18%_0.025_145_/_0.2)]">
                  <Image src="/illustrations/site/hero-engineer.jpg"
                    alt="Aryandi Sulaksana — IT Engineer" width={1200} height={1200} priority
                    className="aspect-[4/5] w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent" />
                </div>
                <div className="absolute -bottom-3 -right-3 z-10 grid size-16 place-items-center rounded-full bg-sun text-[7px] font-black uppercase tracking-widest text-forest spin-slow">
                  <span className="text-center">Portfolio · CV ·</span>
                </div>
              </MotionDiv>

            </div>
          </div>
        </section>

        {/* ── Marquee ──────────────────────────────────────────────────────── */}
        <div className="marquee border-y-[6px] border-forest bg-sun py-3 text-forest overflow-hidden">
          <div className="marquee-track gap-8">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={`${item}-${i}`} className="flex items-center gap-8 text-base font-black whitespace-nowrap">
                {item} <Asterisk size={16} weight="bold" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>

        {/* ── Services ─────────────────────────────────────────────────────── */}
        <section id="keahlian" className="px-4 py-16 md:py-24">
          <div className="mx-auto max-w-[1180px]">
            <SectionTitle kicker="Keahlian" title={<>Apa yang bisa <span className="text-sun">saya kerjakan</span></>} />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((svc, i) => {
                const Icon = svc.icon;
                return (
                  <Reveal key={svc.title} delay={i * 0.05}>
                    <div className="h-full rounded-2xl border border-zinc-950/6 bg-white p-5 shadow-sm">
                      <div className={`grid size-11 place-items-center rounded-xl ${svc.accent} ${svc.accent === "bg-sun" ? "text-forest" : "text-sun"}`}>
                        <Icon size={22} weight="duotone" />
                      </div>
                      <h3 className="mt-4 text-base font-black text-zinc-950">{svc.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-zinc-600">{svc.body}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Profil ───────────────────────────────────────────────────────── */}
        <section id="profil" className="bg-forest px-4 py-16 text-zinc-50 md:py-24">
          <div className="mx-auto max-w-[1180px]">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-center">
              <Reveal>
                <div className="overflow-hidden rounded-2xl shadow-[0_16px_50px_oklch(12%_0.05_145_/_0.4)]">
                  <Image src="/illustrations/site/profile-discussion.jpg"
                    alt="Aryandi dalam diskusi teknis" width={1000} height={1000}
                    className="aspect-square w-full object-cover" />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="inline-flex items-center gap-2 rounded-full border border-sun/30 bg-sun/10 px-4 py-1.5 w-fit">
                  <Sparkle size={12} weight="fill" className="text-sun" aria-hidden="true" />
                  <p className="font-mono text-xs font-black uppercase tracking-widest text-sun">{t.profile.kicker}</p>
                </div>
                <h2 className="mt-4 text-2xl font-black leading-tight sm:text-3xl md:text-4xl">
                  {t.profile.titleStart} <span className="text-sun">{t.profile.titleHighlight}</span>
                </h2>
                <p className="mt-4 text-sm leading-7 text-zinc-50/75">
                  {locale === "en"
                    ? "Over 10 years in IT — from helpdesk at Mega Persada Group to IT Engineer at Yanfeng Global Automotive Interiors Indonesia. Outside of my core role, I actively build web apps, SaaS, and internal tools, complemented by photography, video, and livestreaming skills."
                    : "Lebih dari 10 tahun di dunia IT — dari helpdesk di Mega Persada Group, hingga IT Engineer di Yanfeng Global Automotive Interiors Indonesia. Di luar pekerjaan utama, aktif membangun web, SaaS, dan aplikasi internal. Ditambah kemampuan foto, video, dan livestreaming."}
                </p>

                {/* Vertex branding note */}
                <div className="mt-5 rounded-2xl border border-sun/20 bg-sun/10 p-4">
                  <p className="text-xs font-black uppercase tracking-widest text-sun">{locale === "en" ? 'About the name "Vertex"' : 'Tentang nama "Vertex"'}</p>
                  <p className="mt-2 text-sm leading-6 text-zinc-50/75">
                    {locale === "en" ? (
                      <>The applications I build — VertexHR, VertexVault, and others — use <strong className="text-zinc-50">Vertex</strong> as an internal naming system at my current company. The concept is simple: one brand, many products. Just add a subname, and the domain stays clean and consistent.</>
                    ) : (
                      <>Aplikasi-aplikasi yang saya bangun — VertexHR, VertexVault, dan lainnya — menggunakan brand <strong className="text-zinc-50">Vertex</strong> sebagai sistem penamaan internal di perusahaan tempat saya bekerja saat ini. Konsepnya sederhana: satu brand, banyak produk. Tinggal tambah subname, domain pun rapi. Ini memudahkan pengelolaan dan identitas antar aplikasi tetap konsisten.</>
                    )}
                  </p>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-4 border-t border-zinc-50/12 pt-6">
                  {[{ val: 10, suffix: "+", label: locale === "en" ? "Years" : "Tahun" }, { val: 16, suffix: "+", label: "Tools" }, { val: 4, suffix: "", label: locale === "en" ? "Certifications" : "Sertifikasi" }].map(({ val, suffix, label }) => (
                    <div key={label}>
                      <p className="text-2xl font-black text-sun"><AnimatedCounter value={val} suffix={suffix} /></p>
                      <p className="text-xs font-semibold text-zinc-50/60">{label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Tools ────────────────────────────────────────────────────────── */}
        <section className="px-4 py-16 md:py-24">
          <div className="mx-auto max-w-[1180px] text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-sun-light px-4 py-1.5 w-fit mx-auto">
                <Sparkle size={12} weight="fill" className="text-forest" aria-hidden="true" />
                <p className="font-mono text-xs font-black uppercase tracking-widest text-forest">{t.tools.kicker}</p>
              </div>
              <h2 className="mt-4 text-2xl font-black sm:text-3xl md:text-4xl">
                {t.tools.titleStart} <span className="text-sun">{t.tools.titleHighlight}</span>
              </h2>
              <p className="mt-3 text-sm text-zinc-500 sm:hidden">{t.tools.hintMobile}</p>
              <p className="mt-3 text-sm text-zinc-500 hidden sm:block">{t.tools.hintDesktop}</p>
            </Reveal>
            <ToolsGrid />
          </div>
        </section>

        {/* ── Portfolio ────────────────────────────────────────────────────── */}
        <section id="portofolio" className="bg-zinc-50/80 px-4 py-16 md:py-24">
          <div className="mx-auto max-w-[1180px]">
            <SectionTitle kicker={t.portfolio.kicker} title={<>{t.portfolio.titleStart} <span className="text-sun">{t.portfolio.titleHighlight}</span></>} />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {projects.map((project, i) => (
                <Reveal key={project.slug} delay={i * 0.05}>
                  <MotionA href={`/projects/${project.slug}`} whileHover={{ y: -4 }}
                    className="group block overflow-hidden rounded-2xl border border-zinc-950/6 bg-white shadow-sm hover:shadow-md transition-shadow">
                    <CardCarousel
                      images={[project.thumbnail, ...project.images.filter(img => img !== project.thumbnail)]}
                      title={project.title}
                    />
                    <div className="p-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="rounded-full bg-sun-light px-2.5 py-0.5 text-[10px] font-black text-forest">{tag}</span>
                        ))}
                      </div>
                      <div className="mt-3 flex items-end justify-between gap-2">
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-wider text-forest">{project.type}</p>
                          <h3 className="mt-0.5 text-sm font-black leading-tight text-zinc-950">{project.title}</h3>
                        </div>
                        <MotionDiv whileHover={{ rotate: 45 }}
                          className="grid size-8 shrink-0 place-items-center rounded-lg bg-forest text-sun group-hover:bg-zinc-900 transition-colors">
                          <ArrowUpRight size={14} weight="bold" />
                        </MotionDiv>
                      </div>
                    </div>
                  </MotionA>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Creative Work ────────────────────────────────────────────────── */}
        <section id="creative" className="px-4 py-16 md:py-24">
          <div className="mx-auto max-w-[1180px]">
            <Reveal className="mb-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-sun-light px-4 py-1.5 w-fit">
                <Sparkle size={12} weight="fill" className="text-forest" aria-hidden="true" />
                <p className="font-mono text-xs font-black uppercase tracking-widest text-forest">{t.creative.kicker}</p>
              </div>
              <h2 className="mt-4 text-2xl font-black leading-tight text-zinc-950 sm:text-3xl md:text-4xl">
                {t.creative.titleStart} <span className="text-sun">{t.creative.titleHighlight}</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-500">
                {t.creative.subtitle}
                <span className="ml-1 text-zinc-400">{t.creative.footnote}</span>
              </p>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {creativeWorks.map((work, i) => {
                const categoryColor: Record<string, string> = {
                  Event: "bg-blue-50 text-blue-700",
                  Design: "bg-purple-50 text-purple-700",
                  Photography: "bg-amber-50 text-amber-700",
                  Video: "bg-red-50 text-red-700",
                  Branding: "bg-pink-50 text-pink-700",
                };
                return (
                  <Reveal key={work.slug} delay={i * 0.05}>
                    <MotionA href={`/creative/${work.slug}`} whileHover={{ y: -4 }}
                      className="group block overflow-hidden rounded-2xl border border-zinc-950/6 bg-white shadow-sm hover:shadow-md transition-shadow">
                      <div className="relative overflow-hidden aspect-[4/3]">
                        <img
                          src={work.thumbnail}
                          alt={work.title}
                          className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                      <div className="p-4">
                        <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-black ${categoryColor[work.category] ?? "bg-zinc-100 text-zinc-700"}`}>
                          {work.category}
                        </span>
                        <div className="mt-2 flex items-end justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-black leading-tight text-zinc-950">{work.title}</h3>
                            <p className="mt-0.5 text-[11px] text-zinc-400">{work.year}</p>
                          </div>
                          <MotionDiv whileHover={{ rotate: 45 }}
                            className="grid size-8 shrink-0 place-items-center rounded-lg bg-forest text-sun group-hover:bg-zinc-900 transition-colors">
                            <ArrowUpRight size={14} weight="bold" />
                          </MotionDiv>
                        </div>
                      </div>
                    </MotionA>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Experience ───────────────────────────────────────────────────── */}        <section id="pengalaman" className="px-4 py-16 md:py-24">
          <div className="mx-auto max-w-[980px]">
            <Reveal className="text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-sun-light px-4 py-1.5 w-fit mx-auto">
                <Sparkle size={12} weight="fill" className="text-forest" aria-hidden="true" />
                <p className="font-mono text-xs font-black uppercase tracking-widest text-forest">{t.experience.kicker}</p>
              </div>
              <h2 className="mt-4 text-2xl font-black sm:text-3xl md:text-4xl">
                {locale === "en" ? <>10+ years <span className="text-sun">journey</span> in IT</> : <>Perjalanan <span className="text-sun">10+ tahun</span> di dunia IT</>}
              </h2>
            </Reveal>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {timeline.map((item, i) => (
                <Reveal key={item.role} delay={i * 0.08}>
                  <div className="h-full rounded-2xl border border-zinc-950/6 bg-white p-5 shadow-sm">
                    <div className="grid size-11 place-items-center rounded-xl bg-sun text-forest">
                      <GraduationCap size={20} weight="duotone" />
                    </div>
                    <p className="mt-4 text-xs font-black uppercase tracking-wider text-forest">{locale === "en" ? item.periodEn : item.period}</p>
                    <h3 className="mt-1.5 text-sm font-black text-zinc-950">{locale === "en" ? item.roleEn : item.role}</h3>
                    <p className="mt-2 text-xs leading-6 text-zinc-600">{locale === "en" ? item.descEn : item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Contact ──────────────────────────────────────────────────────── */}
        <section id="kontak" className="bg-zinc-50/80 px-4 py-16 md:py-24">
          <div className="mx-auto max-w-[1180px]">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-sun-light px-4 py-1.5 w-fit">
                  <Sparkle size={12} weight="fill" className="text-forest" aria-hidden="true" />
                  <p className="font-mono text-xs font-black uppercase tracking-widest text-forest">{t.contact.kicker}</p>
                </div>
                <h2 className="mt-4 text-2xl font-black leading-tight sm:text-3xl md:text-4xl">
                  {t.contact.titleStart} <span className="text-sun">{t.contact.titleHighlight}</span>
                </h2>
                <p className="mt-4 text-sm leading-7 text-zinc-600">
                  {t.contact.subtitle}
                </p>
                <div className="mt-6 grid gap-3">
                  <a className="flex items-center gap-3 font-bold text-zinc-900 hover:text-forest transition-colors" href="tel:+6285111045536">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sun text-forest">
                      <CheckCircle size={20} weight="fill" />
                    </span>
                    <span className="text-sm">+62 851-1104-5536</span>
                  </a>
                  <a className="flex items-center gap-3 font-bold text-zinc-900 hover:text-forest transition-colors" href="mailto:aryandi.sulaksana@gmail.com">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sun text-forest">
                      <EnvelopeSimple size={20} weight="bold" />
                    </span>
                    <span className="text-sm break-all">aryandi.sulaksana@gmail.com</span>
                  </a>
                  <a className="flex items-center gap-3 font-bold text-zinc-900 hover:text-forest transition-colors" href="https://linkedin.com/in/aryandisulaksana" target="_blank" rel="noopener noreferrer">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sun text-forest">
                      <LinkedinLogo size={20} weight="fill" />
                    </span>
                    <span className="text-sm">linkedin.com/in/aryandisulaksana</span>
                  </a>
                  <a className="flex items-center gap-3 font-bold text-zinc-900 hover:text-[#25D366] transition-colors" href={`https://wa.me/6285111045536?text=${encodeURIComponent(t.whatsapp.message)}`} target="_blank" rel="noopener noreferrer">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                      <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </span>
                    <span className="text-sm">{t.contact.chatWhatsapp}</span>
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Footer ───────────────────────────────────────────────────────── */}
        <footer className="bg-forest text-zinc-50">
          <div className="marquee border-y-4 border-sun/30 bg-sun py-3 text-forest overflow-hidden">
            <div className="marquee-track gap-8">
              {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <span key={`f-${item}-${i}`} className="flex items-center gap-8 text-base font-black whitespace-nowrap">
                  {item} <Asterisk size={16} weight="bold" aria-hidden="true" />
                </span>
              ))}
            </div>
          </div>

          <div className="px-4 py-12">
            <div className="mx-auto max-w-[1180px] grid grid-cols-2 gap-8 md:grid-cols-3">
              <div className="col-span-2 md:col-span-1">
                <div className="flex items-center gap-3">
                  <Image src="/logo.png" alt="Aryandi Sulaksana" width={36} height={36} className="size-9 rounded-xl object-cover" />
                  <p className="text-lg font-black">Aryandi.</p>
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-50/65">
                  Portfolio dan CV interaktif Aryandi Sulaksana — IT Specialist, Web Developer, dan Creative Professional.
                </p>
              </div>
              <div>
                <p className="font-black text-sun text-sm">Navigasi</p>
                <div className="mt-3 grid gap-2 text-sm text-zinc-50/65">
                  {navItems.map((item) => (
                    <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-sun transition-colors">{item}</a>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-black text-sun text-sm">Kontak</p>
                <div className="mt-3 grid gap-2 text-sm text-zinc-50/65">
                  <a href="mailto:aryandi.sulaksana@gmail.com" className="hover:text-sun transition-colors break-all">aryandi.sulaksana@gmail.com</a>
                  <a href="tel:+6285111045536" className="hover:text-sun transition-colors">+62 851-1104-5536</a>
                  <a href="https://linkedin.com/in/aryandisulaksana" target="_blank" rel="noopener noreferrer" className="hover:text-sun transition-colors">LinkedIn</a>
                  <a href="https://wa.me/6285111045536" target="_blank" rel="noopener noreferrer" className="hover:text-[#25D366] transition-colors">WhatsApp</a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-50/10 py-4 text-center text-xs text-zinc-50/45 px-4">
            {t.footer.copyright}
          </div>
        </footer>
      </main>
    </>
  );
}
