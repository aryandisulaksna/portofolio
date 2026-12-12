"use client";

import { useLanguage } from "../context/LanguageContext";

const PLATFORM_DATA = {
  en: {
    title: "Vertex platform",
    desc: "Architecture of Cloud (Vercel + Supabase) and On-premise applications, including real-time attendance reporting to HQ.",
    cloudTitle: "Cloud (Vercel + Supabase)",
    onPremTitle: "On-premise",
    machines: "Attendance machines",
    hq: "HQ",
    arrowLabel: "real-time report",
    legendProd: "Solid = Production",
    legendProto: "Dashed = Prototype",
    altText:
      "Cloud (Vercel + Supabase) hosts VertexQC, IT Operation, Internal Events, BOM Configuration (prototype), and Vehicle Usage (prototype). On-premise hosts Vertex HR, Attendance Management (SQL Server), QR Label Printer, Guest Log App, and ATK Digital (prototype). Attendance machines send data to Attendance Management, which sends a real-time report to HQ.",
  },
  id: {
    title: "Platform Vertex",
    desc: "Arsitektur aplikasi Cloud (Vercel + Supabase) dan On-premise, termasuk pelaporan absensi real-time ke HQ.",
    cloudTitle: "Cloud (Vercel + Supabase)",
    onPremTitle: "On-premise",
    machines: "Mesin absensi",
    hq: "HQ",
    arrowLabel: "laporan real-time",
    legendProd: "Garis penuh = Produksi",
    legendProto: "Garis putus-putus = Prototipe",
    altText:
      "Cloud (Vercel + Supabase) menjalankan VertexQC, IT Operation, Internal Events, BOM Configuration (prototipe), dan Vehicle Usage (prototipe). On-premise menjalankan Vertex HR, Attendance Management (SQL Server), QR Label Printer, Guest Log App, dan ATK Digital (prototipe). Mesin absensi mengirim data ke Attendance Management, lalu mengirim laporan real-time ke HQ.",
  },
};

const CLOUD_APPS = [
  { name: "VertexQC", proto: false },
  { name: "IT Operation", proto: false },
  { name: "Internal Events", proto: false },
  { name: "BOM Configuration", proto: true },
  { name: "Vehicle Usage", proto: true },
];

const ONPREM_APPS = [
  { name: "Vertex HR", proto: false },
  { name: "Attendance Management (SQL Server)", proto: false },
  { name: "QR Label Printer", proto: false },
  { name: "Guest Log App", proto: false },
  { name: "ATK Digital", proto: true },
];

export default function PlatformDiagram() {
  const { locale } = useLanguage();
  const d = PLATFORM_DATA[locale];

  return (
    <div className="rounded-2xl border border-zinc-950/8 bg-white p-5 shadow-sm">
      <h3 className="text-base font-black text-zinc-950">{d.title}</h3>
      <div className="mt-4 overflow-hidden rounded-xl border border-zinc-950/6 bg-zinc-50 p-3">
        <svg viewBox="0 0 640 310" className="h-auto w-full" role="img" aria-labelledby="plat-title plat-desc">
          <title id="plat-title">{d.title}</title>
          <desc id="plat-desc">{d.desc}</desc>

          {/* Cloud Group */}
          <rect x="16" y="16" width="292" height="205" rx="14" fill="#ffffff" stroke="#0f2e22" strokeWidth="1.5" />
          <text x="32" y="40" fontSize="11" fontWeight="800" fill="#0f2e22">
            {d.cloudTitle}
          </text>
          {CLOUD_APPS.map((app, i) => (
            <g key={app.name} transform={`translate(32, ${54 + i * 31})`}>
              <rect
                width="260"
                height="24"
                rx="6"
                fill={app.proto ? "#f8fafc" : "#fefce8"}
                stroke={app.proto ? "#94a3b8" : "#0f2e22"}
                strokeWidth="1.2"
                strokeDasharray={app.proto ? "4 3" : undefined}
              />
              <text x="12" y="16" fontSize="11" fontWeight="700" fill={app.proto ? "#64748b" : "#0f2e22"}>
                {app.name}
              </text>
            </g>
          ))}

          {/* On-premise Group */}
          <rect x="332" y="16" width="292" height="205" rx="14" fill="#ffffff" stroke="#0f2e22" strokeWidth="1.5" />
          <text x="348" y="40" fontSize="11" fontWeight="800" fill="#0f2e22">
            {d.onPremTitle}
          </text>
          {ONPREM_APPS.map((app, i) => (
            <g key={app.name} transform={`translate(348, ${54 + i * 31})`}>
              <rect
                width="260"
                height="24"
                rx="6"
                fill={app.proto ? "#f8fafc" : "#fefce8"}
                stroke={app.proto ? "#94a3b8" : "#0f2e22"}
                strokeWidth="1.2"
                strokeDasharray={app.proto ? "4 3" : undefined}
              />
              <text x="12" y="16" fontSize="11" fontWeight="700" fill={app.proto ? "#64748b" : "#0f2e22"}>
                {app.name}
              </text>
            </g>
          ))}

          {/* Attendance machines -> Attendance Management -> HQ */}
          <rect x="16" y="242" width="150" height="36" rx="8" fill="#0f2e22" />
          <text x="91" y="264" textAnchor="middle" fontSize="11" fontWeight="700" fill="#facc15">
            {d.machines}
          </text>
          <line x1="166" y1="260" x2="236" y2="260" stroke="#0f2e22" strokeWidth="2" />
          <rect x="236" y="242" width="176" height="36" rx="8" fill="#fef9c3" stroke="#0f2e22" strokeWidth="1.5" />
          <text x="324" y="264" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f2e22">
            Attendance Management
          </text>
          <line x1="412" y1="260" x2="530" y2="260" stroke="#0f2e22" strokeWidth="2" />
          <text x="471" y="252" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0f2e22">
            {d.arrowLabel}
          </text>
          <rect x="530" y="242" width="94" height="36" rx="8" fill="#0f2e22" />
          <text x="577" y="264" textAnchor="middle" fontSize="12" fontWeight="800" fill="#facc15">
            {d.hq}
          </text>

          {/* Legend */}
          <text x="16" y="300" fontSize="10" fontWeight="700" fill="#475569">
            {d.legendProd} · {d.legendProto}
          </text>
        </svg>
      </div>
      <p className="mt-3 text-xs leading-5 text-zinc-500">{d.altText}</p>
    </div>
  );
}
