// ==========================================
// File Name : vite.config.js
// Project   : NN-IT Solutions
// Purpose   : Vite Configuration
// ==========================================

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
});