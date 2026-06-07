// Cấu hình site — đọc từ biến môi trường (đặt trong Vercel → Settings → Environment Variables).
// Các biến có tiền tố VITE_ sẽ được nhúng vào client lúc build (KHÔNG đặt secret ở đây).
//
//   VITE_SITE_URL          — domain chính, vd: https://hanoioffice.vn
//   VITE_LEAD_WEBHOOK_URL  — webhook n8n/GHL nhận lead từ form
//   VITE_GA_ID             — Google Analytics 4, vd: G-XXXXXXXXXX
//   VITE_FB_PIXEL_ID       — Meta (Facebook) Pixel ID
//   VITE_GTM_ID            — Google Tag Manager, vd: GTM-XXXXXXX

const env = import.meta.env as Record<string, string | undefined>;

function clean(v: string | undefined): string {
  return (v ?? "").trim().replace(/\/+$/, "");
}

export const SITE_URL = clean(env.VITE_SITE_URL) || "https://hanoioffice.vn";
export const LEAD_WEBHOOK_URL = (env.VITE_LEAD_WEBHOOK_URL ?? "").trim();
export const GA_ID = (env.VITE_GA_ID ?? "").trim();
export const FB_PIXEL_ID = (env.VITE_FB_PIXEL_ID ?? "").trim();
export const GTM_ID = (env.VITE_GTM_ID ?? "").trim();
