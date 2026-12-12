"use client";

import { useLanguage } from "../context/LanguageContext";

const NETWORK_DATA = {
  en: {
    title: "From VPN to private fiber optic",
    desc: "Comparison of Site A and Site B (2 km apart) before over internet VPN and after using a private fiber-optic link.",
    beforeLabel: "Before (Internet VPN, dashed)",
    afterLabel: "After (Private fiber optic)",
    siteA: "Site A",
    siteB: "Site B",
    distance: "2 km apart",
    internet: "Internet",
    vpnLabel: "VPN over Internet (2 separate subscriptions)",
    fiberLabel: "Private fiber optic (shared from Site A, no separate ISP at Site B)",
    caption: "Faster and more stable, and no separate internet subscription at the second site.",
    altText:
      "Before: Site A and Site B (2 km apart) connected through the internet over a VPN, each with its own internet subscription. After: a private fiber-optic link connects Site A and Site B directly, with Site B sharing Site A's internet connection.",
  },
  id: {
    title: "Dari VPN ke fiber optic privat",
    desc: "Perbandingan koneksi Site A dan Site B (berjarak 2 km) sebelum menggunakan VPN internet dan sesudah menggunakan fiber optic privat.",
    beforeLabel: "Sebelum (VPN Internet, garis putus-putus)",
    afterLabel: "Sesudah (Fiber optic privat)",
    siteA: "Site A",
    siteB: "Site B",
    distance: "Jarak 2 km",
    internet: "Internet",
    vpnLabel: "VPN lewat Internet (2 langganan terpisah)",
    fiberLabel: "Fiber optic privat (berbagi koneksi dari Site A, tanpa ISP terpisah di Site B)",
    caption: "Lebih cepat, lebih stabil, dan tanpa langganan internet terpisah di lokasi kedua.",
    altText:
      "Sebelum: Site A dan Site B (berjarak 2 km) terhubung melalui internet lewat VPN dengan masing-masing langganan internet. Sesudah: jalur fiber optic privat menghubungkan Site A dan Site B langsung, sehingga Site B berbagi koneksi dari Site A.",
  },
};

export default function NetworkDiagram() {
  const { locale } = useLanguage();
  const d = NETWORK_DATA[locale];

  return (
    <div className="rounded-2xl border border-zinc-950/8 bg-white p-5 shadow-sm">
      <h3 className="text-base font-black text-zinc-950">{d.title}</h3>
      <div className="mt-4 overflow-hidden rounded-xl border border-zinc-950/6 bg-zinc-50 p-3">
        <svg viewBox="0 0 640 280" className="h-auto w-full" role="img" aria-labelledby="net-title net-desc">
          <title id="net-title">{d.title}</title>
          <desc id="net-desc">{d.desc}</desc>

          {/* Before: Muted dashed */}
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#64748b">
            {d.beforeLabel}
          </text>
          <rect x="24" y="42" width="120" height="54" rx="10" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
          <text x="84" y="74" textAnchor="middle" fontSize="13" fontWeight="800" fill="#475569">
            {d.siteA}
          </text>

          <rect x="260" y="42" width="120" height="54" rx="27" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="320" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill="#64748b">
            {d.internet}
          </text>

          <rect x="496" y="42" width="120" height="54" rx="10" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
          <text x="556" y="74" textAnchor="middle" fontSize="13" fontWeight="800" fill="#475569">
            {d.siteB}
          </text>

          <line x1="144" y1="69" x2="260" y2="69" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 5" />
          <line x1="380" y1="69" x2="496" y2="69" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 5" />
          <text x="320" y="114" textAnchor="middle" fontSize="10" fill="#64748b">
            {d.vpnLabel}
          </text>

          <line x1="16" y1="136" x2="624" y2="136" stroke="#e2e8f0" strokeWidth="1" />

          {/* After: Accent solid */}
          <text x="16" y="160" fontSize="11" fontWeight="800" fill="#0f2e22">
            {d.afterLabel}
          </text>
          <rect x="24" y="178" width="130" height="58" rx="12" fill="#0f2e22" />
          <text x="89" y="212" textAnchor="middle" fontSize="14" fontWeight="800" fill="#facc15">
            {d.siteA}
          </text>

          <rect x="486" y="178" width="130" height="58" rx="12" fill="#0f2e22" />
          <text x="551" y="212" textAnchor="middle" fontSize="14" fontWeight="800" fill="#facc15">
            {d.siteB}
          </text>

          <line x1="154" y1="207" x2="486" y2="207" stroke="#eab308" strokeWidth="4" />
          <rect x="275" y="193" width="90" height="26" rx="13" fill="#fef9c3" stroke="#eab308" strokeWidth="1.5" />
          <text x="320" y="210" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f2e22">
            {d.distance}
          </text>
          <text x="320" y="258" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f2e22">
            {d.fiberLabel}
          </text>
        </svg>
      </div>
      <p className="mt-3 text-xs font-bold text-forest">{d.caption}</p>
      <p className="mt-1 text-xs leading-5 text-zinc-500">{d.altText}</p>
    </div>
  );
}
