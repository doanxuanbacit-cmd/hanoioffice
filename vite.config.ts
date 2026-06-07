// @lovable.dev/vite-tanstack-config already includes tanstackStart, viteReact, tailwindcss,
// tsConfigPaths, nitro, env injection, @ alias, dedupe, error loggers, sandbox detection.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  // Build cho Vercel: xuat ra .vercel/output (Build Output API v3).
  // Doi "vercel" -> "netlify" / "cloudflare-module" / "node-server" cho nen tang khac.
  nitro: { preset: "vercel" },
  // An cac canh bao vo hai khi bundle (chi thi "use client"/"use server" cua thu vien
  // va cac import khong dung) de log build sach. Moi canh bao khac van hien binh thuong.
  vite: {
    build: {
      rollupOptions: {
        onwarn(warning, defaultHandler) {
          if (warning.code === "MODULE_LEVEL_DIRECTIVE") return;
          if (
            warning.code === "UNUSED_EXTERNAL_IMPORT" &&
            typeof warning.message === "string" &&
            warning.message.includes("@tanstack/")
          )
            return;
          defaultHandler(warning);
        },
      },
    },
  },
});
