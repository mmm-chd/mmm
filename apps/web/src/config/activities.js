
import { ACTIVITY_KIND } from "@/domain/types";

/**
 * @typedef {Object} Activity
 * @property {string} id
 * @property {string} label
 * @property {import("@/domain/types").ActivityKind} kind
 */

/** @type {readonly Activity[]} */
export const ACTIVITIES = Object.freeze([
  // BODY — Gerak badan
  { id: "walk", label: "Jalan santai", kind: ACTIVITY_KIND.BODY },
  { id: "stretch", label: "Peregangan badan", kind: ACTIVITY_KIND.BODY },
  { id: "sunlight", label: "Menikmati sinar matahari", kind: ACTIVITY_KIND.BODY },
  { id: "dance", label: "Menari mengikuti musik", kind: ACTIVITY_KIND.BODY },
  { id: "light-exercise", label: "Olahraga ringan", kind: ACTIVITY_KIND.BODY },
  { id: "bike", label: "Bersepeda santai", kind: ACTIVITY_KIND.BODY },
  { id: "water-plants", label: "Menyiram tanaman", kind: ACTIVITY_KIND.BODY },
  { id: "tidy-room", label: "Merapikan kamar", kind: ACTIVITY_KIND.BODY },

  // SOCIAL — Terhubung dengan orang lain
  { id: "call-friend", label: "Menghubungi teman", kind: ACTIVITY_KIND.SOCIAL },
  { id: "chat-home", label: "Mengobrol dengan keluarga", kind: ACTIVITY_KIND.SOCIAL },
  { id: "eat-together", label: "Makan bersama", kind: ACTIVITY_KIND.SOCIAL },
  { id: "play-together", label: "Bermain bersama teman", kind: ACTIVITY_KIND.SOCIAL },
  { id: "share-story", label: "Berbagi cerita hari ini", kind: ACTIVITY_KIND.SOCIAL },
  { id: "help-someone", label: "Membantu seseorang", kind: ACTIVITY_KIND.SOCIAL },
  { id: "say-thanks", label: "Mengucapkan terima kasih", kind: ACTIVITY_KIND.SOCIAL },
  { id: "spend-time", label: "Menghabiskan waktu bersama", kind: ACTIVITY_KIND.SOCIAL },

  // CALM — Menenangkan diri
  { id: "read", label: "Membaca buku", kind: ACTIVITY_KIND.CALM },
  { id: "warm-bath", label: "Mandi air hangat", kind: ACTIVITY_KIND.CALM },
  { id: "tea", label: "Menikmati minuman hangat", kind: ACTIVITY_KIND.CALM },
  { id: "deep-breath", label: "Mengatur napas perlahan", kind: ACTIVITY_KIND.CALM },
  { id: "listen-nature", label: "Mendengarkan suara alam", kind: ACTIVITY_KIND.CALM },
  { id: "quiet-time", label: "Menikmati waktu tenang", kind: ACTIVITY_KIND.CALM },
  { id: "watch-sunset", label: "Menikmati matahari terbenam", kind: ACTIVITY_KIND.CALM },
  { id: "rest-eyes", label: "Mengistirahatkan mata", kind: ACTIVITY_KIND.CALM },

  // CREATIVE — Mengekspresikan diri
  { id: "doodle", label: "Menggambar bebas", kind: ACTIVITY_KIND.CREATIVE },
  { id: "cook", label: "Memasak sesuatu", kind: ACTIVITY_KIND.CREATIVE },
  { id: "music", label: "Bermain musik atau bernyanyi", kind: ACTIVITY_KIND.CREATIVE },
  { id: "photography", label: "Mengambil foto menarik", kind: ACTIVITY_KIND.CREATIVE },
  { id: "craft", label: "Membuat kerajinan sederhana", kind: ACTIVITY_KIND.CREATIVE },
  { id: "journal", label: "Menulis jurnal", kind: ACTIVITY_KIND.CREATIVE },
  { id: "decorate", label: "Menghias sesuatu", kind: ACTIVITY_KIND.CREATIVE },
  { id: "creative-writing", label: "Menulis cerita pendek", kind: ACTIVITY_KIND.CREATIVE },
]);

export function getActivity(id) {
  return ACTIVITIES.find((activity) => activity.id === id);
}

export function getActivitiesByKind(kind) {
  return ACTIVITIES.filter((activity) => activity.kind === kind);
}

/**
 * Data kategori untuk sistem tab.
 */
export const ACTIVITY_TABS = Object.freeze([
  {
    id: ACTIVITY_KIND.BODY,
    label: "Physical",
  },
  {
    id: ACTIVITY_KIND.SOCIAL,
    label: "Social",
  },
  {
    id: ACTIVITY_KIND.CALM,
    label: "Calm",
  },
  {
    id: ACTIVITY_KIND.CREATIVE,
    label: "Creativity",
  },
]);
