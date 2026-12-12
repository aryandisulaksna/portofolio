export type ProjectStatus = "production" | "prototype";

export type Project = {
  slug: string;
  title: string;
  status: ProjectStatus;
  type: string;
  year: string;
  tags: string[];
  metric?: string;
  hosting?: string;
  outcome: string;
  thumbnail: string;
  summary: string;
  description: string;
  problem?: string;
  solution: string;
  myRole: string;
  result?: string;
  highlights: string[];
  images: string[];
  liveUrl?: string;
};

const SHARED_ROLE_ID =
  "Saya memegang tech stack, desain database, alur proses, dan kebutuhan bisnis, serta membangun dengan AI-assisted development. Setiap rilis melalui UAT dan di-deploy di luar jam kerja.";
const SHARED_RESULT_ID =
  "Bagian dari 10 aplikasi produksi yang menggantikan kertas, Excel, dan proses manual.";
const PROTOTYPE_NOTE_ID = "Prototipe. Belum dalam tahap produksi.";

export const projects: Project[] = [
  // ── PRODUCTION (7 cards, 10 apps) ─────────────────────────────────────────
  {
    slug: "vertex-hr",
    title: "Vertex HR",
    status: "production",
    type: "Web Application",
    year: "2024",
    tags: ["Next.js", "React", "Tailwind CSS", "PWA"],
    metric: "150 karyawan aktif",
    hosting: "On-premise",
    outcome: "HRIS untuk 150 karyawan aktif, menggantikan kertas & Excel.",
    thumbnail: "/illustrations/vertex-hr/01-hris-dashboard.svg",
    summary:
      "HRIS yang berevolusi dari portal slip gaji digital; payroll, absensi, cuti, lembur, laporan, audit trail, dan PWA.",
    description:
      "HRIS yang berevolusi dari portal slip gaji digital; mencakup payroll, absensi, cuti, lembur, laporan, audit trail, dan PWA untuk 150 karyawan aktif.",
    problem: "Slip gaji dan data karyawan dikelola lewat kertas dan Excel.",
    solution:
      "Portal HRIS berbasis web & PWA untuk payroll, absensi, cuti, lembur, laporan, dan audit trail.",
    myRole: SHARED_ROLE_ID,
    result: "Menggantikan kertas dan Excel untuk seluruh 150 karyawan aktif.",
    highlights: [
      "PWA Support — install langsung di Android & iOS dari browser.",
      "Manajemen data karyawan, payroll, slip gaji digital, dan riwayat payroll.",
      "Absensi, pengajuan & approval cuti, serta kalkulasi lembur.",
      "Laporan, self-service karyawan, dan audit trail.",
    ],
    images: [
      "/illustrations/vertex-hr/01-hris-dashboard.svg",
      "/illustrations/vertex-hr/02-payroll-slip.svg",
      "/illustrations/vertex-hr/03-attendance-log.svg",
      "/illustrations/vertex-hr/04-leave-approval.svg",
      "/illustrations/vertex-hr/05-pwa-mobile.svg",
    ],
  },
  {
    slug: "vertex-qc",
    title: "VertexQC",
    status: "production",
    type: "Web Application",
    year: "2025",
    tags: ["Next.js", "TypeScript", "RBAC"],
    metric: "10 user (NG Checker)",
    hosting: "Cloud",
    outcome: "4 aplikasi QC digital dari level line hingga manajemen.",
    thumbnail: "/illustrations/vertex-qc/01-incoming-qc.svg",
    summary:
      "Mencakup 4 aplikasi: NG Checker (assembly), Incoming QC, GP12 QC, dan Customer Standby Check.",
    description:
      "Mencakup 4 aplikasi quality control: NG Checker (assembly), Incoming QC, GP12 QC, dan Customer Standby Check. NG Checker digunakan oleh 10 user dari line leader dan admin hingga koordinator produksi dan operations manager.",
    problem: "Proses ini sebelumnya dikelola lewat kertas, Excel, dan cara manual.",
    solution:
      "Empat modul inspeksi kualitas digital dengan RBAC dari level line hingga manajemen.",
    myRole: SHARED_ROLE_ID,
    result: "Pengecekan kualitas digital digunakan dari level line hingga manajemen.",
    highlights: [
      "NG Checker (assembly) — 10 user dari line leader hingga operations manager.",
      "Incoming QC untuk inspeksi material masuk.",
      "GP12 QC dan Customer Standby Check.",
      "RBAC ketat dan audit trail.",
    ],
    images: [
      "/illustrations/vertex-qc/01-incoming-qc.svg",
      "/illustrations/vertex-qc/02-gp12-inspection.svg",
      "/illustrations/vertex-qc/03-rbac-control.svg",
      "/illustrations/vertex-qc/04-defect-analytics.svg",
      "/illustrations/vertex-qc/05-qc-report.svg",
    ],
  },
  {
    slug: "barcode-label-printer",
    title: "QR Label Printer",
    status: "production",
    type: "Desktop Application",
    year: "2023",
    tags: ["Python", "Data Matrix", "Zebra"],
    hosting: "On-premise",
    outcome: "Cetak label barcode finished-goods sesuai standar customer.",
    thumbnail: "/illustrations/barcode-label-printer/01-datamatrix-generator.svg",
    summary:
      "Mencetak label barcode finished-goods yang dikonfigurasi sesuai kebutuhan masing-masing customer.",
    description:
      "Aplikasi desktop untuk mencetak label barcode finished-goods yang dikonfigurasi sesuai kebutuhan masing-masing customer menggunakan printer Zebra.",
    problem: "Proses ini sebelumnya dikelola lewat kertas, Excel, dan cara manual.",
    solution:
      "Aplikasi desktop Python untuk generate dan print label Data Matrix langsung ke printer Zebra.",
    myRole: SHARED_ROLE_ID,
    result: SHARED_RESULT_ID,
    highlights: [
      "Generate Data Matrix sesuai format kebutuhan customer.",
      "Cetak langsung ke printer Zebra.",
      "Batch printing dengan antrian dan log cetak real-time.",
    ],
    images: [
      "/illustrations/barcode-label-printer/01-datamatrix-generator.svg",
      "/illustrations/barcode-label-printer/02-zebra-printer.svg",
      "/illustrations/barcode-label-printer/03-batch-queue.svg",
      "/illustrations/barcode-label-printer/04-database-import.svg",
      "/illustrations/barcode-label-printer/05-print-analytics.svg",
    ],
  },
  {
    slug: "guest-log-app",
    title: "Guest Log App",
    status: "production",
    type: "Desktop Application",
    year: "2024",
    tags: ["Python", "Camera", "Barcode"],
    hosting: "On-premise",
    outcome: "Registrasi tamu digital dengan kamera & scan barcode.",
    thumbnail: "/illustrations/guest-log-app/01-camera-checkin.svg",
    summary: "Registrasi tamu digital berbasis desktop dengan kamera dan barcode.",
    description:
      "Aplikasi desktop untuk registrasi tamu digital menggantikan buku tamu manual dengan foto kamera dan scan barcode.",
    problem: "Proses ini sebelumnya dikelola lewat kertas, Excel, dan cara manual.",
    solution: "Registrasi tamu digital dengan tangkapan kamera dan check-in barcode.",
    myRole: SHARED_ROLE_ID,
    result: SHARED_RESULT_ID,
    highlights: [
      "Foto tamu otomatis via kamera.",
      "Check-in otomatis dengan scan barcode.",
      "Riwayat kunjungan tersimpan di database.",
    ],
    images: [
      "/illustrations/guest-log-app/01-camera-checkin.svg",
      "/illustrations/guest-log-app/02-barcode-scan.svg",
      "/illustrations/guest-log-app/03-guard-seal.svg",
      "/illustrations/guest-log-app/04-visitor-dashboard.svg",
      "/illustrations/guest-log-app/05-security-checkout.svg",
    ],
  },
  {
    slug: "attendance-management",
    title: "Attendance Management",
    status: "production",
    type: "Web Application",
    year: "2024",
    tags: ["Next.js", "TypeScript", "SQL Server"],
    metric: "Rekap < 1 jam",
    hosting: "On-premise",
    outcome: "Tarik data mesin absensi real-time & lapor langsung ke HQ.",
    thumbnail: "/illustrations/attendance-management/01-machine-sync.svg",
    summary:
      "Menarik data real-time dari mesin absensi dan melaporkannya langsung ke HQ.",
    description:
      "Aplikasi manajemen absensi yang menarik data real-time dari mesin absensi dan melaporkannya langsung ke HQ.",
    problem: "Rekap absensi memakan waktu beberapa hari dan jadwal shift dibuat manual.",
    solution: "Penarikan data real-time dari mesin absensi dengan pelaporan langsung ke HQ.",
    myRole: SHARED_ROLE_ID,
    result: "Rekap kini selesai dalam waktu kurang dari satu jam.",
    highlights: [
      "Sinkronisasi real-time dari mesin absensi.",
      "Pelaporan langsung ke HQ.",
      "Memangkas waktu rekap dari beberapa hari menjadi di bawah satu jam.",
    ],
    images: [
      "/illustrations/attendance-management/01-machine-sync.svg",
      "/illustrations/attendance-management/02-hq-reporting.svg",
      "/illustrations/attendance-management/03-shift-schedule.svg",
      "/illustrations/attendance-management/04-recap-speed.svg",
      "/illustrations/attendance-management/05-onpremise-host.svg",
    ],
  },
  {
    slug: "it-operation",
    title: "IT Operation",
    status: "production",
    type: "Web Application",
    year: "2024",
    tags: ["Next.js", "TypeScript", "Vercel", "Supabase"],
    hosting: "Cloud",
    outcome: "Aplikasi operasional IT internal di domain tersendiri.",
    thumbnail: "/illustrations/it-operation/01-ops-dashboard.svg",
    summary: "Aplikasi operasional IT internal yang di-hosting di cloud pada domain tersendiri.",
    description: "Aplikasi operasional IT internal untuk mendukung pengelolaan aktivitas IT sehari-hari.",
    problem: "Proses ini sebelumnya dikelola lewat kertas, Excel, dan cara manual.",
    solution: "Sistem operasional IT internal berbasis web yang di-hosting di cloud.",
    myRole: SHARED_ROLE_ID,
    result: SHARED_RESULT_ID,
    highlights: [
      "Di-hosting di cloud pada domain tersendiri.",
      "Mendukung operasional IT internal harian.",
    ],
    images: [
      "/illustrations/it-operation/01-ops-dashboard.svg",
      "/illustrations/it-operation/02-ticket-queue.svg",
      "/illustrations/it-operation/03-asset-inventory.svg",
      "/illustrations/it-operation/04-sop-knowledge.svg",
      "/illustrations/it-operation/05-cloud-domain.svg",
    ],
  },
  {
    slug: "internal-events",
    title: "Internal Events",
    status: "production",
    type: "Web Application",
    year: "2024",
    tags: ["Next.js", "TypeScript", "Vercel", "Supabase"],
    hosting: "Cloud",
    outcome: "Mengelola penyelenggaraan acara internal perusahaan.",
    thumbnail: "/illustrations/internal-events/01-event-overview.svg",
    summary: "Aplikasi untuk mengelola acara internal perusahaan.",
    description: "Aplikasi internal on-premise untuk mengelola kegiatan dan acara internal perusahaan.",
    problem: "Proses ini sebelumnya dikelola lewat kertas, Excel, dan cara manual.",
    solution: "Platform terpusat untuk mengelola acara internal perusahaan.",
    myRole: SHARED_ROLE_ID,
    result: SHARED_RESULT_ID,
    highlights: [
      "Pengelolaan acara internal perusahaan.",
      "Di-hosting on-premise.",
    ],
    images: [
      "/illustrations/internal-events/01-event-overview.svg",
      "/illustrations/internal-events/02-participant-list.svg",
      "/illustrations/internal-events/03-rundown-schedule.svg",
      "/illustrations/internal-events/04-committee-portal.svg",
      "/illustrations/internal-events/05-event-archive.svg",
    ],
  },

  // ── PROTOTYPE (5 cards, 6 apps) ───────────────────────────────────────────
  {
    slug: "vertex-log",
    title: "VertexLOG",
    status: "prototype",
    type: "Web Application (PWA)",
    year: "2025",
    tags: ["Next.js", "TypeScript", "PWA"],
    outcome: "Warehouse management (WMS) & delivery logistics (DLS) terpadu.",
    thumbnail: "/illustrations/vertex-log/01-wrs-inbound.svg",
    summary:
      "Warehouse management (WMS) dan delivery logistics system (DLS) yang digabung dalam satu aplikasi.",
    description:
      "Prototipe sistem warehouse management (WMS) dan delivery logistics system (DLS) yang digabung dalam satu aplikasi.",
    solution: "Satu aplikasi terpadu untuk alur WMS dan DLS berbasis Next.js, TypeScript, dan PWA.",
    myRole: SHARED_ROLE_ID,
    result: PROTOTYPE_NOTE_ID,
    highlights: [
      "Menggabungkan WMS dan DLS dalam satu aplikasi.",
      "Dibangun dengan Next.js, TypeScript, dan PWA.",
    ],
    images: [
      "/illustrations/vertex-log/01-wrs-inbound.svg",
      "/illustrations/vertex-log/02-dls-outbound.svg",
      "/illustrations/vertex-log/03-unique-qr-label.svg",
      "/illustrations/vertex-log/04-traceability.svg",
      "/illustrations/vertex-log/05-warehouse-dashboard.svg",
    ],
  },
  {
    slug: "vertex-pro",
    title: "VertexPRO",
    status: "prototype",
    type: "Web Application",
    year: "2024",
    tags: ["Python", "Flask"],
    outcome: "Prototipe sistem pengadaan (procurement) berbasis Flask.",
    thumbnail: "/illustrations/vertex-pro/01-demand-to-po.svg",
    summary: "Prototipe sistem manajemen pengadaan (procurement) berbasis Python Flask.",
    description: "Prototipe aplikasi manajemen dokumen pengadaan internal berbasis Python dan Flask.",
    solution: "Sistem pengadaan berbasis web dengan Python dan Flask.",
    myRole: SHARED_ROLE_ID,
    result: PROTOTYPE_NOTE_ID,
    highlights: [
      "Alur dokumen pengadaan (procurement).",
      "Dibangun dengan Python dan Flask.",
    ],
    images: [
      "/illustrations/vertex-pro/01-demand-to-po.svg",
      "/illustrations/vertex-pro/02-outsource-doc.svg",
      "/illustrations/vertex-pro/03-procurement-analytics.svg",
      "/illustrations/vertex-pro/04-excel-import-export.svg",
      "/illustrations/vertex-pro/05-document-tracking.svg",
    ],
  },
  {
    slug: "bom-configuration",
    title: "BOM Configuration",
    status: "prototype",
    type: "Web Application",
    year: "2025",
    tags: ["Next.js", "TypeScript", "Vercel", "Supabase"],
    hosting: "Cloud",
    outcome: "Prototipe konfigurasi bill-of-materials (BOM).",
    thumbnail: "/illustrations/bom-configuration/01-bom-tree.svg",
    summary: "Prototipe aplikasi untuk konfigurasi bill-of-materials (BOM).",
    description: "Prototipe aplikasi untuk mengelola konfigurasi bill-of-materials (BOM).",
    solution: "Konfigurasi struktur bill-of-materials berbasis web.",
    myRole: SHARED_ROLE_ID,
    result: PROTOTYPE_NOTE_ID,
    highlights: ["Pengelolaan konfigurasi bill-of-materials (BOM)."],
    images: [
      "/illustrations/bom-configuration/01-bom-tree.svg",
      "/illustrations/bom-configuration/02-part-master.svg",
      "/illustrations/bom-configuration/03-revision-control.svg",
      "/illustrations/bom-configuration/04-cost-rollup.svg",
      "/illustrations/bom-configuration/05-prototype-status.svg",
    ],
  },
  {
    slug: "vehicle-usage",
    title: "Vehicle Usage",
    status: "prototype",
    type: "Web Application",
    year: "2025",
    tags: ["Next.js", "TypeScript", "Vercel", "Supabase"],
    hosting: "Cloud",
    outcome: "Prototipe pencatatan penggunaan kendaraan operasional.",
    thumbnail: "/illustrations/vehicle-usage/01-fleet-booking.svg",
    summary: "Prototipe aplikasi untuk penggunaan kendaraan operasional perusahaan.",
    description: "Prototipe aplikasi untuk mencatat dan mengatur penggunaan kendaraan operasional internal perusahaan.",
    solution: "Pencatatan penggunaan kendaraan operasional internal berbasis web.",
    myRole: SHARED_ROLE_ID,
    result: PROTOTYPE_NOTE_ID,
    highlights: ["Pengelolaan penggunaan kendaraan operasional perusahaan."],
    images: [
      "/illustrations/vehicle-usage/01-fleet-booking.svg",
      "/illustrations/vehicle-usage/02-trip-log.svg",
      "/illustrations/vehicle-usage/03-approval-flow.svg",
      "/illustrations/vehicle-usage/04-maintenance-alert.svg",
      "/illustrations/vehicle-usage/05-prototype-status.svg",
    ],
  },
  {
    slug: "atk-digital",
    title: "ATK Digital",
    status: "prototype",
    type: "Web Application",
    year: "2025",
    tags: ["Next.js", "TypeScript", "SQL Server"],
    hosting: "On-premise",
    outcome: "Prototipe permintaan alat tulis kantor (ATK) digital.",
    thumbnail: "/illustrations/atk-digital/01-stationery-catalog.svg",
    summary: "Prototipe aplikasi permintaan alat tulis kantor (ATK) secara digital.",
    description: "Prototipe aplikasi untuk menggantikan permintaan alat tulis kantor (ATK) manual menjadi digital.",
    solution: "Sistem permintaan alat tulis kantor digital berbasis web.",
    myRole: SHARED_ROLE_ID,
    result: PROTOTYPE_NOTE_ID,
    highlights: ["Permintaan alat tulis kantor (ATK) secara digital."],
    images: [
      "/illustrations/atk-digital/01-stationery-catalog.svg",
      "/illustrations/atk-digital/02-request-cart.svg",
      "/illustrations/atk-digital/03-ga-approval.svg",
      "/illustrations/atk-digital/04-stock-summary.svg",
      "/illustrations/atk-digital/05-prototype-status.svg",
    ],
  },
];
