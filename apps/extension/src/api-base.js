const env = import.meta.env || {};

export const API_BASE = (
  env.VITE_API_BASE || "https://api-hesper.vercel.app"
).replace(/\/+$/, "");
