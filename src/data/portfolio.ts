import { AtSign, Bot, Code2, Cpu, Database, Globe2, Mail, MessageCircle, Server, ShieldCheck, Smartphone } from "lucide-react"
import type {
  Certificate,
  NavItem,
  Profile,
  Project,
  Social,
  TabEntry,
  TechStackGroup,
  TimelineEntry,
} from "./types"

// Form IDs are public. Keep the portfolio form working in deployments without an env override.
const configuredFormEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() || "https://formspree.io/f/mpqgyevk"
const formEndpoint = /^https:\/\/formspree\.io\/f\/[A-Za-z0-9_-]+$/.test(configuredFormEndpoint)
  ? configuredFormEndpoint
  : ""

const profile: Profile = {
  name: "Tego Saputra",
  role: "Full-Stack Web Developer & Software Engineer",
  email: "tegosaputra02@gmail.com",
  status: "Available for Projects & Opportunities",
  tagline:
    "Turning complex requirements into clear, maintainable software — backed by 6 deployed applications and 3 registered software copyrights (HKI).",
  photo: "/assets/profile-tego.jpeg",
  cv: "/assets/tego-saputra-cv.pdf?v=20261207-team-template-v4",
  formspreeEndpoint: formEndpoint,
}

const githubUsername = "tegosaputra"
const githubUrl = `https://github.com/${githubUsername}`
const instagramUsername = "tegosptraa_"

const socials: Social[] = [
  { label: "GitHub", handle: githubUsername, href: githubUrl, icon: Code2 },
  {
    label: "WhatsApp",
    handle: "+62 852-1321-4795",
    href: "https://wa.me/6285213214795",
    icon: MessageCircle,
  },
  {
    label: "LinkedIn",
    handle: "Tego Saputra",
    href: "https://www.linkedin.com/in/tego-saputra-893782383/",
    icon: Globe2,
  },
  {
    label: "Instagram",
    handle: `@${instagramUsername}`,
    href: `https://www.instagram.com/${instagramUsername}/`,
    icon: AtSign,
  },
  { label: "Email", href: "mailto:tegosaputra02@gmail.com", icon: Mail },
]

const timeline: TimelineEntry[] = [
  {
    type: "education",
    institution: "Politeknik Negeri Lampung",
    program: "D3 Manajemen Informatika",
    period: "2024 – Present",
    description:
      "Focused on software engineering, data systems, and building practical end-to-end digital applications.",
  },
  {
    type: "experience",
    institution: "Personal & Campus Full-Stack Systems",
    program: "6 Web Apps & 3 HKI",
    period: "2025 – 2026",
    description:
      "Designed, engineered, and delivered 6 production applications from system architecture to live deployment, including 3 registered software copyrights (HKI).",
  },
]

const projects: Project[] = [
  {
    slug: "absenapel",
    name: "ABSENAPEL",
    subtitle: "Smart Attendance",
    roleBadge: "Full-Stack Developer · HKI #001678309",
    impactSummary:
      "Academic roll-call attendance platform with location-verified check-ins, live photo proof, and real-time administrative reporting — registered under HKI #001678309.",
    highlights: [
      "Automated location-radius verification on every student check-in",
      "Live camera proof and structured digital leave approval workflow",
      "Real-time administrative dashboard for schedules, zones, and reports",
    ],
    summary:
      "Digital roll-call attendance web application with GPS radius verification, live camera capture, leave management, and admin analytics.",
    note: "Tego Saputra tercatat sebagai pencipta bersama SMART ATTENDANCE (No. 001678309, permohonan EC002026256833 tanggal 3 Desember 2026). Surat pencatatan tersedia di bagian Certificates. Demo Netlify mungkin membutuhkan beberapa detik saat cold-start.",
    screenshot: "/assets/project-absenapel.png",
    screenshotSize: { width: 1918, height: 943 },
    visual: {
      eyebrow: "Attendance Flow",
      lines: ["GPS radius check", "Selfie proof", "Admin recap"],
    },
    description:
      "ABSENAPEL adalah sistem presensi apel digital berbasis web untuk lingkungan akademik. Mahasiswa melakukan absensi dengan validasi radius GPS dan foto selfie langsung, sementara admin mengelola jadwal, lokasi titik apel, serta rekap data secara real-time. Tercatat dengan judul SMART ATTENDANCE: Sistem Informasi Presensi Apel Mahasiswa dengan Validasi Lokasi GPS dan Dokumentasi Swafoto, No. 001678309, dengan Tego Saputra sebagai salah satu pencipta.",
    features: [
      "Validasi radius GPS otomatis saat absen",
      "Selfie kamera langsung sebagai bukti kehadiran",
      "Pengajuan dan persetujuan izin mahasiswa",
      "Dashboard admin untuk jadwal, lokasi titik, dan rekap",
      "Riwayat presensi per mahasiswa",
    ],
    caseStudy: [
      {
        label: "Problem",
        value:
          "Presensi apel manual rawan titip absen dan menyulitkan rekap kehadiran karena data lokasi dan bukti hadir tidak terpusat.",
      },
      {
        label: "Solution",
        value:
          "Membangun alur absensi dengan verifikasi radius GPS dan tangkapan kamera langsung. Seluruh data tervalidasi masuk ke dashboard terpusat untuk audit admin.",
      },
      {
        label: "Role",
        value:
          "Merancang alur produk, membangun frontend React, backend Express, otentikasi JWT, skema Prisma, dan database PostgreSQL.",
      },
      {
        label: "Impact",
        value:
          "Meningkatkan akurasi kehadiran mahasiswa dan memangkas waktu rekap presensi admin secara signifikan.",
      },
    ],
    tech: [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Node.js",
      "Express",
      "Prisma ORM",
      "PostgreSQL",
      "Supabase",
      "JWT",
      "Bcrypt",
    ],
    metrics: [
      { label: "Core Features", value: "5+" },
      { label: "Tech Stack", value: "Full-Stack" },
      { label: "Role", value: "Full-Stack Developer" },
    ],
    challenges: [
      "Mencegah manipulasi lokasi GPS dari browser atau perangkat mahasiswa",
      "Mengoptimalkan kompresi foto selfie agar hemat bandwidth dan cepat tersimpan",
      "Sinkronisasi status dan jadwal titik apel secara akurat dan real-time",
    ],
    learnings: [
      "Merancang arsitektur aplikasi yang seimbang antara kemudahan user dan ketegasan validasi",
      "Penerapan otentikasi JWT dan otorisasi role (mahasiswa vs admin) di Express",
      "Manajemen skema database dan relasi data menggunakan Prisma ORM",
    ],
    hki: {
      number: "001678309",
      applicationNumber: "EC002026256833",
      issuedAt: "3 Desember 2026",
      title: "SMART ATTENDANCE: Sistem Informasi Presensi Apel Mahasiswa dengan Validasi Lokasi GPS dan Dokumentasi Swafoto",
      role: "Pencipta bersama",
      file: "/assets/hki-smart-attendance.pdf",
    },
    live: "https://projekmandiri.netlify.app",
    repo: `${githubUrl}/ABSENAPEL`,
  },
  {
    slug: "carimakan",
    name: "CARIMAKAN",
    subtitle: "Local Food Ordering",
    roleBadge: "Full-Stack Developer",
    impactSummary:
      "Distinctive local food ordering platform covering the full commerce journey — from menu discovery and validated checkout to live order management.",
    highlights: [
      "Searchable menu catalog with curated recommendations and customer reviews",
      "Seamless shopping cart, validated checkout, order history, and favorites",
      "Merchant dashboard for menu, category, and live order fulfillment",
    ],
    summary:
      "Retro-styled local food ordering web application featuring persistent cart, checkout validation, reviews, and an order management dashboard.",
    note: "Demo Netlify mungkin membutuhkan beberapa detik saat cold-start.",
    screenshot: "/assets/project-carimakan.png",
    screenshotSize: { width: 1918, height: 946 },
    visual: {
      eyebrow: "Ordering Flow",
      lines: ["Menu catalog", "Cart checkout", "Admin orders"],
    },
    description:
      "CARIMAKAN adalah platform pemesanan makanan lokal dengan konsep visual retro yang unik. Pengguna dapat menjelajahi menu, mengelola keranjang, melakukan checkout, melihat riwayat pesanan, memberi ulasan, sementara pengelola resto mengatur menu dan status pesanan via panel admin.",
    features: [
      "Katalog dan pencarian menu dengan filter rekomendasi",
      "Alur keranjang dan checkout yang mulus",
      "Riwayat pesanan dan daftar menu favorit",
      "Sistem rating dan ulasan dari pembeli",
      "Panel admin untuk pengelolaan menu, kategori, dan pesanan",
    ],
    caseStudy: [
      {
        label: "Problem",
        value:
          "Pemesanan kuliner lokal sering kali minim identitas visual yang khas dan proses checkout yang membingungkan bagi pembeli pemula.",
      },
      {
        label: "Solution",
        value:
          "Menghadirkan pengalaman belanja yang fun bertema retro dengan alur keranjang belanja yang intuitif, didukung panel admin untuk pembaruan menu dan status pesanan.",
      },
      {
        label: "Role",
        value:
          "Mengembangkan UI/UX retro dengan React & Tailwind, mengelola client state belanja, serta membangun REST API dan skema database.",
      },
      {
        label: "Impact",
        value:
          "Menghadirkan prototipe e-commerce kuliner yang interaktif dan siap pakai, dari pencarian menu hingga manajemen pesanan selesai.",
      },
    ],
    tech: [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "GSAP",
      "Lenis",
      "Node.js",
      "Express",
      "Prisma ORM",
      "PostgreSQL",
      "Supabase",
      "JWT",
      "Bcrypt",
      "Zod",
    ],
    metrics: [
      { label: "Core Features", value: "8+" },
      { label: "Tech Stack", value: "Full-Stack" },
      { label: "Role", value: "Solo Dev" },
    ],
    challenges: [
      "Menjaga konsistensi dan persistensi keranjang belanja saat user berpindah halaman",
      "Mendesain tampilan retro yang unik tanpa mengorbankan kecepatan loading dan aksesibilitas mobile",
      "Validasi skema request checkout secara menyeluruh menggunakan Zod di client dan server",
    ],
    learnings: [
      "Merancang alur e-commerce yang ramah pengguna dari discovery hingga order confirmation",
      "Penerapan validasi skema runtime dengan Zod untuk mencegah payload error",
      "Eksplorasi estetika retro modern menggunakan CSS modular dan animasi ringan",
    ],
    live: "https://carimakan2.netlify.app",
    repo: `${githubUrl}/CARIMAKAN`,
  },
  {
    slug: "photobooth",
    name: "POINTER PHOTOBOOTH",
    subtitle: "Interactive Photo Kiosk",
    roleBadge: "Solo Creator · HKI #001684039",
    impactSummary:
      "Self-service browser photobooth kiosk with 28 active frames, timed sessions, per-slot retakes, studio-grade 4R printing, and private QR sharing — HKI #001684039.",
    highlights: [
      "Operator PIN authorization with an automated 6-minute live session timer",
      "28 active frames across 7 categories with full-resolution client-side compositing",
      "Per-slot retake, external camera & 4R print integration, and private QR sharing",
    ],
    summary: "Web-based photobooth kiosk system for events, expos, weddings, and commercial venues — registered under HKI #001684039.",
    description:
      "POINTER PHOTOBOOTH adalah aplikasi web photobooth kiosk yang dijalankan sebagai 1 proyek terpadu (Next.js 16 + Express 5 API). Tamu dapat memilih dari 28 frame aktif (1–8 slot), berpose dengan live framing overlay atau DSLR Bridge dalam sesi otomatis 6 menit, mengulang foto khusus per slot, menyesuaikan warna, mencetak 4R (300 DPI) via Print Bridge, serta mengunduh hasil lewat QR bertoken privat. Tercatat resmi pada HKI Kementerian Hukum RI (DJKI) No. 001684039 atas nama Tego Saputra sebagai Pencipta & Pemegang Hak Cipta tunggal.",
    note: "Tercatat resmi pada HKI DJKI Kementerian Hukum RI No. 001684039 (Permohonan EC002026262450, 8 Desember 2026) atas nama Tego Saputra sebagai Pencipta & Pemegang Hak Cipta tunggal. Surat pencatatan tersedia di tombol Surat HKI maupun bagian Certificates. Membutuhkan izin akses kamera browser untuk mencoba sesi foto.",
    screenshot: "/assets/project-photobooth.png",
    screenshotSize: { width: 1440, height: 720 },
    visual: { eyebrow: "Photo kiosk", lines: ["28 frames · 6-min timer", "DSLR & 4R Print Bridge", "HKI #001684039"] },
    features: [
      "Otorisasi sesi operator dengan PIN keypad sentuh dan timer otomatis 6 menit lengkap dengan countdown live",
      "Katalog 28 frame aktif lintas 7 kategori (Aesthetic, Basic, Creative, Cute, Event, Party, Vintage) untuk 1–8 slot pose",
      "Kamera kiosk dengan live framing overlay, dukungan multi-kamera/mirror, DSLR Bridge auto-connect (iPad + DSLR + Laptop), serta retake parsial per kolom",
      "Compositing 1:1 Native HD langsung di browser hingga 4800×7200 px tanpa resampling blur, panel edit warna, dan animasi printer top-down",
      "Cetak tetap 4R (300 DPI) termasuk strip kembar via Print Bridge dan cloud share QR dengan guest access token terenkripsi & retensi otomatis",
    ],
    metrics: [
      { label: "Active Frames", value: "28" },
      { label: "Print Output", value: "300 DPI" },
      { label: "Session Timer", value: "6 Min" },
      { label: "HKI DJKI", value: "#001684039" },
    ],
    caseStudy: [
      {
        label: "Problem",
        value:
          "Photobooth event konvensional umumnya membutuhkan software desktop berlisensi mahal dan operator manual untuk mengulang pose tertentu, mengatur layout cetak 4R, serta membagikan file digital ke tamu satu per satu.",
      },
      {
        label: "Solution",
        value:
          "Membangun kiosk web swalayan dengan compositing HTML5 Canvas 1:1 Native HD di browser, timer sesi 6 menit, fitur retake spesifik per kolom, integrasi DSLR & Print Bridge 4R (300 DPI), serta distribusi QR bertoken privat.",
      },
      {
        label: "Role",
        value:
          "Merancang identitas visual kiosk biru elektrik-lime (#0038FF & #CCFF00), membangun seluruh alur kamera & canvas compositing di Next.js 16 + React 19, backend Express 5 + Prisma 5 + Supabase PostgreSQL + B2/R2, hingga pencatatan HKI tunggal.",
      },
      {
        label: "Outcome",
        value:
          "Menghasilkan sistem photobooth siap produksi untuk event & komersial dengan 28 frame aktif, bebas beban pemrosesan gambar di server, dan diakui resmi melalui pencatatan HKI DJKI No. 001684039.",
      },
      {
        label: "Architecture",
        value:
          "Satu proyek terpadu di Vercel: Next.js 16 (Turbopack) + React 19 melakukan compositing hingga 4800×7200 px di klien, terhubung ke Express 5 REST API (/api/*), Prisma 5, Supabase PostgreSQL (PgBouncer), Backblaze B2 / Cloudflare R2, serta DSLR & Print Bridge.",
      },
      {
        label: "HKI & Legal",
        value:
          "Tercatat resmi pada DJKI Kementerian Hukum RI — Nomor Pencatatan 001684039 (Permohonan EC002026262450, 8 Desember 2026), Jenis Program Komputer, atas nama Tego Saputra sebagai Pencipta & Pemegang Hak Cipta tunggal (pelindungan 50 tahun).",
      },
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Express", "Prisma ORM", "Supabase", "PostgreSQL", "Cloudflare R2"],
    challenges: [
      "Menjaga koordinat slot 28 frame dan rasio cetak 4R (300 DPI) tetap presisi 1:1 antara pratinjau layar, canvas HD hingga 4800×7200 px, browser print, dan Print Bridge",
      "Mengelola state retake parsial per kolom sekaligus sinkronisasi timer sesi 6 menit dan auto-reset aman ke layar awal",
      "Menghubungkan alur kamera multi-perangkat (webcam & DSLR Bridge) serta akses arsip QR bertoken privat dengan retensi otomatis",
    ],
    learnings: [
      "Komposisi raster Native HD (1:1 master PNG) secara client-side dengan HTML5 Canvas tanpa membebani bandwidth atau CPU server",
      "Arsitektur hybrid web-kiosk dengan bridge lokal (DSLR Bridge & Print Bridge) dan object storage S3-compatible (Backblaze B2 / Cloudflare R2)",
      "Pengelolaan dokumentasi teknis produksi dan proses pendaftaran HKI Program Komputer pada DJKI Kementerian Hukum RI",
    ],
    hki: {
      number: "001684039",
      applicationNumber: "EC002026262450",
      issuedAt: "8 Desember 2026",
      title: "POINTER PHOTOBOOTH: aplikasi photobooth berbasis web untuk event, dengan pilihan frame, foto ulang per slot, cetak 4R, dan berbagi hasil via QR code.",
      role: "Pencipta & Pemegang Hak Cipta tunggal",
      file: "/assets/hki-pointer-photobooth.pdf",
    },
    live: "https://photobooth1-swart.vercel.app/",
    repo: `${githubUrl}/PHOTOBOOTH1`,
  },
  {
    slug: "decormoment",
    name: "DECORMOMENT.BDL",
    subtitle: "Acrylic Board Rental",
    roleBadge: "Frontend & Web Engineer",
    impactSummary:
      "Interactive rental catalog for custom acrylic boards in Bandar Lampung, pairing visual browsing with streamlined one-tap WhatsApp inquiries.",
    highlights: [
      "Responsive product showcase with curated gallery, transparent pricing, and FAQ",
      "Automated booking inquiry generator connected directly to WhatsApp",
      "Fast mobile performance and local search visibility optimization",
    ],
    summary: "Interactive web catalog and WhatsApp reservation flow for an acrylic greeting-board rental business in Bandar Lampung.",
    description:
      "DECORMOMENT.BDL adalah web katalog untuk bisnis penyewaan papan ucapan akrilik. Pengunjung dapat meninjau galeri variasi papan, pricelist, testimoni, dan melakukan reservasi langsung melalui pesan WhatsApp yang sudah diformat rapi.",
    note: "Pemesanan diteruskan langsung ke WhatsApp admin bisnis.",
    screenshot: "/assets/project-decormoment.png",
    screenshotSize: { width: 1024, height: 510 },
    visual: { eyebrow: "Product catalog", lines: ["Product gallery", "Responsive layout", "WhatsApp inquiry"] },
    features: [
      "Galeri katalog papan ucapan dengan carousel responsif",
      "Generator pesan otomatis langsung ke WhatsApp admin",
      "Pricelist transparan, informasi layanan, dan FAQ lengkap",
      "Navigasi cepat dan optimal di layar smartphone",
      "Optimasi SEO lokal untuk kata kunci sewa papan akrilik Bandar Lampung",
    ],
    caseStudy: [
      {
        label: "Problem",
        value: "Calon pelanggan sering kesulitan melihat detail model papan akrilik yang tersedia dan format chat pemesanan di media sosial sering kali tidak lengkap.",
      },
      {
        label: "Solution",
        value: "Menyediakan katalog visual responsif berbasis web dengan tombol reservasi yang langsung men-generate detail produk dan tanggal sewa ke WhatsApp pemilik bisnis.",
      },
      {
        label: "Role",
        value: "Mendesain dan mengembangkan website katalog responsif, optimasi performa loading gambar, serta integrasi generator pesanan WhatsApp.",
      },
      {
        label: "Outcome",
        value: "Memudahkan calon penyewa melihat referensi produk secara mandiri dan mempercepat alur konsultasi pemesanan tanpa bolak-balik menanyakan katalog.",
      },
      {
        label: "Implementation",
        value: "Dibangun dengan Next.js static export dan CSS modular untuk memastikan loading instan di mobile, dengan metadata SEO untuk pencarian lokal di Bandar Lampung.",
      },
    ],
    tech: ["Next.js", "React", "CSS Modules", "Lenis"],
    challenges: [
      "Menjaga bobot gambar katalog tetap tajam namun sangat ringan saat diakses via koneksi mobile",
      "Membuat alur konsultasi pemesanan via WhatsApp terasa praktis dan bebas friksi bagi pengguna",
    ],
    learnings: [
      "Optimasi aset visual responsif untuk web bisnis lokal berbasis mobile",
      "Penerapan struktur meta tag SEO untuk visibilitas penelusuran daerah tertentu",
    ],
    live: "https://decormoment-bdl.vercel.app/",
    repo: `${githubUrl}/DECORMOMENT.BDL`,
  },
  {
    slug: "venueconnect",
    name: "VENUECONNECT POLINELA",
    subtitle: "Campus Facility Booking",
    roleBadge: "Full-Stack Developer",
    impactSummary:
      "Centralized facility reservation and rental portal for 15 campus venues, featuring conflict-free scheduling and multi-role approval workflows.",
    highlights: [
      "15 campus venues with real-time availability calendars and official fee schedules",
      "Database-enforced schedule protection preventing overlapping bookings",
      "Multi-role approvals, key handover tracking, and PDF/Excel reporting",
    ],
    summary: "Campus facility reservation, internal booking, and public rental system for 15 venues at Politeknik Negeri Lampung.",
    description:
      "VenueConnect Polinela menyatukan layanan peminjaman gedung internal (Mahasiswa, Dosen, Teknisi) dan penyewaan eksternal masyarakat umum dalam satu alur terintegrasi — mulai dari cek kalender real-time, verifikasi berkas Rumah Tangga & pembayaran BLU, serah-terima kunci, hingga ekspor rekap PDF dan Excel.",
    note: "Aktif di produksi pada domain veneuconnect.web.id (VPS Ubuntu + Nginx + PM2 + SSL).",
    screenshot: "/assets/project-venueconnect.jpg",
    screenshotSize: { width: 1024, height: 440 },
    visual: { eyebrow: "Facility booking", lines: ["15 campus venues", "Anti-overlap GiST", "BLU & key handover"] },
    features: [
      "Katalog 15 gedung kampus lengkap dengan kapasitas, fasilitas, tarif resmi BLU, dan kalender FullCalendar real-time",
      "Pengajuan terpandu untuk 3 jalur: Mahasiswa (gratis + proposal/KTM), Dosen/Teknisi, dan Masyarakat Umum (berbayar BLU)",
      "Anti-bentrok jadwal di level database menggunakan constraint PostgreSQL EXCLUDE USING gist (btree_gist)",
      "Multi-role RBAC: Pemohon, Admin Rumah Tangga, Approver, Verifikator Pembayaran BLU, dan Penjaga Gedung",
      "Serah-terima & pengembalian kunci ruangan, penyimpanan berkas privat, serta analitik & ekspor laporan PDF/Excel (.xlsx)",
    ],
    caseStudy: [
      {
        label: "Problem",
        value: "Peminjaman dan penyewaan gedung kampus secara manual rentan jadwal bentrok, alur persetujuan Rumah Tangga–BLU sulit dipantau, dan rekap laporan harus disusun ulang dari arsip terpisah.",
      },
      {
        label: "Solution",
        value: "Membangun portal reservasi terpusat dengan kalender ketersediaan real-time, kunci anti-bentrok langsung di PostgreSQL (btree_gist), workflow persetujuan multi-peran, serta ekspor rekap PDF dan Excel 3 sheet.",
      },
      {
        label: "Role",
        value: "Merancang skema database PostgreSQL & Prisma 7, autentikasi Better Auth 1.7, pemisahan Frontend/Backend API Next.js 16, serta deployment produksi di VPS Ubuntu dengan Nginx, PM2, dan SSL.",
      },
      {
        label: "Outcome",
        value: "Menyatukan peminjaman internal dan sewa eksternal 15 gedung Polinela dalam satu alur transparan dari pengajuan hingga pengembalian kunci.",
      },
      {
        label: "Architecture",
        value: "Arsitektur terpisah Frontend (:3000) dan Backend API (:3001) berbasis Next.js 16 di balik Nginx reverse proxy, PostgreSQL dengan btree_gist, Better Auth, penyimpanan berkas privat, dan cron job kedaluwarsa booking.",
      },
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "Better Auth", "Prisma ORM", "PostgreSQL", "Nginx"],
    challenges: [
      "Mencegah race condition saat dua pemohon memesan gedung dan jam yang sama dengan EXCLUDE USING gist di PostgreSQL",
      "Memisahkan alur status persetujuan dan hak akses untuk 5 peran berbeda sekaligus menjaga keamanan berkas proposal dan bukti transfer privat",
    ],
    learnings: [
      "Penerapan exclusion constraint (btree_gist) di PostgreSQL untuk integritas jadwal tanpa celah",
      "Setup produksi full-stack di VPS Ubuntu dengan Nginx reverse proxy, PM2, SSL Let's Encrypt, dan cron backup otomatis",
    ],
    live: "https://veneuconnect.web.id/",
    repo: `${githubUrl}/venueconnect`,
  },
  {
    slug: "sim-ormawa-hmj",
    name: "SIM ORMAWA & HMJ",
    subtitle: "Multi-Tenant Student Org Portal",
    roleBadge: "Co-Creator · HKI #001584450",
    impactSummary:
      "Multi-tenant management portal for campus student organizations across 8 departments and 43 study programs — registered under HKI #001584450.",
    highlights: [
      "Strict multi-tenant data isolation across four organizational permission tiers",
      "Structured workflows for work programs, proposals, financial records, and inventory",
      "Tamper-evident audit trails spanning 8 departments and 43 study programs",
    ],
    summary: "Multi-tenant management system for student organizations (ORMAWA, HMJ, and HIMA) at Politeknik Negeri Lampung.",
    description:
      "SIM ORMAWA & HMJ adalah portal web terpusat berbasis arsitektur Multi-Tenant untuk mengelola kepengurusan, program kerja, proposal kegiatan, anggaran keuangan, realisasi LPJ, dan inventaris organisasi mahasiswa Polinela. Dikembangkan secara kolaboratif bersama Reza Fahmi dan telah tercatat resmi pada HKI Kementerian Hukum RI (No. 001584450, bukti surat tersedia di bagian Certificates).",
    note: "Proyek kolaborasi bersama Reza Fahmi — bukti pencatatan HKI No. 001584450 dapat dilihat di bagian Certificates.",
    screenshot: "/assets/project-sim-ormawa.jpg",
    screenshotSize: { width: 1024, height: 444 },
    visual: { eyebrow: "Multi-tenant portal", lines: ["Tenant isolation", "HMJ & HIMA workflow", "HKI #001584450"] },
    features: [
      "Isolasi data multi-tenant ketat untuk 4 tingkat aktor: Super Admin, ORMAWA/UKM, HMJ induk, dan HIMA prodi",
      "Workflow verifikasi akun organisasi & review program kerja berjenjang (HIMA → HMJ induk; ORMAWA/HMJ → Super Admin)",
      "Pengelolaan anggota, periode kepengurusan, proposal PDF privat tervalidasi, pengajuan kebutuhan, dan realisasi LPJ",
      "Modul keuangan pemasukan/pengeluaran, inventaris alat organisasi, serta komunikasi terarah HMJ–HIMA",
      "Master 8 jurusan & 43 program studi dilengkapi audit log SHA-256 dan sistem notifikasi aktivitas",
    ],
    caseStudy: [
      {
        label: "Problem",
        value: "Administrasi ORMAWA, HMJ, dan HIMA sebelumnya tersebar di dokumen dan spreadsheet terpisah sehingga persetujuan proker lambat, pencatatan keuangan/inventaris tidak sinkron, dan jejak audit sulit ditelusuri.",
      },
      {
        label: "Solution",
        value: "Membangun satu portal multi-tenant dengan batas kewenangan hierarkis yang ketat — identitas tenant ditentukan dari sesi server dan setiap transaksi lintas tenant tercatat pada audit log SHA-256.",
      },
      {
        label: "Role",
        value: "Berperan sebagai co-creator bersama Reza Fahmi dalam perancangan arsitektur multi-tenant, pengembangan fitur full-stack, pengujian isolasi tenant, hingga pencatatan HKI Kemenkum RI (No. 001584450).",
      },
      {
        label: "Outcome",
        value: "Menghasilkan sistem manajemen organisasi kampus terpadu untuk 8 jurusan dan 43 prodi yang lulus uji keamanan lintas tenant dan resmi memperoleh sertifikat pencatatan HKI.",
      },
      {
        label: "Architecture",
        value: "Monorepo Next.js + React + TypeScript + Tailwind CSS untuk antarmuka 4 dashboard aktor, Express REST API + validasi Zod + Prisma ORM/MySQL dengan tenant guard di level server, serta pengujian Vitest & Playwright.",
      },
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Express", "Prisma ORM", "MySQL"],
    challenges: [
      "Memastikan zero data leak antar-tenant (ORMAWA, HMJ, dan HIMA sesama jurusan) melalui server-side tenant guard",
      "Merancang mesin transisi status persetujuan proker dan proposal yang konsisten dengan jejak audit SHA-256",
    ],
    learnings: [
      "Implementasi arsitektur multi-tenant hierarkis (induk-anak HMJ–HIMA) dan pengujian isolasi akses lintas tenant",
      "Kolaborasi tim terstruktur dengan dokumentasi teknis lengkap, pengujian E2E Playwright, dan proses pendaftaran HKI perangkat lunak",
    ],
    hki: {
      number: "001584450",
      issuedAt: "3 November 2026",
      title: "Sistem Informasi Manajemen ORMAWA dan HMJ Berbasis Web dengan Arsitektur Multi-Tenant",
      role: "Pencipta bersama (kolaborasi bersama Reza Fahmi)",
      file: "/assets/hki-ormawa-hmj.pdf",
    },
    live: "https://sim-ormawa-polinela.vercel.app/",
    repo: "https://github.com/Rezafahmi17/pengelolaan-ormawa-hmj-dan-hima",
  },
]

const certificate: Certificate = {
  slug: "ai-foundations",
  name: "AI Foundations",
  issuer: "OpenAI Academy",
  recipient: "Tego Saputra",
  issuedAt: "30 Juni 2026",
  credentialId: "qcvcdqayjl",
  verifyUrl: "https://academy.openai.com/public/certificate/qcvcdqayjl",
  file: "/assets/certificate-qcvcdqayjl.pdf",
  preview: "/assets/certificate-qcvcdqayjl.png",
  previewSize: { width: 1684, height: 1191 },
}

const certificates: Certificate[] = [
  {
    slug: "hki-smart-attendance",
    name: "HKI — SMART ATTENDANCE: Sistem Informasi Presensi Apel Mahasiswa dengan Validasi Lokasi GPS dan Dokumentasi Swafoto",
    issuer: "Kementerian Hukum Republik Indonesia",
    recipient: "Tego Saputra (pencipta bersama)",
    issuedAt: "3 Desember 2026 (tanggal permohonan)",
    credentialId: "Nomor pencatatan: 001678309 · Permohonan: EC002026256833",
    file: "/assets/hki-smart-attendance.pdf",
    preview: "/assets/hki-smart-attendance.png",
    backPreview: "/assets/hki-smart-attendance-page-2.png",
    previewSize: { width: 849, height: 1200 },
  },
  {
    slug: "hki-pointer-photobooth",
    name: "HKI — POINTER PHOTOBOOTH: aplikasi photobooth berbasis web untuk event, dengan pilihan frame, foto ulang per slot, cetak 4R, dan berbagi hasil via QR code",
    issuer: "Kementerian Hukum Republik Indonesia",
    recipient: "Tego Saputra (pencipta & pemegang hak cipta tunggal)",
    issuedAt: "8 Desember 2026 (tanggal permohonan)",
    credentialId: "Nomor pencatatan: 001684039 · Permohonan: EC002026262450",
    file: "/assets/hki-pointer-photobooth.pdf",
    preview: "/assets/hki-pointer-photobooth.png",
    previewSize: { width: 849, height: 1200 },
  },
  {
    slug: "hki-ormawa-hmj",
    name: "HKI — Sistem Informasi Manajemen ORMAWA dan HMJ Berbasis Web dengan Arsitektur Multi-Tenant",
    issuer: "Kementerian Hukum Republik Indonesia",
    recipient: "Tego Saputra (pencipta bersama)",
    issuedAt: "3 November 2026 (tanggal permohonan)",
    credentialId: "Nomor pencatatan: 001584450",
    file: "/assets/hki-ormawa-hmj.pdf",
    preview: "/assets/hki-ormawa-hmj.png",
    backPreview: "/assets/hki-ormawa-hmj-page-2.png",
    previewSize: { width: 835, height: 1181 },
  },
  certificate,
  {
    slug: "generative-ai-software-development",
    name: "Use Generative AI for Software Development",
    issuer: "IBM SkillsBuild",
    recipient: "Tego Saputra",
    issuedAt: "11 September 2025",
    credentialId: "MDL-504",
    file: "/assets/cert-generative-ai-software-development.pdf",
    preview: "/assets/cert-generative-ai-software-development.png",
    previewSize: { width: 1200, height: 849 },
  },
  {
    slug: "ibm-granite-models-software-development",
    name: "IBM Granite Models for Software Development",
    issuer: "IBM SkillsBuild",
    recipient: "Tego Saputra",
    issuedAt: "11 September 2025",
    credentialId: "MDL-567",
    file: "/assets/cert-ibm-granite-models-software-development.pdf",
    preview: "/assets/cert-ibm-granite-models-software-development.png",
    previewSize: { width: 1200, height: 849 },
  },
  {
    slug: "code-generation-granite-course",
    name: "Code Generation and Optimization Using IBM Granite — Completion",
    issuer: "IBM SkillsBuild",
    recipient: "Tego Saputra",
    issuedAt: "11 September 2025",
    credentialId: "MDL-566",
    file: "/assets/cert-code-generation-granite-course.pdf",
    preview: "/assets/cert-code-generation-granite-course.png",
    previewSize: { width: 1200, height: 849 },
  },
  {
    slug: "code-generation-granite",
    name: "Code Generation and Optimization Using IBM Granite",
    issuer: "IBM SkillsBuild",
    recipient: "Tego Saputra",
    issuedAt: "11 September 2025",
    verifyUrl: "https://www.credly.com/badges/ed1a754e-fa70-4f26-893e-c2a03f2c3ed5",
    file: "/assets/cert-code-generation-ibm-granite.pdf",
    preview: "/assets/cert-code-generation-ibm-granite.png",
    previewSize: { width: 1200, height: 928 },
  },
  { slug: "classifying-data", name: "Classifying Data Using IBM Granite", issuer: "IBM SkillsBuild", recipient: "Tego Saputra", issuedAt: "28 September 2026", credentialId: "ALM-COURSE_4058910", file: "/assets/cert-classifying-data-ibm-granite.pdf", preview: "/assets/cert-classifying-data-ibm-granite.png", previewSize: { width: 1200, height: 849 } },
  { slug: "getting-started-data-course", name: "Getting Started with Data — Completion", issuer: "IBM SkillsBuild", recipient: "Tego Saputra", issuedAt: "28 September 2026", credentialId: "PLAN-14F2691E3A32", file: "/assets/cert-getting-started-data-course.pdf", preview: "/assets/cert-getting-started-data-course.png", previewSize: { width: 1200, height: 849 } },
  { slug: "getting-started-data-badge", name: "Getting Started with Data — Badge", issuer: "IBM SkillsBuild", recipient: "Tego Saputra", issuedAt: "28 September 2026", verifyUrl: "https://www.credly.com/badges/a615b74a-2a9a-4fd3-8d44-5b2d5f6acf0f", file: "/assets/cert-getting-started-data-badge.pdf", preview: "/assets/cert-getting-started-data-badge.png", previewSize: { width: 1200, height: 928 } },
  { slug: "icgstm-2026", name: "ICGSTM 2026 — Certificate of Participation", issuer: "INTI International University", recipient: "Tego Saputra", issuedAt: "22 Juli 2026", file: "/assets/cert-icgstm-2026.pdf", preview: "/assets/cert-icgstm-2026.png", previewSize: { width: 849, height: 1200 } },
  { slug: "ai-agents", name: "Unleashing the Power of AI Agents", issuer: "IBM SkillsBuild", recipient: "Tego Saputra", issuedAt: "28 September 2026", credentialId: "ALM-COURSE_3825456", file: "/assets/cert-ai-agents.pdf", preview: "/assets/cert-ai-agents.png", previewSize: { width: 1200, height: 849 } },
]

const techStack: TechStackGroup[] = [
  {
    category: "Frontend",
    icon: Cpu,
    values: [
      "React 19",
      "Next.js",
      "TypeScript",
      "Vite",
      "React Router",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP",
      "Lenis",
      "Axios",
      "HTML / CSS / JavaScript",
    ],
  },
  {
    category: "Backend & API",
    icon: Server,
    values: ["Node.js", "Express", "Next.js API", "PHP", "Python", "Prisma ORM", "REST API"],
  },
  { category: "Database", icon: Database, values: ["PostgreSQL", "MySQL / MariaDB", "Supabase"] },
  { category: "Mobile", icon: Smartphone, values: ["Flutter", "Dart", "Android"] },
  { category: "AI & Voice", icon: Bot, values: ["Vercel AI SDK", "Google Gemini", "OpenAI API", "SpeechRecognition", "pyttsx3"] },
  {
    category: "Security & Tooling",
    icon: ShieldCheck,
    values: ["JWT", "Bcrypt", "Zod", "Joi", "Playwright", "Vitest", "Docker", "GitHub", "Netlify", "Vercel"],
  },
]

const tabs: TabEntry[] = [
  ["projects", "Projects"],
  ["certificates", "Certificates"],
  ["tech", "Tech Stack"],
]

const navItems: NavItem[] = [
  { id: "home", label: "Portfolio" },
  { id: "about", label: "About" },
  { id: "portfolio", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "tech", label: "Tech Stack" },
  { id: "contact", label: "Contact" },
]

const heroTech: string[] = ["React", "Node.js", "Prisma", "PostgreSQL"]

const techIconMap: Record<string, string> = {
  "React 19": "/icons/react.svg",
  Vite: "/icons/vite.svg",
  "React Router": "/icons/router.svg",
  "Tailwind CSS": "/icons/tailwind.svg",
  "Framer Motion": "/icons/motion.svg",
  GSAP: "/icons/gsap.svg",
  Lenis: "/icons/lenis.svg",
  Axios: "/icons/axios.svg",
  "Node.js": "/icons/node.svg",
  Express: "/icons/express.svg",
  "Prisma ORM": "/icons/prisma.svg",
  PostgreSQL: "/icons/postgresql.svg",
  Supabase: "/icons/supabase.svg",
  JWT: "/icons/jwt.svg",
  Bcrypt: "/icons/bcrypt.svg",
  Zod: "/icons/zod.svg",
  ESLint: "/icons/eslint.svg",
  GitHub: "/icons/github.svg",
  Netlify: "/icons/netlify.svg",
  Vercel: "/icons/vercel.svg",
}

export {
  certificate,
  certificates,
  heroTech,
  navItems,
  profile,
  projects,
  socials,
  tabs,
  techIconMap,
  techStack,
  timeline,
}
