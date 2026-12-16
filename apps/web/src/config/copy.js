import { ACTIVITY_KIND } from "@/domain/types";

export const COPY = Object.freeze({
  appName: "Terrarium",
  tagline: "Tutup hari kerja pelan-pelan, satu tanaman sekali waktu.",
  loading: "Memuat terrarium…",
  demoBadge: "Mode demo: data contoh, tidak disimpan",

  locked: {
    title: "Belum ada aktivitas hari ini",
    body: "Selesaikan harimu dulu. Begitu waktu kerja selesai, beberapa aktivitas santai akan muncul di sini. Semuanya opsional.",
    noExtension: "Extension belum terdeteksi di halaman ini.",
  },

  open: {
    title: "Saatnya melepas layar kerja",
    body: "Pilih yang terasa menyenangkan. Tidak harus semuanya, dan tidak ada yang wajib.",
    remaining: (n) => `Sisa hari ini: ${n}`,
  },

  capped: {
    title: "Cukup untuk hari ini",
    body: "Tanamanmu sudah dirawat. Sisanya bisa menunggu besok.",
    doneToday: "Yang kamu lakukan hari ini:",
  },

  activity: {
    doIt: "Sudah kulakukan",
    done: "Selesai hari ini",
    notePlaceholder: "Catatan singkat (opsional)",
    noteLabel: (label) => `Catatan untuk ${label}`,
    grows: (plant) => `menumbuhkan ${plant}`,
  },

  kind: {
    [ACTIVITY_KIND.BODY]: "Gerak badan",
    [ACTIVITY_KIND.SOCIAL]: "Terhubung",
    [ACTIVITY_KIND.CALM]: "Tenang",
    [ACTIVITY_KIND.CREATIVE]: "Kreatif",
  },

  nav: {
    label: "Tampilan",
    jar: "Terrarium",
    shelf: (count) => `Rak (${count})`,
  },

  shelf: {
    title: "Rak terrarium",
    body: "Jar tiap bulan disimpan di sini setelah bulannya selesai.",
    empty: {
      title: "Rak masih kosong",
      body: "Jar bulan ini akan pindah ke rak saat bulan berganti.",
    },
    summary: (count, bloomed) => `${count} tanaman, ${bloomed} berbunga`,
  },
});