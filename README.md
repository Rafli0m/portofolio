# Rafli Maulana — Portfolio

Portofolio pribadi Rafli Maulana dibangun dengan **Next.js App Router**, **React**, dan **TypeScript**. Gunakan Node.js 24 untuk mengikuti lingkungan pemeriksaan proyek.

## Routes

- `/` — Profil, keahlian, proyek pilihan, sertifikat, dan formulir kontak
- `/projects` — Studi kasus, hasil proyek, status integrasi, dan tautan GitHub
- `POST /api/contact` — Validasi, klasifikasi kata kunci, dan pengiriman email melalui SMTP atau Resend
- `/sitemap.xml` dan `/robots.txt` — Metadata perayapan berdasarkan domain situs

## Development

```bash
npm ci
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Environment Variables

Salin `.env.example` menjadi `.env.local`. Isi `NEXT_PUBLIC_SITE_URL` dengan origin publik sebelum menjalankan build produksi agar canonical, Open Graph, dan sitemap memakai domain yang sama.

```bash
cp .env.example .env.local
```

Atur `CONTACT_EMAIL_TO` dan `SMTP_FROM` dengan alamat penerima dan pengirim yang diizinkan penyedia. Gunakan `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, dan `SMTP_PASS` untuk SMTP, atau isi `RESEND_API_KEY` untuk Resend. Jika keduanya tersedia, SMTP mendapat prioritas. Produksi mengembalikan `503` jika konfigurasi pengiriman kosong. Pengembangan lokal memakai simulasi dan hanya mencatat status simulasi.

Endpoint menerima JSON dan formulir HTML melalui POST. Ukuran body dibatasi 48 KiB dan setiap proses menerima hingga 60 percobaan pengiriman valid per jendela 10 menit. Untuk mengaktifkan batas 5 percobaan per IP, isi `CONTACT_TRUSTED_IP_HEADER` dengan nama header yang selalu ditimpa proxy dan hanya memuat satu IP klien. Pada hosting dengan banyak proses atau instance, terapkan batas per IP juga di proxy atau WAF agar batas berlaku lintas instance.

## Build dan pengujian

Font disajikan dari `src/app/fonts/` dan build aplikasi tidak memerlukan akses ke Google Fonts. Berkas lisensi disertakan bersama aset. Material Symbols memakai subset nama ikon yang dipakai di situs. Saat menambah ikon, perbarui subset [Material Symbols](https://developers.google.com/fonts/docs/material_symbols) dengan parameter `icon_names`.

Jalankan produksi dengan `npm run build` lalu `npm run start` di hosting yang mendukung runtime Node.js untuk formulir kontak dan optimasi gambar.

## Scripts

```bash
npm run dev        # Menjalankan server development Next.js
npm run build      # Build production
npm run start      # Menjalankan hasil build production
npm run lint       # Menjalankan ESLint
npm run typecheck  # Pemeriksaan tipe TypeScript
npx playwright install chromium
npm run test:e2e   # Build dan uji browser pada server produksi lokal
```

Tes end-to-end menjalankan SMTP tiruan di loopback dan memakai data contoh. GitHub Actions menjalankan lint, build, pemeriksaan tipe, dan tes Chromium.
