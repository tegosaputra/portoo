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

Form memakai kolom tersembunyi `_gotcha` untuk menangkap bot yang mengisi semua kolom. Jika kolom ini terisi, browser tidak mengirim permintaan; nilai kolom juga disertakan dalam payload untuk pemeriksaan honeypot oleh Formspree. Perlindungan ini sederhana dan dapat dilewati oleh bot yang mengirim langsung ke endpoint. Pengaturan penyaringan isi pesan oleh Formshield dikelola terpisah di dashboard Formspree; perubahan kode tidak mematikan filter tersebut. Jika Formshield dimatikan, pesan tidak lagi disaring oleh model isi pesan tersebut, sehingga spam juga dapat diteruskan. Penyaringan Gmail dan batas layanan Formspree tetap dapat memengaruhi penerimaan email.

## Pemeriksaan

```bash
npm run lint
npm run typecheck
npm run build
npm run test:smoke
npm run test:interactions
```

Dibuat dengan React, TypeScript, Vite, Motion, dan Lenis. Konfigurasi deploy Vercel tersedia di `vercel.json`.
