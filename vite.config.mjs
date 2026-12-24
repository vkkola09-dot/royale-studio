import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import { resolve } from "node:path";
export default defineConfig({
  publicDir: false,
  plugins: [tailwind(), viteSingleFile()],
  resolve: { alias: { "@": resolve("src") } },
  esbuild: { jsx: "automatic" },
});
