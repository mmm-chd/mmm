// Initial activity catalog owned by the backend. The list is the current
// Website catalog (apps/web/src/config/activities.js) so no activity is lost;
// it is configuration and may evolve without schema changes.

export const ACTIVITY_KINDS = Object.freeze([
  "body",
  "social",
  "calm",
  "creative"
]);

const KIND = new Set(ACTIVITY_KINDS);

export const ACTIVITIES = Object.freeze([
  { id: "walk", label: "Jalan santai", kind: "body" },
  { id: "stretch", label: "Peregangan badan", kind: "body" },
  { id: "sunlight", label: "Menikmati sinar matahari", kind: "body" },
  { id: "dance", label: "Menari mengikuti musik", kind: "body" },
  { id: "light-exercise", label: "Olahraga ringan", kind: "body" },
  { id: "bike", label: "Bersepeda santai", kind: "body" },
  { id: "water-plants", label: "Menyiram tanaman", kind: "body" },
  { id: "tidy-room", label: "Merapikan kamar", kind: "body" },

  { id: "call-friend", label: "Menghubungi teman", kind: "social" },
  { id: "chat-home", label: "Mengobrol dengan keluarga", kind: "social" },
  { id: "eat-together", label: "Makan bersama", kind: "social" },
  { id: "play-together", label: "Bermain bersama teman", kind: "social" },
  { id: "share-story", label: "Berbagi cerita hari ini", kind: "social" },
  { id: "help-someone", label: "Membantu seseorang", kind: "social" },
  { id: "say-thanks", label: "Mengucapkan terima kasih", kind: "social" },
  { id: "spend-time", label: "Menghabiskan waktu bersama", kind: "social" },

  { id: "read", label: "Membaca buku", kind: "calm" },
  { id: "warm-bath", label: "Mandi air hangat", kind: "calm" },
  { id: "tea", label: "Menikmati minuman hangat", kind: "calm" },
  { id: "deep-breath", label: "Mengatur napas perlahan", kind: "calm" },
  { id: "listen-nature", label: "Mendengarkan suara alam", kind: "calm" },
  { id: "quiet-time", label: "Menikmati waktu tenang", kind: "calm" },
  { id: "watch-sunset", label: "Menikmati matahari terbenam", kind: "calm" },
  { id: "rest-eyes", label: "Mengistirahatkan mata", kind: "calm" },

  { id: "doodle", label: "Menggambar bebas", kind: "creative" },
  { id: "cook", label: "Memasak sesuatu", kind: "creative" },
  { id: "music", label: "Bermain musik atau bernyanyi", kind: "creative" },
  { id: "photography", label: "Mengambil foto menarik", kind: "creative" },
  { id: "craft", label: "Membuat kerajinan sederhana", kind: "creative" },
  { id: "journal", label: "Menulis jurnal", kind: "creative" },
  { id: "decorate", label: "Menghias sesuatu", kind: "creative" },
  { id: "creative-writing", label: "Menulis cerita pendek", kind: "creative" }
]);

const BY_ID = new Map(ACTIVITIES.map((activity) => [activity.id, activity]));

export function isActivityKind(kind) {
  return KIND.has(kind);
}

export function getActivity(id) {
  return BY_ID.get(id) ?? null;
}

export function activitiesByKind(kind) {
  return ACTIVITIES.filter((activity) => activity.kind === kind);
}

/** All activities, one kind, or null for an unknown kind. */
export function listActivities(kind) {
  if (kind === undefined || kind === null) return ACTIVITIES;
  if (!isActivityKind(kind)) return null;

  return activitiesByKind(kind);
}
