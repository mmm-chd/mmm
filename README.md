<div align="center">

<img src="docs/assets/logo/app-icon.svg" alt="Hesper logo" width="96" />

# Hesper

**Your Productivity Companion, Right Where You Work.**

Web app interaktif untuk menemani hari kerjamu, didukung API Next.js, extension browser, dan paket JavaScript bersama di dalam satu monorepo pnpm + Turborepo.

<br />

[![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2024-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-6.3-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Turborepo](https://img.shields.io/badge/Turborepo-2.5-EF4444?style=flat-square)](https://turborepo.dev)
[![pnpm](https://img.shields.io/badge/pnpm-12.26-F69220?style=flat-square&logo=pnpm&logoColor=white)](https://pnpm.io)
[![ESLint](https://img.shields.io/badge/ESLint-10-4B32C3?style=flat-square&logo=eslint&logoColor=white)](https://eslint.org)

<!--
Hero visual: simpan pratinjau produk ke docs/assets/banners/hero.png
(rekomendasi 1600x600), lalu ganti komentar ini dengan:
<img src="docs/assets/banners/hero.png" alt="Hesper product preview" width="100%" />
-->

</div>

---

## Tentang

### Masalah

Pekerjaan kantor fisik masih dominan, tetapi remote dan hybrid work kini menjadi bagian tetap dari cara orang bekerja. Fleksibilitas itu datang dengan biaya: batas fisik yang dulu memisahkan kerja dan kehidupan pribadi ikut hilang. Tidak ada perjalanan pulang, tidak ada ritual penutup hari, dan tidak ada jadwal kantor yang menandai kapan kerja selesai. Jam kerja melebur ke waktu pribadi — **work-life blur**.

Dampaknya terlihat pada kesejahteraan. Laporan Gallup _State of the Global Workplace 2026_ mencatat hanya **33% pekerja full remote yang thriving**, dibanding 45% pekerja hybrid. Artinya sekitar dua pertiga pekerja full remote tidak thriving, dengan komposisi _struggling_ dan _suffering_ ([Gallup](https://www.gallup.com/workplace/697904/state-of-the-global-workplace-2026.aspx), [ringkasan data](https://www.hrstacks.com/remote-work-statistics/)).

### Apa itu Hesper?

Hesper adalah **digital life companion** yang menemui pekerja remote tepat di tempat mereka bekerja: browser. Hesper menggabungkan web app interaktif dengan extension ringan:

- **Saat jam kerja** — Pomodoro timer yang dapat dipersonalisasi berjalan di extension, di atas tools yang sudah dipakai. Ritme fokus mengikuti preferensi pengguna, bukan SOP kantor yang kaku.
- **Saat jam kerja selesai** — **Personal Terrarium Growth** mengubah akhir hari kerja menjadi transisi yang lembut. Aktivitas opsional, aktif maupun pasif, menciptakan jeda antara kerja dan waktu setelah kerja; menyelesaikannya menumbuhkan terrarium pribadi sekaligus membangun kebiasaan.
- **Personalisasi** — preferensi onboarding membentuk aktivitas dan pengalaman, sehingga rutinitas dan terrarium tiap pengguna berbeda.

## Fitur Utama

| Fitur                             | Apa yang dilakukan                                                                                                                                                                                                    |
| :-------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pomodoro fleksibel**            | Timer fokus dan istirahat dengan durasi kerja, durasi istirahat, jumlah set, jam kerja, dan timezone yang bisa diatur sendiri.                                                                                        |
| **Extension di atas tools kerja** | Widget ringkas yang tampil di atas halaman web yang sedang dibuka, dengan tampilan minimized/expanded serta slide To-do dan Pomodoro.                                                                                 |
| **Personal Terrarium Growth**     | Setelah jam kerja berakhir, aktivitas opsional dari empat kategori (Gerak badan, Terhubung, Tenang, Kreatif) menjadi jeda; tiap penyelesaian menumbuhkan tanaman (seed → sprout → leaf → bloom), maksimal 3 per hari. |
| **Berbasis preferensi**           | Pertanyaan onboarding membentuk aktivitas dan pengalaman yang ditampilkan untuk tiap pengguna.                                                                                                                        |

## Arsitektur Sistem

## Teknologi

| Lapisan       | Teknologi                                                                       |
| :------------ | :------------------------------------------------------------------------------ |
| **Web**       | Next.js 16.5, React 19.3, Tailwind CSS 4.1, JavaScript                          |
| **API**       | Next.js 16.5, React 19.3, CSS Modules, JavaScript                               |
| **Extension** | React 19.3, Vite 6.3, Chromium MV3 (content script overlay + popup), JavaScript |
| **Shared**    | `@techcom/shared` paket JavaScript                                              |
| **Tooling**   | pnpm 12.26, Turborepo 2.5, ESLint 10                                            |
| **Runtime**   | Node.js 22 (`.nvmrc`), minimum `>= 20.9.0`                                      |

## Struktur Proyek

```text
hesper/
├── apps/
│   ├── api/                      # Aplikasi Next.js App Router (Backend API)
│   │   ├── src/app/
│   │   ├── public/
│   │   └── package.json
│   │
│   ├── web/                      # Aplikasi Next.js App Router (Website Frontend)
│   │   ├── src/app/              # Halaman, layout, dan style Tailwind
│   │   └── package.json
│   │
│   └── extension/                # Extension Chromium MV3 (React + Vite)
│       ├── src/
│       ├── public/manifest.json
│       ├── vite.config.js
│       └── package.json
│
├── packages/
│   └── shared/                   # Paket JavaScript @techcom/shared
│       ├── src/
│       └── package.json
│
├── docs/
│   └── assets/                   # Aset visual README
│
├── .nvmrc                        # Versi Node.js
├── eslint.config.js              # Konfigurasi ESLint root
├── turbo.json                    # Pipeline task Turborepo
├── pnpm-workspace.yaml           # Konfigurasi workspace pnpm
├── package.json                  # Script dan tooling root
└── pnpm-lock.yaml                # Lockfile dependensi workspace
```

Extension saat ini berjalan sebagai content script overlay Manifest V3 di semua halaman web, dilengkapi popup dan halaman options. Firefox belum dikonfigurasi.

## Memulai

### Akun
| Email                   | Value                                                     |
| :---------------------------- | :----------------------------------------------------------- |
| testing@example.com | test12345 |

### Prasyarat

| Kebutuhan                     | Versi                                                        |
| :---------------------------- | :----------------------------------------------------------- |
| [Node.js](https://nodejs.org) | `22` (`.nvmrc`), minimum `>= 20.9.0` (dibutuhkan Next.js 16) |
| [pnpm](https://pnpm.io)       | `12.26.0` (dipin di `package.json`)                          |

Aktifkan package manager yang dipin melalui Corepack:

```bash
corepack enable
```

### Instalasi

Pasang seluruh dependensi workspace dari root repository:

```bash
pnpm install
```

### Menjalankan Secara Lokal

Jalankan tiap aplikasi dari root repository:

```bash
pnpm --filter @techcom/web dev
pnpm --filter @techcom/api dev
pnpm --filter @techcom/extension dev
```

| Aplikasi  | URL                                            |
| :-------- | :--------------------------------------------- |
| Web       | [http://localhost:3000](http://localhost:3000) |
| API       | [http://localhost:3001](http://localhost:3001) |
| Extension | [http://localhost:5173](http://localhost:5173) |

`pnpm dev` menjalankan semua dev server workspace. Web memakai port 3000 dan API memakai port 3001, sehingga keduanya bisa berjalan bersamaan.

| Command          | Deskripsi                                                      |
| :--------------- | :------------------------------------------------------------- |
| `pnpm dev`       | Jalankan semua dev server workspace (web di 3000, API di 3001) |
| `pnpm build`     | Build semua workspace                                          |
| `pnpm lint`      | Lint semua workspace                                           |
| `pnpm typecheck` | Placeholder; aplikasi memakai JavaScript                       |
