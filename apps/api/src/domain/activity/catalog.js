// Initial activity catalog owned by the backend. The list is the current
// Website catalog (apps/web/src/config/activities.js) so no activity is lost;
// it is configuration and may evolve without schema changes.
//
// kind   = structural group used to assign one activity per group per day.
// tags   = preference dimensions (from the existing onboarding options) used to
//          prioritize candidates. They never exclude activities by themselves.

export const ACTIVITY_KINDS = Object.freeze([
  "body",
  "social",
  "calm",
  "creative"
]);

export const FOG_ACTIVITY_ID = "clean-fog";

export const ACTIVITY_TAGS = Object.freeze([
  "mindfulness",
  "relaxation",
  "movement",
  "reflection",
  "self-care",
  "quiet",
  "cozy",
  "playful",
  "kindness",
  "social-connection",
  "community"
]);

const KIND = new Set(ACTIVITY_KINDS);

export const ACTIVITIES = Object.freeze([
  { id: "walk", label: "Jalan santai", kind: "body", tags: ["movement", "relaxation"], active: true },
  { id: "stretch", label: "Peregangan badan", kind: "body", tags: ["movement", "self-care"], active: true },
  { id: "sunlight", label: "Menikmati sinar matahari", kind: "body", tags: ["relaxation", "quiet"], active: true },
  { id: "dance", label: "Menari mengikuti musik", kind: "body", tags: ["movement", "playful"], active: true },
  { id: "light-exercise", label: "Olahraga ringan", kind: "body", tags: ["movement", "self-care"], active: true },
  { id: "bike", label: "Bersepeda santai", kind: "body", tags: ["movement", "playful"], active: true },
  { id: "water-plants", label: "Menyiram tanaman", kind: "body", tags: ["self-care", "quiet"], active: true },
  { id: "tidy-room", label: "Merapikan kamar", kind: "body", tags: ["movement", "self-care"], active: true },

  { id: "call-friend", label: "Menghubungi teman", kind: "social", tags: ["cozy"], active: true },
  { id: "chat-home", label: "Mengobrol dengan keluarga", kind: "social", tags: ["cozy"], active: true },
  { id: "eat-together", label: "Makan bersama", kind: "social", tags: ["cozy", "playful"], active: true },
  { id: "play-together", label: "Bermain bersama teman", kind: "social", tags: ["playful"], active: true },
  { id: "share-story", label: "Berbagi cerita hari ini", kind: "social", tags: ["reflection", "cozy"], active: true },
  { id: "help-someone", label: "Membantu seseorang", kind: "social", tags: ["kindness", "social-connection", "community"], active: true },
  { id: "say-thanks", label: "Mengucapkan terima kasih", kind: "social", tags: ["reflection"], active: true },
  { id: "spend-time", label: "Menghabiskan waktu bersama", kind: "social", tags: ["cozy"], active: true },

  { id: "read", label: "Membaca buku", kind: "calm", tags: ["quiet", "relaxation"], active: true },
  { id: "warm-bath", label: "Mandi air hangat", kind: "calm", tags: ["relaxation", "self-care"], active: true },
  { id: "tea", label: "Menikmati minuman hangat", kind: "calm", tags: ["relaxation", "cozy"], active: true },
  { id: "deep-breath", label: "Mengatur napas perlahan", kind: "calm", tags: ["mindfulness", "relaxation"], active: true },
  { id: "listen-nature", label: "Mendengarkan suara alam", kind: "calm", tags: ["mindfulness", "quiet", "relaxation"], active: true },
  { id: "quiet-time", label: "Menikmati waktu tenang", kind: "calm", tags: ["quiet", "mindfulness"], active: true },
  { id: "watch-sunset", label: "Menikmati matahari terbenam", kind: "calm", tags: ["quiet", "relaxation"], active: true },
  { id: "rest-eyes", label: "Mengistirahatkan mata", kind: "calm", tags: ["relaxation", "self-care"], active: true },
  { id: FOG_ACTIVITY_ID, label: "Membersihkan uap terrarium", kind: "calm", tags: ["self-care", "mindfulness"], active: true },

  { id: "doodle", label: "Menggambar bebas", kind: "creative", tags: ["playful"], active: true },
  { id: "cook", label: "Memasak sesuatu", kind: "creative", tags: ["self-care", "playful"], active: true },
  { id: "music", label: "Bermain musik atau bernyanyi", kind: "creative", tags: ["playful", "relaxation"], active: true },
  { id: "photography", label: "Mengambil foto menarik", kind: "creative", tags: ["reflection", "playful"], active: true },
  { id: "craft", label: "Membuat kerajinan sederhana", kind: "creative", tags: ["playful", "reflection"], active: true },
  { id: "journal", label: "Menulis jurnal", kind: "creative", tags: ["reflection", "mindfulness"], active: true },
  { id: "decorate", label: "Menghias sesuatu", kind: "creative", tags: ["playful", "self-care"], active: true },
  { id: "creative-writing", label: "Menulis cerita pendek", kind: "creative", tags: ["reflection"], active: true }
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

export function activeActivitiesByKind(kind) {
  return ACTIVITIES.filter(
    (activity) => activity.kind === kind && activity.active
  );
}

/** All activities, one kind, or null for an unknown kind. */
export function listActivities(kind) {
  if (kind === undefined || kind === null) return ACTIVITIES;
  if (!isActivityKind(kind)) return null;

  return activitiesByKind(kind);
}
