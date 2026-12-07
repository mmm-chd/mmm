import { ACTIVITY_KIND } from "@/domain/types";

/**
 * @typedef {Object} Activity
 * @property {string} id      stable, never change once released
 * @property {string} label   shown to the user (Indonesian)
 * @property {import("@/domain/types").ActivityKind} kind
 */

/** @type {readonly Activity[]} */
export const ACTIVITIES = Object.freeze([
  { id: "walk", label: "Jalan santai 10 menit", kind: ACTIVITY_KIND.BODY },
  { id: "stretch", label: "Peregangan ringan", kind: ACTIVITY_KIND.BODY },
  { id: "sunlight", label: "Berjemur sebentar di luar", kind: ACTIVITY_KIND.BODY },

  { id: "call-friend", label: "Telepon atau kirim pesan ke teman", kind: ACTIVITY_KIND.SOCIAL },
  { id: "chat-home", label: "Ngobrol dengan orang di rumah", kind: ACTIVITY_KIND.SOCIAL },
  { id: "eat-together", label: "Makan bersama tanpa gadget", kind: ACTIVITY_KIND.SOCIAL },

  { id: "read", label: "Membaca beberapa halaman", kind: ACTIVITY_KIND.CALM },
  { id: "warm-bath", label: "Mandi air hangat", kind: ACTIVITY_KIND.CALM },
  { id: "tea", label: "Minum teh tanpa layar", kind: ACTIVITY_KIND.CALM },

  { id: "doodle", label: "Menggambar atau mencoret-coret", kind: ACTIVITY_KIND.CREATIVE },
  { id: "cook", label: "Memasak sesuatu", kind: ACTIVITY_KIND.CREATIVE },
  { id: "music", label: "Bermain alat musik atau bernyanyi", kind: ACTIVITY_KIND.CREATIVE },
]);

export function getActivity(id) {
  return ACTIVITIES.find((a) => a.id === id);
}