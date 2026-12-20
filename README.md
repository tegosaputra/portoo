<p align="center">
  <img src="docs/readme/portfolio-porto.png" alt="Halaman pembuka portofolio Tego Saputra dengan judul PORTO" width="100%" />
</p>
<p align="center">
  <img src="docs/readme/portfolio-about.png" alt="Halaman About portofolio dengan ID card dan ringkasan profil Tego Saputra" width="100%" />
</p>

# TEGO.DEV — Portfolio

Portofolio Tego Saputra, Full-Stack Web Developer. Berisi profil, pilihan proyek, sertifikat, teknologi yang digunakan, CV, dan kontak.

## Menjalankan proyek

```bash
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan Vite. Form kontak mengirim pesan langsung lewat Formspree tanpa membuka aplikasi email. Endpoint bawaan adalah `https://formspree.io/f/mpqgyevk`, sehingga deployment tetap memakai form ini meskipun variabel environment tidak diatur. Untuk mengganti form, isi `VITE_FORMSPREE_ENDPOINT` di `.env.local` dan di environment deployment sebelum build. Contoh konfigurasi ada di `.env.example`; ID form ini bersifat publik, bukan API key.

Alamat penerima dan notifikasi email dikelola di dashboard Formspree. Pastikan form tersebut mengarah ke `tegosaputra02@gmail.com` dan alamat penerima sudah terverifikasi. Form menampilkan sukses setelah Formspree menerima permintaan; jika jaringan atau layanan gagal, isian tetap tersedia untuk dicoba lagi. Setelah mengubah kode atau environment, jalankan build dan deploy ulang agar website online memakai perubahan terbaru.

## Pemeriksaan

```bash
npm run lint
npm run typecheck
npm run build
npm run test:smoke
npm run test:interactions
```

Dibuat dengan React, TypeScript, Vite, Motion, dan Lenis. Konfigurasi deploy Vercel tersedia di `vercel.json`.
