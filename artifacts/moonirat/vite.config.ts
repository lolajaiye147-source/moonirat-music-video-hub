import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: {
    server: { host: "0.0.0.0", allowedHosts: true },
    preview: { host: "0.0.0.0", allowedHosts: true },
  },
  nitro: process.env.VERCEL
    ? { preset: "vercel" }
    : {
        preset: "node-server",
        output: { dir: "dist", serverDir: "dist/server", publicDir: "dist/client" },
      },
  tanstackStart: {
    server: { entry: "server" },
  },
});
