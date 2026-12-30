# SETAPAK

> "Plan smarter, Travel better"

Website **AI trip planner** karya tim **The Rijalz** (SMA Plus Abudzar) untuk **IDN International Festival 2026 — Web Design and Development Competition** (Subtema: *Technology*). SETAPAK menyatukan referensi wisata, jadwal, peta, dan estimasi budget sejak awal dengan prinsip **AI membuat draf, pengguna yang memutuskan**.

- Live Demo: https://setapak-id.vercel.app
- Repository: https://github.com/barakaramadhan/Setapak
- Video Pitching: https://www.youtube.com/watch?v=v9QMA2BkkxA

## Fitur Utama

- Autentikasi & Profil: Daftar, login, reset password, serta kelola profil/pengaturan melalui Supabase Auth & RLS
- AI Chat: Mode *Searching* dan *Planning*, riwayat chat, pin, hapus, serta tautan ke trip
- AI Trip Planner: Penyusunan itinerary harian dan perkiraan biaya dari tujuan, tanggal, dan budget
- User Planning (15 Modul): Ringkasan, destinasi, tanggal, jadwal, transportasi, akomodasi, anggaran, kuliner, aktivitas, dokumen, barang, keamanan, reservasi, logistik, dan dokumentasi
- Compare Destinasi: Perbandingan dua destinasi berbasis budget, jumlah orang, dan durasi hari
- Peta & Dashboard: Peta interaktif (Leaflet/OpenStreetMap), kalender, *schedule*, dan minat perjalanan
- Ekspor PDF & Mode Offline: Unduh rencana trip sebagai PDF dan buka rencana tersimpan saat offline
- Keandalan & Batas Sistem: Fallback multi-AI di sisi server, pemeriksaan kualitas jawaban, serta kuota harian per akun (4 chat AI, 1 trip baru, dan 3 Compare; reset 00.00 WIB)

## Halaman & Akses

- Landing page (Publik)
- About (Publik)
- Sign up (Publik)
- Sign in, termasuk reset password (Publik)
- Dashboard: kalender, schedule, minat, compare (Login)
- AI chat (Login)
- Daftar trip (Login)
- Detail trip & 15 modul (Login)
- Pengaturan akun & preferensi (Login)

Alur utama: **Landing page → Sign up / Sign in → Dashboard** (akses data dibatasi kepemilikan per akun).

## Teknologi yang Digunakan

- Frontend: React 19, Vite, React Router, Tailwind CSS 4
- Animasi: GSAP, Framer Motion, Lenis
- Backend: Node.js, Vercel Functions untuk endpoint chat
- Database & Auth: Supabase (Postgres + RLS, Auth, Storage)
- AI: Groq, Gemini, OpenRouter, 100MilionSeek (lihat catatan arsitektur/lampiran proposal untuk opsi cadangan)
- Peta & Data: Leaflet, OpenStreetMap, Geoapify, Wikivoyage, Open-Meteo
- Alat Bantu: Git, ESLint, Flaticon UIcons

## Cara Menjalankan

```text
Menjalankan
npm install
cp .env.example .env   # isi key Supabase & AI
npm run dev
Perintah lain: npm run build, npm run preview, npm run lint.

Jalankan supabase/schema.sql di Supabase SQL Editor untuk membuat tabel.
