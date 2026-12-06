import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  ssr: {
    noExternal: ["react-router", "react-router-dom"],
  },
  build: {
    outDir: "dist/server",
    emptyOutDir: true,
  },
});
