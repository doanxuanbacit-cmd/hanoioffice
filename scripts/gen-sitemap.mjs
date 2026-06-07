// Tạo lại public/sitemap.xml từ dữ liệu trong src/lib/offices-data.ts
// Dùng: node scripts/gen-sitemap.mjs   (đặt VITE_SITE_URL nếu domain khác)
import { readFileSync, writeFileSync } from "node:fs";

const BASE = (process.env.VITE_SITE_URL || "https://hanoioffice.vn").replace(/\/+$/, "");
const src = readFileSync(new URL("../src/lib/offices-data.ts", import.meta.url), "utf8");
const grab = (name) => eval(src.match(new RegExp(`export const ${name}[^=]*= (\\[[\\s\\S]*?\\]);`))[1]);
const OFFICES = grab("OFFICES");
const DISTRICTS = grab("DISTRICTS");
const OFFICE_TYPES = grab("OFFICE_TYPES");

// streets có tòa nhà
const slugify = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const STREETS = [...new Set(OFFICES.map((o) => o.street))].map((n) => ({ name: n, slug: slugify(n) }));

const u = (loc, pri, freq) => `  <url>\n    <loc>${BASE}${loc}</loc>\n    <changefreq>${freq}</changefreq>\n    <priority>${pri}</priority>\n  </url>`;

const urls = [
  u("/", "1.0", "daily"),
  ...DISTRICTS.map((d) => u(`/van-phong/${d.slug}`, "0.8", "weekly")),
  ...OFFICE_TYPES.map((t) => u(`/van-phong/loai/${t.slug}`, "0.7", "weekly")),
  ...STREETS.map((s) => u(`/van-phong/duong/${s.slug}`, "0.6", "weekly")),
  ...OFFICES.map((o) => u(`/toa-nha/${o.slug}`, "0.7", "weekly")),
  u("/chinh-sach-bao-mat", "0.3", "yearly"),
  u("/dieu-khoan", "0.3", "yearly"),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
writeFileSync(new URL("../public/sitemap.xml", import.meta.url), xml);
console.log(`sitemap.xml: ${urls.length} URLs (1 home + ${DISTRICTS.length} quận + ${OFFICE_TYPES.length} loại + ${STREETS.length} đường + ${OFFICES.length} tòa + 2 legal)`);
