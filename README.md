# Bagas Aryo Dananjoyo (@RavenKanaeru)

Personal website dan portofolio **Bagas Aryo Dananjoyo (RavenKanaeru)**, dibangun dengan **Next.js (App Router) + Tailwind CSS + Framer Motion**.

## Struktur Utama
- `src/data/profile.ts` — satu tempat untuk edit perkenalan, daftar sosmed (Instagram, X, Hevy, Medium, GitHub, Email), dan daftar proyek portofolio Games & IoT.
- `src/components/OpeningHero.tsx` — tampilan awal (perkenalan singkat, switcher fokus pastel interaktif, dan tautan connect).
- `src/components/PortfolioSection.tsx` — portofolio proyek dengan filter kategori (*Semua / Games / IoT*) dan preview interaktif ringan.
- `.agents/skills/` — berisi skill `design-taste-frontend` dan `taste-copywriting` dari `Leonxlnx/taste-skill`.

## Menjalankan Lokal

```powershell
npm run dev
```

Buka `http://localhost:3000` di browser.

## Deploy ke Vercel
Push folder ini ke GitHub, lalu import di [vercel.com](https://vercel.com) dan klik **Deploy**.
