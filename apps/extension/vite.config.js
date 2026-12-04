
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],

  define: {
    "process.env.NODE_ENV": JSON.stringify("production")
  },

  build: {
    outDir: "dist",
    emptyOutDir: true,

    lib: {
      entry: resolve(__dirname, "src/content.jsx"),
      name: "Terrarium",
      formats: ["iife"],
      fileName: () => "content.js"
    },

    cssCodeSplit: false,

    rollupOptions: {
      output: {
        inlineDynamicImports: true
      }
    }
  }
});
