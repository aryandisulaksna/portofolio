"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import {
  ArrowRight, ArrowUpRight, Asterisk, Briefcase, Camera, CheckCircle,
  Code, DesktopTower, EnvelopeSimple, GraduationCap,
  HardDrives, Network, Sparkle, Wrench, LinkedinLogo,
} from "@phosphor-icons/react/dist/ssr";
import { AnimatedCounter, CursorGlow, MotionA, MotionDiv, MotionSpan, Reveal, TiltCard } from "./components/Motion";
import ToolsGrid from "./components/ToolCard";
import CardCarousel from "./components/CardCarousel";
import WhatsAppButton from "./components/WhatsAppButton";
import ContactForm from "./components/ContactForm";
import TechStackRow from "./components/TechStackRow";

const NetworkDiagram = dynamic(() => import("./components/NetworkDiagram"));
const PlatformDiagram = dynamic(() => import("./components/PlatformDiagram"));
import LanguageToggle from "./components/LanguageToggle";
import { useLanguage } from "./context/LanguageContext";
import { getT } from "./data/translations";
import { projects } from "./data/projects";
import { getLocalizedProject } from "./data/projectsEn";
import { creativeWorks } from "./data/creative";

// ─── Data ─────────────────────────────────────────────────────────────────────

const navItems = ["Profil", "Keahlian", "Portofolio", "Creative", "Pengalaman", "Kontak"];

const marqueeItems = [
  "IT Engineer", "Network Infrastructure", "Private Fiber Optic", "Windows Server",
  "VMware vSphere", "Next.js", "Python", "CCTV & Thermal", "IP-PABX",
  "MikroTik", "Zabbix & PRTG", "AI-Assisted Development",
];

const services = [
  {
    icon: Network,
    title: "Network and wireless",
    titleId: "Jaringan dan wireless",
    body: "MikroTik, fiber optic, VLAN and IP planning, firewalls.",
    bodyId: "MikroTik, fiber optic, perencanaan VLAN dan IP, firewall.",
    accent: "bg-sun",
  },
  {
    icon: HardDrives,
    title: "Server and virtualization",
    titleId: "Server dan virtualisasi",
    body: "Windows Server, VMware vSphere, Active Directory, SQL Server, NAS, backup.",
    bodyId: "Windows Server, VMware vSphere, Active Directory, SQL Server, NAS, backup.",
    accent: "bg-forest",
  },
  {
    icon: Code,
    title: "Application development",
    titleId: "Pengembangan aplikasi",
    body: "Python, PHP, Next.js, TypeScript, MySQL, AI-assisted development.",
    bodyId: "Python, PHP, Next.js, TypeScript, MySQL, AI-assisted development.",
    accent: "bg-sun",
  },
  {
    icon: DesktopTower,
    title: "Monitoring and remote support",
    titleId: "Monitoring dan remote support",
    body: "Zabbix, PRTG, VPN, Remote Desktop.",
    bodyId: "Zabbix, PRTG, VPN, Remote Desktop.",
    accent: "bg-forest",
  },
  {
    icon: Camera,
    title: "Plant systems",
    titleId: "Sistem pabrik",
    body: "CCTV with thermal cameras, barcode and label systems, machine-data integration, IP-PABX.",
    bodyId: "CCTV dengan kamera termal, sistem barcode dan label, integrasi data mesin, IP-PABX.",
    accent: "bg-sun",
  },
  {
    icon: Wrench,
    title: "IT operations",
    titleId: "Operasional IT",
    body: "Budget, purchasing, vendor sourcing, ISP negotiation, SOPs.",
    bodyId: "Anggaran, pembelian, pencarian vendor, negosiasi ISP, SOP.",
    accent: "bg-forest",
  },
];

const timeline = [
  {
    isJob: true,
    period: "Mei 2021 – Sekarang",
    periodEn: "May 2021 – Present",
    role: "IT Engineer — Produsen interior otomotif",
    roleEn: "IT Engineer — Automotive interior manufacturer",
    intro: "Memasok Hyundai, Wuling, dan Mitsubishi. Penanggung jawab tunggal IT pabrik, sekitar 200 user, termasuk anggaran IT, pembelian, dan pencarian vendor.",
    introEn: "Supplies Hyundai, Wuling and Mitsubishi. Sole IT owner of the plant, about 200 users, including IT budget, purchasing and vendor sourcing.",
    bullets: [
      "Membangun dan men-deploy 10 aplikasi produksi di bawah brand Vertex",
      "Memimpin migrasi dari VPN ke fiber optic privat antar dua lokasi berjarak 2 km",
      "Menegosiasikan upgrade ISP dari 24 ke 50 Mbps tanpa biaya tambahan, plus jalur ekstra 100 Mbps",
      "Memperluas CCTV dari 16 menjadi 56 kamera, dengan kamera termal dan alarm suhu",
      "Mengoperasikan jaringan (konfigurasi perangkat dikelola HQ), Windows Server, VMware vSphere, dan NAS pada SLA 99%",
    ],
    bulletsEn: [
      "Built and deployed 10 production applications under the Vertex brand",
      "Led the move from VPN to private fiber optic between two sites 2 km apart",
      "Negotiated an ISP upgrade from 24 to 50 Mbps at no added cost, plus an extra 100 Mbps line",
      "Expanded CCTV from 16 to 56 cameras, with thermal cameras and temperature alarms",
      "Operate the network (device configuration managed by HQ), Windows Server, VMware vSphere and NAS at a 99% SLA",
    ],
    figure: "10",
    figureLabel: "aplikasi produksi",
    figureLabelEn: "production apps",
  },
  {
    isJob: true,
    period: "Des 2014 – Mei 2021",
    periodEn: "Dec 2014 – May 2021",
    role: "IT Support — Grup industri",
    roleEn: "IT Support — Industrial group",
    intro: "Sekitar 500 user. Membangun infrastruktur IT dua pabrik baru dari nol.",
    introEn: "About 500 users. Built the IT infrastructure of two new plants from scratch.",
    bullets: [
      "Mengoordinasikan pembangunan IT dua pabrik baru (sekitar 150 dan 50 user, berjarak 5 km), masing-masing 3 hingga 6 bulan",
      "Mengarahkan hingga 4 teknisi dan kontraktor",
      "Merancang jaringan, VLAN, dan rencana IP; membeli perangkat; mengawasi instalasi kabel dan fiber",
      "Menghubungkan kedua pabrik lewat ISP local loop dan meng-upgrade LAN ke fiber optic",
      "Dengan akses administrator penuh, mengonfigurasi dan memelihara jaringan sekitar 500 user dan 50 perangkat pada SLA 99%",
    ],
    bulletsEn: [
      "Coordinated the IT build-out of two new plants (about 150 and 50 users, 5 km apart), 3 to 6 months each",
      "Directed up to 4 technicians and contractors",
      "Designed the network, VLAN and IP plan; purchased equipment; supervised cabling and fiber installation",
      "Linked the two plants through an ISP local loop and upgraded the LAN to fiber optic",
      "With full administrator access, configured and maintained the network for about 500 users and 50 devices at a 99% SLA",
    ],
    figure: "2",
    figureLabel: "pabrik dari nol",
    figureLabelEn: "plants from scratch",
  },
  {
    isJob: false,
    period: "2020",
    periodEn: "2020",
    role: "Pendidikan, sertifikasi, dan bahasa",
    roleEn: "Education, certifications and languages",
    intro: "Dasar akademik di sistem informasi, diperkuat pelatihan infrastruktur dan jaringan.",
    introEn: "An information systems degree, backed by infrastructure and networking training.",
    bullets: [
      "S1 Sistem Informasi, Universitas Kebangsaan Bandung (2020)",
      "MikroTik Certified Network Associate (MTCNA), kedaluwarsa",
      "System Administration and IT Infrastructure Services, Coursera",
      "Bahasa Inggris tingkat profesional: bekerja harian dengan HQ dan kolega di Slovakia, Thailand, Malaysia, India, Jerman, dan AS",
      "Bahasa Indonesia (bahasa ibu)",
    ],
    bulletsEn: [
      "Bachelor of Information Systems, Universitas Kebangsaan Bandung (2020)",
      "MikroTik Certified Network Associate (MTCNA), expired",
      "System Administration and IT Infrastructure Services, Coursera",
      "Professional working English: daily work with HQ and colleagues in Slovakia, Thailand, Malaysia, India, Germany and the US",
      "Indonesian (native)",
    ],
    figure: "S1",
    figureLabel: "Sistem Informasi",
    figureLabelEn: "Information Systems",
  },
];

const caseStudies = [
  {
    title: "Real-time attendance to HQ",
    titleId: "Absensi real-time ke HQ",
    problem: "Attendance recap took several days and shifts were scheduled manually.",
    problemId: "Rekap absensi memakan waktu beberapa hari dan jadwal shift diatur secara manual.",
    action: "Built an app that pulls real-time data from the attendance machines and reports directly to HQ.",
    actionId: "Membangun aplikasi yang menarik data real-time dari mesin absensi dan melaporkannya langsung ke HQ.",
    result: "The recap now finishes in under one hour.",
    resultId: "Rekap kini selesai dalam waktu kurang dari satu jam.",
  },
  {
    title: "VPN to private fiber optic",
    titleId: "VPN ke fiber optic privat",
    problem: "Two sites 2 km apart used to connect over VPN.",
    problemId: "Dua lokasi berjarak 2 km sebelumnya terhubung melalui VPN.",
    action: "Led the move to a private fiber-optic link, coordinating the ISP and installation.",
    actionId: "Memimpin migrasi ke jalur fiber-optic privat dengan mengkoordinasikan ISP dan instalasi.",
    result: "Faster, more stable, and no separate internet subscription at the second site.",
    resultId: "Lebih cepat, lebih stabil, dan tanpa langganan internet terpisah di lokasi kedua.",
  },
  {
    title: "Two new plants from scratch",
    titleId: "Dua pabrik baru dari nol",
    problem: "Needed complete IT infrastructure for two new plants (about 150 and 50 users, 5 km apart), 3 to 6 months each.",
    problemId: "Membutuhkan infrastruktur IT lengkap untuk dua pabrik baru (sekitar 150 dan 50 user, jarak 5 km), masing-masing 3–6 bulan.",
    action: "Designed the network, VLAN and IP plan, purchased equipment, supervised contractors, ran testing before opening, and handed over documentation.",
    actionId: "Merancang jaringan, VLAN, dan rencana IP, membeli perangkat, mengawasi kontraktor, melakukan pengujian sebelum pembukaan, dan menyerahkan dokumentasi.",
    result: "Both plants opened on schedule with documented, operational IT infrastructure.",
    resultId: "Kedua pabrik beroperasi tepat waktu dengan infrastruktur IT yang terdokumentasi.",
  },
];

const certifications = [
  {
    name: "MikroTik Certified Network Associate (MTCNA), expired",
    nameId: "MikroTik Certified Network Associate (MTCNA), kedaluwarsa",
  },
  {
    name: "System Administration and IT Infrastructure Services, Coursera",
    nameId: "System Administration and IT Infrastructure Services, Coursera",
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
  const [projectFilter, setProjectFilter] = useState<"all" | "production" | "prototype">("all");

  const filteredProjects = [
    ...projects.filter((p) => p.status === "production"),
    ...projects.filter((p) => p.status === "prototype"),
  ].filter((p) => projectFilter === "all" || p.status === projectFilter);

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
                    <span className="block">IT Engineer.</span>
                    <span className="block text-sun">{locale === "en" ? "12 years in IT." : "12 tahun di IT."}</span>
                  </h1>
                </MotionDiv>

                <MotionDiv initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
                  <p className="mt-5 text-base leading-7 text-zinc-600">
                    {locale === "en"
                      ? "I build the IT that keeps an automotive plant running, and replace paper and Excel with systems people actually use."
                      : "Saya membangun infrastruktur IT yang menjaga operasional pabrik otomotif tetap berjalan, serta menggantikan kertas dan Excel dengan sistem yang benar-benar dipakai."}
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
                  className="mt-8 border-t border-zinc-950/8 pt-5">
                  <p className="text-xs font-bold leading-6 text-zinc-600">
                    {locale === "en"
                      ? "12 years in IT | 10 production apps | 150-user HRIS | 2 plants built from scratch | VPN replaced by private fiber optic"
                      : "12 tahun di IT | 10 aplikasi produksi | HRIS 150 user | 2 pabrik dibangun dari nol | VPN diganti fiber optic privat"}
                  </p>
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
                    alt="IT Engineer system architecture illustration" width={1000} height={1000}
                    className="aspect-square w-full object-cover" />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="inline-flex items-center gap-2 rounded-full border border-sun/30 bg-sun/10 px-4 py-1.5 w-fit">
                  <Sparkle size={12} weight="fill" className="text-sun" aria-hidden="true" />
                  <p className="font-mono text-xs font-black uppercase tracking-widest text-sun">{t.profile.kicker}</p>
                </div>
                <h2 className="mt-4 text-2xl font-black leading-tight sm:text-3xl md:text-4xl">
                  {locale === "en" ? <>IT Engineer who <span className="text-sun">builds and operates.</span></> : <>IT Engineer yang <span className="text-sun">membangun dan mengoperasikan.</span></>}
                </h2>
                <p className="mt-4 text-sm leading-7 text-zinc-50/75">
                  {locale === "en"
                    ? "12 years in IT — from IT Support at an industrial group to sole IT Engineer at an automotive interior manufacturer. Outside daily plant operations, I have built 10 production apps and 6 prototypes to replace paper and Excel."
                    : "12 tahun di dunia IT — dari IT Support di grup industri hingga menjadi IT Engineer tunggal di produsen interior otomotif. Di luar operasional pabrik harian, saya membangun 10 aplikasi produksi dan 6 prototipe untuk menggantikan kertas dan Excel."}
                </p>

                {/* Vertex branding note */}
                <div className="mt-5 rounded-2xl border border-sun/20 bg-sun/10 p-4">
                  <p className="text-xs font-black uppercase tracking-widest text-sun">{locale === "en" ? 'About the name "Vertex"' : 'Tentang nama "Vertex"'}</p>
                  <p className="mt-2 text-sm leading-6 text-zinc-50/75">
                    {locale === "en" ? (
                      <>The applications I build — VertexHR, VertexQC, and others — use <strong className="text-zinc-50">Vertex</strong> as an internal naming system at my current company. One brand, many products.</>
                    ) : (
                      <>Aplikasi-aplikasi yang saya bangun — VertexHR, VertexQC, dan lainnya — menggunakan brand <strong className="text-zinc-50">Vertex</strong> sebagai sistem penamaan internal di perusahaan tempat saya bekerja saat ini. Satu brand, banyak produk.</>
                    )}
                  </p>
                </div>
                <p className="mt-4 text-xs text-zinc-50/60">
                  {locale === "en"
                    ? "Outside IT: photography, videography and livestreaming."
                    : "Di luar IT: fotografi, videografi, dan livestreaming."}
                </p>
                <div className="mt-6 grid grid-cols-3 gap-4 border-t border-zinc-50/12 pt-6">
                  <div>
                    <p className="text-2xl font-black text-sun">12</p>
                    <p className="text-xs font-semibold text-zinc-50/60">{locale === "en" ? "Years in IT" : "Tahun di IT"}</p>
                  </div>
                  <div>
                    <p className="text-2xl font-black text-sun">10</p>
                    <p className="text-xs font-semibold text-zinc-50/60">{locale === "en" ? "Production apps" : "Aplikasi produksi"}</p>
                  </div>
                  <div>
                    <p className="text-2xl font-black text-sun">6</p>
                    <p className="text-xs font-semibold text-zinc-50/60">{locale === "en" ? "Prototypes" : "Prototipe"}</p>
                  </div>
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

        {/* ── Case Studies ─────────────────────────────────────────────────── */}
        <section className="px-4 py-16 md:py-20">
          <div className="mx-auto max-w-[1180px]">
            <SectionTitle
              kicker={locale === "en" ? "Case studies" : "Studi kasus"}
              title={locale === "en" ? <>Selected <span className="text-sun">infrastructure &amp; system</span> work</> : <>Pekerjaan <span className="text-sun">infrastruktur &amp; sistem</span> terpilih</>}
            />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {caseStudies.map((cs, i) => (
                <Reveal key={cs.title} delay={i * 0.06}>
                  <div className="flex h-full flex-col gap-3 rounded-2xl border border-zinc-950/8 bg-white p-5 shadow-sm">
                    <h3 className="text-base font-black text-zinc-950">{locale === "en" ? cs.title : cs.titleId}</h3>
                    <div>
                      <p className="text-[11px] font-black uppercase tracking-wider text-forest">{locale === "en" ? "Problem" : "Masalah"}</p>
                      <p className="mt-0.5 text-xs leading-6 text-zinc-600">{locale === "en" ? cs.problem : cs.problemId}</p>
                    </div>
                    <div>
                      <p className="text-[11px] font-black uppercase tracking-wider text-forest">{locale === "en" ? "What I did" : "Yang saya lakukan"}</p>
                      <p className="mt-0.5 text-xs leading-6 text-zinc-600">{locale === "en" ? cs.action : cs.actionId}</p>
                    </div>
                    <div className="mt-auto border-t border-zinc-950/6 pt-3">
                      <p className="text-[11px] font-black uppercase tracking-wider text-forest">{locale === "en" ? "Result" : "Hasil"}</p>
                      <p className="mt-0.5 text-xs font-semibold leading-6 text-zinc-900">{locale === "en" ? cs.result : cs.resultId}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── How It Works ─────────────────────────────────────────────────── */}
        <section className="px-4 py-12 md:py-16">
          <div className="mx-auto max-w-[1180px]">
            <SectionTitle
              kicker={locale === "en" ? "How it works" : "Cara kerja"}
              title={locale === "en" ? <>Network &amp; <span className="text-sun">platform</span> architecture</> : <>Arsitektur <span className="text-sun">jaringan &amp; platform</span></>}
            />
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <NetworkDiagram />
              <PlatformDiagram />
            </div>
          </div>
        </section>

        {/* ── Portfolio ────────────────────────────────────────────────────── */}
        <section id="portofolio" className="bg-zinc-50/80 px-4 py-16 md:py-24">
          <div className="mx-auto max-w-[1180px]">
            <SectionTitle kicker={t.portfolio.kicker} title={<>{t.portfolio.titleStart} <span className="text-sun">{t.portfolio.titleHighlight}</span></>} />
            <div className="mb-6 flex flex-wrap items-center gap-2">
              {(["all", "production", "prototype"] as const).map((tab) => {
                const label =
                  tab === "all"
                    ? locale === "en" ? "All (12)" : "Semua (12)"
                    : tab === "production"
                      ? locale === "en" ? "Production (7)" : "Produksi (7)"
                      : locale === "en" ? "Prototype (5)" : "Prototipe (5)";
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setProjectFilter(tab)}
                    className={`rounded-full px-4 py-1.5 text-xs font-black transition-all ${
                      projectFilter === tab
                        ? "bg-forest text-sun shadow-xs"
                        : "border border-zinc-950/10 bg-white text-zinc-600 hover:text-zinc-950"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {filteredProjects.map((project, i) => {
                const lp = getLocalizedProject(project, locale);
                return (
                <Reveal key={project.slug} delay={i * 0.04}>
                  <MotionA href={`/projects/${project.slug}`} whileHover={{ y: -4 }}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-950/6 bg-white shadow-sm hover:shadow-md transition-shadow">
                    <CardCarousel
                      images={[project.thumbnail, ...project.images.filter(img => img !== project.thumbnail)]}
                      title={project.title}
                    />
                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={
                            project.status === "production"
                              ? "rounded-full bg-forest px-2.5 py-0.5 text-[10px] font-black text-sun"
                              : "rounded-full border border-zinc-400/50 px-2.5 py-0.5 text-[10px] font-bold text-zinc-500"
                          }
                        >
                          {project.status === "production"
                            ? locale === "en" ? "Production" : "Produksi"
                            : locale === "en" ? "Prototype" : "Prototipe"}
                        </span>
                        {lp.metric && (
                          <span className="rounded-full bg-forest/10 px-2.5 py-0.5 text-[10px] font-black text-forest">
                            {lp.metric}
                          </span>
                        )}
                      </div>
                      <div className="mt-3 flex items-end justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-black leading-tight text-zinc-950">{project.title}</h3>
                          <p className="mt-1 text-xs leading-5 text-zinc-500">{lp.outcome}</p>
                        </div>
                        <MotionDiv whileHover={{ rotate: 45 }}
                          className="grid size-8 shrink-0 place-items-center rounded-lg bg-forest text-sun group-hover:bg-zinc-900 transition-colors">
                          <ArrowUpRight size={14} weight="bold" />
                        </MotionDiv>
                      </div>
                      <div className="mt-auto pt-3">
                        <TechStackRow tags={project.tags} hosting={lp.hosting} reserveHeight />
                      </div>
                    </div>
                  </MotionA>
                </Reveal>
                );
              })}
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
                {locale === "en" ? <>12 years <span className="text-sun">in IT</span></> : <>Perjalanan <span className="text-sun">12 tahun</span> di dunia IT</>}
              </h2>
            </Reveal>
            <div className="mt-10 grid grid-cols-1 items-stretch gap-4 md:grid-cols-3">
              {timeline.map((item, i) => {
                const Icon = item.isJob ? Briefcase : GraduationCap;
                const bullets = locale === "en" ? item.bulletsEn : item.bullets;
                return (
                  <Reveal key={item.role} delay={i * 0.08} className="flex">
                    <div className="flex h-full w-full flex-col rounded-2xl border border-zinc-950/6 bg-white p-5 shadow-sm">
                      <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-sun text-forest">
                        <Icon size={20} weight="duotone" />
                      </div>
                      <p className="mt-4 text-xs font-black uppercase tracking-wider text-forest">
                        {locale === "en" ? item.periodEn : item.period}
                      </p>
                      <h3 className="mt-1.5 text-sm font-black text-zinc-950">
                        {locale === "en" ? item.roleEn : item.role}
                      </h3>
                      <p className="mt-2 text-xs leading-5 text-zinc-600">
                        {locale === "en" ? item.introEn : item.intro}
                      </p>
                      <ul className="mt-4 grid gap-2">
                        {bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-xs leading-5 text-zinc-700">
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto border-t border-zinc-950/6 pt-4">
                        <p className="text-2xl font-black text-forest">{item.figure}</p>
                        <p className="text-xs font-semibold text-zinc-500">
                          {locale === "en" ? item.figureLabelEn : item.figureLabel}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
            {/* Certifications */}
            <div className="mt-8 rounded-2xl border border-zinc-950/6 bg-white p-5 shadow-sm">
              <p className="text-xs font-black uppercase tracking-wider text-forest">
                {locale === "en" ? "Certifications" : "Sertifikasi"}
              </p>
              <ul className="mt-3 grid gap-2 text-xs text-zinc-700 sm:grid-cols-2">
                {certifications.map((cert) => (
                  <li key={cert.name} className="flex items-center gap-2">
                    <CheckCircle size={15} weight="fill" className="shrink-0 text-forest" />
                    <span>{locale === "en" ? cert.name : cert.nameId}</span>
                  </li>
                ))}
              </ul>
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
                  <div className="flex items-center gap-3 font-bold text-zinc-900">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sun text-forest">
                      <Network size={20} weight="bold" />
                    </span>
                    <span className="text-sm">Cikarang, Indonesia</span>
                  </div>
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
                  <a href="tel:+6285111045536" className="hover:text-sun transition-colors">+62 851-1104-5536</a>
                  <a href="https://linkedin.com/in/aryandisulaksana" target="_blank" rel="noopener noreferrer" className="hover:text-sun transition-colors">LinkedIn</a>
                  <a href="https://wa.me/6285111045536" target="_blank" rel="noopener noreferrer" className="hover:text-[#25D366] transition-colors">WhatsApp</a>
                  <span className="text-zinc-50/50">Cikarang, Indonesia</span>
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
