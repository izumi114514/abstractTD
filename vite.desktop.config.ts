import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  root: resolve(projectRoot, "desktop"),
  base: "./",
  plugins: [react()],
  build: {
    outDir: resolve(projectRoot, "desktop-dist"),
    emptyOutDir: true,
    target: "chrome130",
  },
});
