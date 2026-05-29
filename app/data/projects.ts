export type Project = {
  slug: string;
  title: string;
  type: string;
  year: string;
  tags: string[];
  thumbnail: string;
  summary: string;
  description: string;
  highlights: string[];
  images: string[];
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "vertex-hr",
    title: "Vertex HR",
    type: "Web Application",
    year: "2024",
    tags: ["Next.js", "React", "Tailwind CSS", "PWA"],
    thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    summary: "Sistem HRIS internal berbasis web yang bisa diakses dari mana saja dan diinstal langsung di HP layaknya aplikasi native.",
    description: "Vertex HR adalah sistem HRIS internal yang dirancang agar tim HR dan karyawan bisa bekerja lebih efisien — dari mana saja, kapan saja. Dibangun dengan Next.js, React, dan Tailwind CSS, aplikasi ini hadir sebagai Progressive Web App (PWA) yang bisa diinstal langsung di smartphone tanpa perlu App Store. Mulai dari pengelolaan data karyawan, payroll otomatis, absensi, cuti, lembur, hingga laporan dan audit trail — semua terintegrasi dalam satu platform yang ringan, cepat, dan mudah digunakan.",
    highlights: [
      "PWA Support — install langsung di Android & iOS dari browser, tampil dan terasa seperti aplikasi native tanpa perlu App Store.",
      "Akses dari mana saja — berbasis web, bisa dibuka dari kantor, rumah, atau lapangan selama ada koneksi internet.",
      "Manajemen data karyawan lengkap — profil, jabatan, departemen, status kepegawaian, informasi gaji, dan kontak darurat dalam satu tempat.",
      "Pengumuman, hari libur & notifikasi — informasi penting tersampaikan langsung ke aplikasi, tidak ada yang terlewat.",
      "Manajemen Payroll end-to-end — perhitungan otomatis, slip gaji digital, riwayat payroll, tipe payroll fleksibel, notifikasi email & app, serta fitur download dan cetak slip.",
      "Manajemen Absensi komprehensif — attendance log, import data dari Excel, kalkulasi lembur otomatis, pengajuan & approval cuti, dan overtime management.",
      "Laporan lengkap & exportable — laporan payroll, absensi, cuti, dan lembur yang bisa diakses kapan saja untuk kebutuhan audit dan evaluasi.",
      "Self-service karyawan — setiap karyawan bisa melihat slip gaji, riwayat absensi, saldo cuti, dan data lembur pribadi dengan histori jangka panjang.",
      "Audit trail & session monitoring — setiap perubahan data tercatat, aktivitas user terpantau, keamanan sistem terjaga.",
      "Dashboard interaktif — ringkasan data HR real-time dalam tampilan visual yang informatif untuk pengambilan keputusan yang lebih cepat.",
    ],
    images: [
      "/vertexhr/Screenshot 2026-05-29 095035.png",
      "/vertexhr/Screenshot 2026-05-29 095143.png",
      "/vertexhr/Screenshot 2026-05-29 095204.png",
      "/vertexhr/Screenshot 2026-05-29 095213.png",
      "/vertexhr/Screenshot 2026-05-29 095222.png",
      "/vertexhr/Screenshot 2026-05-29 095235.png",
      "/vertexhr/Screenshot 2026-05-29 095241.png",
      "/vertexhr/Screenshot 2026-05-29 095255.png",
    ],
  },
  {
    slug: "vertex-vault",
    title: "VertexVault",
    type: "Web Application",
    year: "2024",
    tags: ["Python", "Flask", "Enkripsi"],
    thumbnail: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=800&q=80",
    summary: "Sistem penyimpanan dokumen terpusat berbasis Flask dengan enkripsi end-to-end — file hanya bisa dibaca dan diunduh melalui sistem, tidak bisa diakses langsung dari server.",
    description: "VertexVault adalah aplikasi document management system (DMS) internal yang dibangun dengan Python Flask. Semua file yang diunggah dienkripsi sebelum disimpan di server — artinya siapapun yang membuka file langsung dari storage server tidak akan bisa membacanya. Akses, preview, dan unduhan hanya bisa dilakukan melalui sistem VertexVault dengan autentikasi yang valid. Dirancang untuk menjaga kerahasiaan dokumen perusahaan sekaligus memudahkan pengelolaan arsip secara terstruktur.",
    highlights: [
      "Enkripsi end-to-end — setiap file dienkripsi saat upload, tidak bisa dibaca jika diakses langsung dari server tanpa melalui sistem.",
      "Support semua jenis file — dokumen Office (Word, Excel, PowerPoint), PDF, ZIP, gambar, dan format lainnya bisa diunggah dalam satu sistem.",
      "Organisasi otomatis by tanggal — file tersimpan ke dalam folder berdasarkan tahun, bulan, dan tanggal upload secara otomatis.",
      "Badge per folder — setiap folder menampilkan badge jumlah dan jenis dokumen di dalamnya, memudahkan navigasi arsip.",
      "Filter & pencarian — temukan file berdasarkan tanggal, jenis dokumen, tag, atau kata kunci dengan cepat.",
      "Tag item penting — tandai dokumen krusial agar mudah ditemukan kembali tanpa harus menelusuri seluruh arsip.",
      "Download aman — file hanya bisa diunduh melalui sistem setelah autentikasi, bukan langsung dari path server.",
      "Analitik storage — ringkasan jumlah file, total storage yang digunakan, distribusi jenis dokumen, dan statistik upload untuk monitoring kapasitas.",
    ],
    images: [
      "/vertexvault/vv-dashboard.png",
      "/vertexvault/Screenshot 2026-05-29 103837.png",
      "/vertexvault/Screenshot 2026-05-29 103843.png",
      "/vertexvault/Screenshot 2026-05-29 103851.png",
      "/vertexvault/Screenshot 2026-05-29 103902.png",
    ],
  },
  {
    slug: "barcode-label-printer",
    title: "QR Label Printer",
    type: "Desktop Application",
    year: "2023",
    tags: ["Python", "Data Matrix", "Zebra Printer"],
    thumbnail: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    summary: "Aplikasi desktop Python untuk generate dan print label Data Matrix ke printer Zebra — memenuhi requirement barcode customer dengan format konten yang presisi dan terstandarisasi.",
    description: "Aplikasi ini dibangun untuk memenuhi kebutuhan pelabelan produk sebagai supplier — bukan label generik, melainkan Data Matrix dengan struktur konten spesifik yang hanya bisa dibaca oleh aplikasi scanner milik customer. Setiap label memuat data krusial seperti tanggal produksi, kode part, dan informasi tracking yang dibutuhkan untuk penelusuran jika terjadi issue di lapangan. Dicetak langsung ke printer Zebra tanpa logo, sesuai standar label industri yang ditetapkan customer.",
    highlights: [
      "Generate Data Matrix dengan struktur konten custom — format kode disesuaikan persis dengan requirement scanner aplikasi customer.",
      "Data krusial tertanam di setiap label — tanggal produksi, kode part, dan informasi tracking untuk keperluan traceability dan penanganan issue.",
      "Print langsung ke printer Zebra — output label bersih tanpa logo, sesuai standar industri customer.",
      "Custom serial number — penomoran seri fleksibel, bisa diatur prefix, format, dan urutan sesuai kebutuhan per project.",
      "Import database — data part dan produksi bisa diimpor dari file Excel/CSV atau koneksi database langsung, tidak perlu input manual satu per satu.",
      "Batch printing dengan sistem antrian — cetak ratusan label sekaligus saat produksi sedang tinggi, tanpa harus trigger satu per satu.",
      "Export data — riwayat cetak bisa diekspor untuk keperluan dokumentasi, audit, atau pelaporan ke customer.",
      "Log real-time — setiap aktivitas cetak tercatat otomatis lengkap dengan timestamp, operator, dan detail label yang dicetak.",
      "Analisis & statistik — summary cetak hari ini, statistik per project, analisa jam cetak aktif, dan deteksi part yang tidak aktif dalam periode tertentu.",
    ],
    images: [
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    slug: "guest-log-app",
    title: "Guest Log App",
    type: "Desktop Application",
    year: "2024",
    tags: ["Python", "Camera", "Barcode"],
    thumbnail: "https://images.unsplash.com/photo-1560264280-88b68371db39?auto=format&fit=crop&w=800&q=80",
    summary: "Aplikasi manajemen tamu berbasis Python dengan kamera, barcode check-in otomatis, dan guard seal — menggantikan buku tamu manual dengan sistem yang lebih aman dan tertelusuri.",
    description: "Guest Log App dirancang untuk menggantikan proses pencatatan tamu manual yang rentan terhadap data tidak akurat dan celah keamanan. Setiap tamu yang masuk difoto langsung oleh kamera aplikasi, check-in dilakukan otomatis via scan barcode, dan kamera tamu wajib disegel oleh security sebelum proses check-in diizinkan. Seluruh data kunjungan — foto, identitas, keperluan, asal instansi, hingga durasi berada di area perusahaan — tersimpan di database dan bisa diakses kapan saja untuk keperluan audit dan keamanan.",
    highlights: [
      "Foto tamu otomatis via kamera — setiap tamu difoto saat check-in, foto tersimpan bersama data kunjungan di database.",
      "Check-in otomatis dengan barcode — tamu scan barcode identitas, sistem langsung mencatat waktu kedatangan tanpa input manual.",
      "Guard camera seal — kamera tamu wajib disegel oleh security sebelum check-in diproses, mencegah penggunaan kamera di area terlarang.",
      "Check-out oleh security — proses kepulangan tamu dikonfirmasi dan dicatat oleh petugas, memastikan tidak ada tamu yang keluar tanpa tercatat.",
      "Summary real-time — dashboard menampilkan jumlah tamu yang sedang berada di area perusahaan saat ini secara langsung.",
      "Laporan kunjungan lengkap — mencakup durasi kunjungan, keperluan, asal instansi, nama host yang dikunjungi, dan timestamp check-in serta check-out.",
      "Database terpusat — seluruh riwayat kunjungan tersimpan permanen, bisa dicari dan difilter untuk keperluan investigasi atau audit keamanan.",
    ],
    images: [
      "https://images.unsplash.com/photo-1560264280-88b68371db39?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1200&q=80",
    ],
  },
];
