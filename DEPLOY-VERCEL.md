# HaNoioffice — Hướng dẫn deploy lên Vercel

Website tư vấn thuê văn phòng Hà Nội. Stack: **TanStack Start (React 19) + Vite + Nitro**, SSR đầy đủ (tốt cho SEO). Build xuất ra định dạng **Vercel Build Output API v3** nên Vercel tự nhận diện, không cần cấu hình thêm.

---

## 1. Deploy qua GitHub (kéo-thả web cũng được)

Project đã rút gọn còn ~82 file (dưới mốc 100 file/lần của GitHub web), và có sẵn
`vercel.json` ép lệnh cài đặt nên **không lo thiếu file ẩn `.npmrc`**.

**Cách web (quen thuộc):** tạo repo trống trên github.com → kéo-thả toàn bộ file/thư mục
trong gói này vào → Commit. Sau đó vào https://vercel.com → **Add New… → Project** → chọn repo.

**Cách git CLI (nếu muốn):** `git init && git add . && git commit -m "init" && git push`.

Trên Vercel:
3. Để **mặc định** mọi thứ (Vercel tự detect):
   - Framework Preset: *Other* (hoặc tự nhận) — không cần đổi
   - Build Command: `npm run build` (đã set trong `vercel.json`)
   - Install Command: `npm install --legacy-peer-deps` (đã set trong `vercel.json`)
   - Output: tự động (`.vercel/output`)
4. Mở mục **Environment Variables** và thêm các biến ở Mục 3 bên dưới.
5. Bấm **Deploy**.

> **Quan trọng:** giữ nguyên file `vercel.json` (ép `--legacy-peer-deps`). Nếu xoá, bước cài đặt
> của Vercel sẽ lỗi xung đột peerDependency và build fail. File ẩn `.npmrc` cũng có tác dụng tương
> tự khi build ở máy — nên giữ cả hai, nhưng chỉ `vercel.json` là đủ cho Vercel.

## 2. Cách deploy bằng Vercel CLI (không cần GitHub)

```bash
npm i -g vercel
vercel            # lần đầu: làm theo hướng dẫn liên kết project
vercel --prod     # deploy bản production
```

---

## 3. Biến môi trường cần đặt trên Vercel

Vào **Project → Settings → Environment Variables**. Chi tiết xem file `.env.example`.

| Biến | Bắt buộc | Ví dụ | Tác dụng |
|------|----------|-------|----------|
| `VITE_SITE_URL` | Nên có | `https://hanoioffice.vn` | Domain dùng cho canonical, OG, sitemap (không có `/` cuối) |
| `VITE_LEAD_WEBHOOK_URL` | **Quan trọng** | URL webhook n8n/GHL | Nhận lead từ form gửi về. Bỏ trống = lead chỉ log ở console |
| `VITE_GA_ID` | Tuỳ chọn | `G-XXXXXXXXXX` | Google Analytics 4 |
| `VITE_FB_PIXEL_ID` | Tuỳ chọn | `123456789012345` | Meta Pixel (cho Meta Ads + theo dõi sự kiện Lead) |
| `VITE_GTM_ID` | Tuỳ chọn | `GTM-XXXXXXX` | Google Tag Manager |

> Các biến `VITE_` được nhúng lúc **build**. Sau khi thêm/sửa env phải **Redeploy** mới có hiệu lực.

### Lead form gửi gì về webhook?
Form POST JSON dạng:
```json
{
  "type": "lead_form",        // hoặc "lead_quick"
  "name": "Nguyễn Văn A",
  "phone": "0912345678",
  "email": "", "company": "", "district": "", "area": "", "budget": "", "time": "", "note": "",
  "score": 8,                  // điểm chất lượng lead (tự tính)
  "consent": true,
  "source": "hanoioffice.vn",
  "ts": "2026-06-07T..."
}
```
→ Cắm thẳng vào webhook n8n → định tuyến tạo contact/opportunity trong GoHighLevel.

---

## 4. Sau khi deploy — checklist SEO

- [ ] Trỏ domain `hanoioffice.vn` vào Vercel (Settings → Domains).
- [ ] Cập nhật lại `VITE_SITE_URL` đúng domain thật rồi Redeploy.
- [ ] Sửa domain trong `public/robots.txt` và `public/sitemap.xml` nếu khác `hanoioffice.vn`.
- [ ] Thêm site vào **Google Search Console** → Submit `sitemap.xml`.
- [ ] Kiểm tra dữ liệu có cấu trúc: https://search.google.com/test/rich-results
- [ ] Kiểm tra OG (share Facebook/Zalo): https://developers.facebook.com/tools/debug/
- [ ] Đăng ký **Google Business Profile** cho địa chỉ thật (cực mạnh cho local SEO).

---

## 5. Chạy & phát triển local

```bash
npm install        # .npmrc đã bật legacy-peer-deps
npm run dev        # chạy dev server
npm run build      # build production (ra .vercel/output)
```

Cần build cho nền tảng khác? Sửa `nitro.preset` trong `vite.config.ts`:
`"vercel"` → `"netlify"` / `"cloudflare-module"` / `"node-server"`.

---

Toàn bộ thay đổi đã thực hiện xem trong `CHANGELOG-NANG-CAP.md`.
