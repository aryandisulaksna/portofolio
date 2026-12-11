export type CreativeWork = {
  slug: string;
  title: string;
  category: "Event" | "Design" | "Photography" | "Video" | "Branding";
  year: string;
  tags: string[];
  thumbnail: string;
  summary: string;
  description: string;
  highlights: string[];
  images: string[];
};

export const creativeWorks: CreativeWork[] = [
  {
    slug: "family-gathering",
    title: "Family Gathering Event",
    category: "Event",
    year: "2023",
    tags: ["Event Organizer", "Photography", "Design"],
    thumbnail: "/illustrations/creative/family-gathering.svg",
    summary: "Menjadi PIC family gathering tahunan perusahaan — dari konsep, Key Visual, desain materi, koordinasi EO, hingga dokumentasi hari H.",
    description: "Menjadi PIC family gathering tahunan perusahaan dengan cakupan tugas yang cukup luas. Mulai dari menentukan konsep dan tema acara, membuat Key Visual sebagai acuan desain seluruh materi, berkoordinasi dengan EO untuk eksekusi di lapangan, hingga menangani dokumentasi foto dan video di hari pelaksanaan. Acara dihadiri lebih dari 200 peserta.",
    highlights: [
      "Jadi PIC — koordinasi internal dan eksternal (EO) dari persiapan sampai selesai.",
      "Bikin Key Visual dan materi desain — banner, backdrop, undangan, souvenir.",
      "Ikut nentuin konsep, tema, dan susunan acara.",
      "Briefing dan review eksekusi EO di lapangan.",
      "Dokumentasi foto dan video selama acara.",
      "200+ peserta hadir, acara berjalan lancar.",
    ],
    images: [
      "/illustrations/creative/family-gathering.svg",
    ],
  },
  {
    slug: "teambuilding",
    title: "Teambuilding Program",
    category: "Event",
    year: "2024",
    tags: ["Event", "Photography", "Videography"],
    thumbnail: "/illustrations/creative/teambuilding.svg",
    summary: "Menjadi PIC program teambuilding perusahaan — konsep kegiatan, desain materi, koordinasi EO, dan dokumentasi foto serta video.",
    description: "Menjadi PIC program teambuilding perusahaan dengan tanggung jawab yang serupa dengan family gathering. Mencakup penentuan konsep kegiatan, pembuatan materi desain, koordinasi dengan EO untuk pelaksanaan di lapangan, serta dokumentasi foto dan video untuk keperluan laporan ke manajemen.",
    highlights: [
      "PIC program teambuilding — koordinasi internal dan EO.",
      "Desain materi visual — KV, banner, dan perlengkapan acara.",
      "Ikut menyusun agenda dan konten aktivitas.",
      "Koordinasi dan briefing EO untuk eksekusi lapangan.",
      "Dokumentasi foto dan video seluruh rangkaian kegiatan.",
      "Video highlight untuk laporan ke manajemen.",
    ],
    images: [
      "/illustrations/creative/teambuilding.svg",
    ],
  },
  {
    slug: "poster-design",
    title: "Poster & Desain Grafis",
    category: "Design",
    year: "2022–Now",
    tags: ["Canva", "Photoshop", "Affinity"],
    thumbnail: "/illustrations/creative/poster-design.svg",
    summary: "Menangani kebutuhan desain grafis perusahaan secara rutin — poster hari libur nasional, kalender meja, cover PP, hingga banner acara internal.",
    description: "Menangani kebutuhan desain grafis perusahaan secara rutin. Tahun ini mencakup pembuatan poster untuk seluruh hari libur nasional, desain kalender meja tahunan, cover profile picture untuk akun resmi perusahaan, serta banner untuk berbagai acara internal seperti buka bersama dan event lainnya. Menggunakan Canva untuk kebutuhan yang lebih cepat, dan Photoshop atau Affinity untuk output yang lebih detail.",
    highlights: [
      "Poster hari libur nasional — desain rutin sepanjang tahun untuk semua tanggal merah.",
      "Kalender meja tahunan — layout dan desain kalender untuk kebutuhan internal.",
      "Cover profile picture — desain PP untuk akun resmi perusahaan.",
      "Banner acara internal — buka bersama, anniversary, dan event lainnya.",
      "Tools: Canva untuk kebutuhan cepat, Photoshop & Affinity untuk yang lebih detail.",
    ],
    images: [
      "/illustrations/creative/poster-design.svg",
    ],
  },
  {
    slug: "event-documentation",
    title: "Dokumentasi Event & Foto Produk",
    category: "Photography",
    year: "2022–Now",
    tags: ["Photography", "Lightroom", "Videography"],
    thumbnail: "/illustrations/creative/event-documentation.svg",
    summary: "Dokumentasi foto dan video untuk berbagai event perusahaan — dari rapat besar, kunjungan tamu, hingga momen operasional harian.",
    description: "Menangani dokumentasi visual berbagai kegiatan perusahaan secara rutin. Mulai dari kunjungan tamu penting, event internal, foto produk untuk keperluan presentasi ke customer, hingga dokumentasi proses produksi. Hasil foto diedit dan siap digunakan untuk laporan, presentasi, maupun arsip perusahaan.",
    highlights: [
      "Dokumentasi kunjungan tamu dan delegasi perusahaan.",
      "Foto produk untuk kebutuhan presentasi ke customer.",
      "Dokumentasi proses produksi dan kegiatan operasional.",
      "Editing dan color grading untuk hasil yang konsisten.",
      "Arsip foto terorganisir dan mudah diakses kembali.",
    ],
    images: [
      "/illustrations/creative/event-documentation.svg",
    ],
  },
];
