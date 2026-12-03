# Rafli Maulana — Portfolio

Portfolio pribadi Rafli Maulana dibangun menggunakan **Next.js (App Router)**, **React**, dan **TypeScript**.

## Routes

- `/` — Halaman utama portfolio (Hero, Stats, About, Skills, Selected Projects, Experience, Contact)
- `/projects` — Halaman detail teknis seluruh project pilihan beserta tautan repositori GitHub
- `POST /api/contact` — Endpoint validasi, klasifikasi konteks pesan, dan pengiriman email kontak

## Development

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Environment Variables

Salin `.env.example` menjadi `.env.local` dan isi konfigurasi SMTP (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`) atau `RESEND_API_KEY` untuk pengiriman email di production:

```bash
cp .env.example .env.local
```

Saat development lokal tanpa kredensial email, `POST /api/contact` tetap berjalan dan mencatat pesan ke log server.

## Scripts

```bash
npm run dev        # Menjalankan server development Next.js
npm run build      # Build production
npm run start      # Menjalankan hasil build production
npm run lint       # Menjalankan ESLint
npm run typecheck  # Pemeriksaan tipe TypeScript
```
