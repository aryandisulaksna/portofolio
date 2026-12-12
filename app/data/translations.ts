import type { Locale } from "../context/LanguageContext";

export const translations = {
  id: {
    nav: [
      { id: "profil", label: "Profil" },
      { id: "keahlian", label: "Keahlian" },
      { id: "portofolio", label: "Portofolio" },
      { id: "creative", label: "Creative" },
      { id: "pengalaman", label: "Pengalaman" },
      { id: "kontak", label: "Kontak" },
    ],
    navCta: "Hubungi Saya",
    hero: {
      badge: "Tersedia untuk proyek baru & kolaborasi",
      titleStart: "IT Engineer yang juga",
      titleHighlight: "membangun sistemnya.",
      subtitle:
        "Dari infrastruktur jaringan, server & VMware, hingga merancang dan mengembangkan aplikasi web internal berbasis Next.js dan Python.",
      ctaPrimary: "Lihat Portofolio",
      ctaSecondary: "Hubungi Saya",
      stats: [
        { value: "4+", label: "Tahun Pengalaman IT" },
        { value: "8+", label: "Aplikasi Internal" },
        { value: "100%", label: "End-to-End Delivery" },
      ],
    },
    profile: {
      kicker: "Profil",
      titleStart: "IT Specialist yang juga bisa",
      titleHighlight: "develop dan berkreasi.",
      p1: "Saya Aryandi Sulaksana — seorang IT Engineer yang terbiasa menangani operasional infrastruktur perusahaan sehari-hari, mulai dari jaringan MikroTik, server Windows, virtualisasi VMware, hingga sistem CCTV dan IP-PABX.",
      p2: "Di luar tugas operasional, saya aktif merancang dan membangun aplikasi internal perusahaan (HRIS, Document Management, Warehouse, Quality Control, hingga Equipment Inspection) untuk menggantikan proses manual menjadi sistem digital yang terukur.",
      highlights: [
        "Infrastruktur Jaringan & Server",
        "Pengembangan Web & PWA Internal",
        "Otomasi & Integrasi Hardware",
        "Desain Grafis, Foto & Video",
      ],
    },
    services: {
      kicker: "Keahlian",
      titleStart: "Apa yang bisa saya",
      titleHighlight: "kerjakan",
      items: [
        {
          title: "Network Infrastructure",
          body: "Membangun, mengelola, dan memantau infrastruktur jaringan perusahaan — router, switch, wireless, hingga troubleshooting koneksi end-to-end.",
        },
        {
          title: "Web, SaaS & Aplikasi Internal",
          body: "Membangun landing page, SaaS, dan aplikasi internal dengan Next.js, Node.js, Python, PHP, dan MySQL. Dari ide sampai deploy.",
        },
        {
          title: "IT Support & Helpdesk",
          body: "Technical support end user, troubleshooting software & hardware, instalasi OS dan aplikasi, serta training penggunaan sistem.",
        },
        {
          title: "Server, NAS & VMware",
          body: "Maintenance server, pengelolaan NAS, backup data, administrasi Windows Server, SQL Server, dan virtualisasi VMware vSphere.",
        },
      ],
    },
    tools: {
      kicker: "Tools",
      titleStart: "Platform yang",
      titleHighlight: "sering saya pakai",
      hintMobile: "Tap logo untuk lihat warna aslinya.",
      hintDesktop: "Hover untuk lihat warna aslinya.",
    },
    portfolio: {
      kicker: "Portofolio",
      titleStart: "Hasil kerja yang",
      titleHighlight: "bisa dilihat",
    },
    creative: {
      kicker: "Creative Work",
      titleStart: "Di luar IT, saya juga",
      titleHighlight: "berkreasi",
      subtitle:
        "Event organizer, desain grafis, fotografi, dan videografi — sisi kreatif yang melengkapi kemampuan teknis.",
      footnote: "* Identitas klien disamarkan untuk menjaga kerahasiaan.",
    },
    experience: {
      kicker: "Pengalaman",
      titleStart: "Rekam jejak",
      titleHighlight: "profesional",
      educationKicker: "Pendidikan",
    },
    contact: {
      kicker: "Kontak",
      titleStart: "Mari berdiskusi",
      titleHighlight: "proyek Anda",
      subtitle:
        "Terbuka untuk peluang kerja baru, kolaborasi, atau diskusi teknis. Respons biasanya dalam 24 jam.",
      chatWhatsapp: "Chat WhatsApp",
      form: {
        nameLabel: "Nama",
        namePlaceholder: "Nama lengkap Anda",
        emailLabel: "Email",
        emailPlaceholder: "nama@perusahaan.com",
        subjectLabel: "Subjek",
        subjectPlaceholder: "Diskusi proyek / peluang kerja",
        messageLabel: "Pesan",
        messagePlaceholder: "Ceritakan kebutuhan atau pertanyaan Anda...",
        submit: "Kirim Pesan",
        sending: "Mengirim...",
        success: "Pesan berhasil dikirim! Terima kasih sudah menghubungi.",
        error: "Gagal mengirim pesan. Silakan coba lagi atau hubungi via WhatsApp.",
      },
    },
    footer: {
      tagline: "IT Engineer & Fullstack Developer — membangun infrastruktur yang andal dan aplikasi internal yang berdampak.",
      navTitle: "Navigasi",
      contactTitle: "Kontak",
      copyright: "© 2026 Aryandi Sulaksana — IT Specialist Portfolio. All rights reserved.",
    },
    whatsapp: {
      tooltip: "Chat via WhatsApp",
      ariaLabel: "Chat via WhatsApp",
      message: "Halo Aryandi, saya tertarik untuk berdiskusi lebih lanjut.",
    },
    detail: {
      backToPortfolio: "Kembali ke Portofolio",
      backToCreative: "Kembali ke Creative Work",
      summary: "Ringkasan",
      description: "Tentang Proyek",
      highlights: "Fitur & Pencapaian Utama",
      gallery: "Galeri",
      liveDemo: "Lihat Live Demo",
      year: "Tahun",
      category: "Kategori",
      type: "Tipe",
    },
  },
  en: {
    nav: [
      { id: "profil", label: "Profile" },
      { id: "keahlian", label: "Skills" },
      { id: "portofolio", label: "Portfolio" },
      { id: "creative", label: "Creative" },
      { id: "pengalaman", label: "Experience" },
      { id: "kontak", label: "Contact" },
    ],
    navCta: "Contact Me",
    hero: {
      badge: "Available for new projects & collaboration",
      titleStart: "IT Engineer who also",
      titleHighlight: "builds the systems.",
      subtitle:
        "From network infrastructure, servers & VMware, to designing and developing internal web applications powered by Next.js and Python.",
      ctaPrimary: "View Portfolio",
      ctaSecondary: "Contact Me",
      stats: [
        { value: "4+", label: "Years IT Experience" },
        { value: "8+", label: "Internal Apps" },
        { value: "100%", label: "End-to-End Delivery" },
      ],
    },
    profile: {
      kicker: "Profile",
      titleStart: "IT Specialist who can also",
      titleHighlight: "develop and create.",
      p1: "I am Aryandi Sulaksana — an IT Engineer experienced in managing daily enterprise infrastructure operations, from MikroTik networking, Windows servers, and VMware virtualization to CCTV and IP-PABX systems.",
      p2: "Beyond daily operations, I actively design and build internal company applications (HRIS, Document Management, Warehouse, Quality Control, and Equipment Inspection) to replace manual workflows with measurable digital systems.",
      highlights: [
        "Network & Server Infrastructure",
        "Internal Web & PWA Development",
        "Automation & Hardware Integration",
        "Graphic Design, Photo & Video",
      ],
    },
    services: {
      kicker: "Skills",
      titleStart: "What I can",
      titleHighlight: "deliver",
      items: [
        {
          title: "Network Infrastructure",
          body: "Building, managing, and monitoring company network infrastructure — routers, switches, wireless, and end-to-end connectivity troubleshooting.",
        },
        {
          title: "Web, SaaS & Internal Apps",
          body: "Building landing pages, SaaS, and internal applications with Next.js, Node.js, Python, PHP, and MySQL. From idea to deployment.",
        },
        {
          title: "IT Support & Helpdesk",
          body: "End-user technical support, software & hardware troubleshooting, OS and application installation, and system usage training.",
        },
        {
          title: "Server, NAS & VMware",
          body: "Server maintenance, NAS management, data backup, Windows Server administration, SQL Server, and VMware vSphere virtualization.",
        },
      ],
    },
    tools: {
      kicker: "Tools",
      titleStart: "Platforms I",
      titleHighlight: "frequently use",
      hintMobile: "Tap logo to see original colors.",
      hintDesktop: "Hover to see original colors.",
    },
    portfolio: {
      kicker: "Portfolio",
      titleStart: "Work you can",
      titleHighlight: "explore",
    },
    creative: {
      kicker: "Creative Work",
      titleStart: "Outside IT, I also",
      titleHighlight: "create",
      subtitle:
        "Event organizing, graphic design, photography, and videography — a creative side that complements technical skills.",
      footnote: "* Client identities are anonymized to maintain confidentiality.",
    },
    experience: {
      kicker: "Experience",
      titleStart: "Professional",
      titleHighlight: "track record",
      educationKicker: "Education",
    },
    contact: {
      kicker: "Contact",
      titleStart: "Let's discuss",
      titleHighlight: "your project",
      subtitle:
        "Open to new job opportunities, collaborations, or technical discussions. Usually responds within 24 hours.",
      chatWhatsapp: "Chat on WhatsApp",
      form: {
        nameLabel: "Name",
        namePlaceholder: "Your full name",
        emailLabel: "Email",
        emailPlaceholder: "name@company.com",
        subjectLabel: "Subject",
        subjectPlaceholder: "Project discussion / job opportunity",
        messageLabel: "Message",
        messagePlaceholder: "Tell me about your needs or questions...",
        submit: "Send Message",
        sending: "Sending...",
        success: "Message sent successfully! Thank you for reaching out.",
        error: "Failed to send message. Please try again or reach out via WhatsApp.",
      },
    },
    footer: {
      tagline: "IT Engineer & Fullstack Developer — building reliable infrastructure and impactful internal applications.",
      navTitle: "Navigation",
      contactTitle: "Contact",
      copyright: "© 2026 Aryandi Sulaksana — IT Specialist Portfolio. All rights reserved.",
    },
    whatsapp: {
      tooltip: "Chat via WhatsApp",
      ariaLabel: "Chat via WhatsApp",
      message: "Hello Aryandi, I would like to discuss further.",
    },
    detail: {
      backToPortfolio: "Back to Portfolio",
      backToCreative: "Back to Creative Work",
      summary: "Summary",
      description: "About the Project",
      highlights: "Key Features & Highlights",
      gallery: "Gallery",
      liveDemo: "View Live Demo",
      year: "Year",
      category: "Category",
      type: "Type",
    },
  },
} as const;

export function getT(locale: Locale) {
  return translations[locale];
}
