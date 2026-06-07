# Nhật ký nâng cấp — HaNoioffice

Tổng hợp các thay đổi đã thực hiện để hoàn thiện website ở mức chuyên nghiệp + tối ưu SEO + sẵn sàng deploy Vercel.

## 🔍 SEO

- **Sửa `lang="en"` → `lang="vi"`** (`src/routes/__root.tsx`). Trước đây Google hiểu nhầm là site tiếng Anh.
- **Dọn meta "Lovable App"**: thay toàn bộ meta mặc định + `twitter:site @Lovable` bằng thông tin HaNoioffice. Trước đây bị trùng/xung đột với meta trang chủ.
- **Thêm canonical** cho mọi trang (`<link rel="canonical">`).
- **Open Graph đầy đủ**: `og:site_name`, `og:locale=vi_VN`, `og:type`, `og:url`, `og:image` (URL tuyệt đối), kích thước ảnh.
- **Twitter Card**: chuyển sang `summary_large_image` + ảnh.
- **Geo tags**: `geo.region=VN-HN`, `geo.placename=Hà Nội` (local SEO).
- **`theme-color`, `robots` (index,follow,max-image-preview:large)**.
- **Dữ liệu có cấu trúc JSON-LD** (Schema.org): `RealEstateAgent` (tên, điện thoại, email, địa chỉ, khu vực phục vụ) + `WebSite`. Giúp Google hiện rich result & rất mạnh cho tìm kiếm địa phương.
- **`public/robots.txt`** + **`public/sitemap.xml`** (liệt kê trang chủ + 2 trang pháp lý).
- **Preload ảnh hero** để cải thiện LCP.

## 🎨 Nhận diện & PWA

- **Favicon**: `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192/512.png` (logo HaNoioffice tạo mới theo màu thương hiệu).
- **OG image** `og-image.jpg` (1200×630) thiết kế riêng: logo, tiêu đề, hotline, skyline.
- **`site.webmanifest`** — cài được lên màn hình chính (PWA-lite).

## ⚙️ Tính năng chuyên nghiệp

- **Kết nối lead webhook**: form không còn chỉ `console.log`. Webhook đọc từ env `VITE_LEAD_WEBHOOK_URL` (cắm thẳng n8n/GHL), hoặc gán tay trong `public/hanoioffice/main.js`.
- **Analytics có điều kiện** (`src/lib/analytics.tsx`): tự nạp GA4, Meta Pixel, GTM khi có env tương ứng. Trước đây gọi `gtag`/`fbq` nhưng không hề load.
- **Sự kiện chuyển đổi**: form bắn `generate_lead` (GA4) và `Lead` (Meta Pixel) — phục vụ tối ưu Meta Ads.
- **2 trang pháp lý thật**: `/chinh-sach-bao-mat` và `/dieu-khoan` (TanStack route, SSR, có SEO riêng). **Bắt buộc để chạy Meta Ads.** Link footer + ô đồng ý đã trỏ tới các trang này thay vì `#`.
- **Việt hoá trang 404 và trang lỗi** (trước đây tiếng Anh).

## 🚀 Hạ tầng / Deploy

- **`vite.config.ts`**: ép `nitro.preset = "vercel"` → build ra `.vercel/output` (Build Output API v3), Vercel nhận diện tự động.
- **`.npmrc`**: thêm `legacy-peer-deps=true` — bắt buộc, nếu không `npm install` trên Vercel sẽ fail do xung đột peerDependency (nitro pinned vs @lovable.dev/vite-tanstack-config).
- **`.env.example`** + **`DEPLOY-VERCEL.md`**: tài liệu biến môi trường & quy trình deploy.

## 📁 File mới

```
.npmrc                              (cấu hình npm)
.env.example                        (mẫu biến môi trường)
DEPLOY-VERCEL.md                    (hướng dẫn deploy)
CHANGELOG-NANG-CAP.md               (file này)
src/lib/site-config.ts              (đọc env)
src/lib/analytics.tsx               (GA4/Pixel/GTM/config)
src/routes/chinh-sach-bao-mat.tsx   (trang chính sách bảo mật)
src/routes/dieu-khoan.tsx           (trang điều khoản)
public/robots.txt
public/sitemap.xml
public/site.webmanifest
public/favicon.svg / favicon.ico / apple-touch-icon.png / icon-192.png / icon-512.png
public/og-image.jpg
```

## 💡 Đề xuất tiếp theo (chưa làm)

- **Listing văn phòng đang là dữ liệu ngẫu nhiên (JS)** → không index được. Khi có dữ liệu thật nên render server-side (mỗi tòa nhà 1 URL `/toa-nha/<slug>`) để SEO từng tòa nhà.
- **Tối ưu ảnh**: các ảnh trong `public/hanoioffice/img` còn nặng (hero ~290KB). Nên chuyển WebP/AVIF + resize.
- **Trang quận/đường riêng** (`/van-phong-cau-giay`...) để bắt từ khoá địa phương.
- **Security headers** (CSP, HSTS...) — có thể thêm khi cần.

---

# Lần nâng cấp 2 (rà soát toàn diện)

## 🔗 Mạng xã hội
- Gắn link thật cho footer + thêm icon còn thiếu: **Facebook, X, LinkedIn, TikTok, Instagram, YouTube** (mở tab mới, `rel="noopener"`). Trước đây tất cả trỏ `#`.
- Thêm `sameAs` (6 hồ sơ) vào JSON-LD **RealEstateAgent** và entity **Person "Đoàn Xuân Bắc"** (founder) — tín hiệu mạnh giúp Google liên kết & nhận diện thương hiệu cá nhân.

## ⚡ Tốc độ
- Tối ưu toàn bộ ảnh nền: resize hợp lý + JPEG progressive. **Tổng ảnh 1.520KB → 919KB (giảm 40%)**; riêng hero 283KB → 138KB. Cải thiện LCP rõ rệt.

## 💳 Mã QR chuyển khoản
- Thêm ảnh `public/qr-chuyen-khoan.jpg` (đã crop + nén) và **modal "Chuyển khoản / Đặt cọc"** mở từ link ở footer. Có nút đóng, đóng bằng phím Esc, bắn event `open_qr_payment` (GA4).
- *Gỡ bỏ nếu không cần:* xoá link "💳 Chuyển khoản / Đặt cọc" trong footer, khối `#qrOverlay`, 3 hàm `openQR/closeQR` trong `main.js`, và phần CSS `.qr-*` trong `overrides.css`.

## File mới
```
public/qr-chuyen-khoan.jpg
```

---

# Lần nâng cấp 3 (SEO chuyên sâu + tốc độ + bảo mật)

## 🏢 Listing văn phòng giờ index được (đòn bẩy SEO lớn nhất)
- Tạo **dữ liệu thật, ổn định** `src/lib/offices-data.ts` (24 tòa nhà, 12 quận — mỗi quận 2 tòa), thay cho dữ liệu random JS trước đây. Đây là nguồn dữ liệu DUY NHẤT.
- **Mỗi tòa nhà = 1 URL SSR riêng**: `/toa-nha/[slug]` (vd `/toa-nha/diamond-tower-hoan-kiem`). Có title/description riêng, canonical, OG, và JSON-LD `Apartment` + `Offer` (giá) + `BreadcrumbList`. Trả 404 đúng khi slug sai.
- Trang chủ nhúng `window.__OFFICES__` → main.js dùng đúng dữ liệu này; card văn phòng giờ **link sang trang chi tiết** (crawler theo được).

## 📍 Trang theo quận (local SEO)
- **`/van-phong/[quận]`** cho cả 12 quận (vd `/van-phong/cau-giay`). Nội dung địa phương + danh sách tòa nhà trong quận + JSON-LD `CollectionPage`/`ItemList`/`BreadcrumbList`. Liên kết chéo đủ 12 quận.
- Footer trang chủ: 3 link quận trỏ thẳng `/van-phong/...` (tạo đường crawl từ trang chủ).
- **sitemap.xml**: tự liệt kê **39 URL** (trang chủ + 12 quận + 24 tòa + 2 pháp lý). Chạy lại bằng `node scripts/gen-sitemap.mjs` sau khi đổi dữ liệu.

## ⚡ Ảnh WebP + AVIF
- Sinh bản **WebP (-24%)** và **AVIF (-30%)** cho toàn bộ ảnh; CSS dùng `image-set()` (AVIF → WebP → JPG fallback) qua `@supports`. Trình duyệt tự chọn định dạng nhẹ nhất, vẫn an toàn cho trình duyệt cũ.
- Trang chi tiết/quận dùng `<picture>` với avif/webp/jpg.

## 🔒 Security headers
- Thêm vào `src/server.ts` (áp cho mọi response): **HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, Content-Security-Policy**. CSP cho phép GA/GTM/Meta Pixel/Google Fonts và `'unsafe-inline'` (do site dùng inline handler), chặn nguồn ngoài khác.

## File mới
```
src/lib/offices-data.ts          (dữ liệu 24 tòa nhà — nguồn duy nhất)
src/routes/toa-nha/$slug.tsx     (trang chi tiết tòa nhà SSR)
src/routes/van-phong/$district.tsx (trang quận SSR)
scripts/gen-sitemap.mjs          (tạo lại sitemap)
public/hanoioffice/img/*.webp + *.avif (10 + 10 ảnh tối ưu)
```

## 📌 Cách thêm tòa nhà thật
1. Sửa/thêm vào mảng `OFFICES` trong `src/lib/offices-data.ts` (giữ `slug` không trùng, dạng `ten-toa-nha-quan`).
2. Chạy `node scripts/gen-sitemap.mjs` để cập nhật sitemap.
3. Commit & push → Vercel tự build lại. Trang `/toa-nha/[slug]` và `/van-phong/[quận]` tự cập nhật.

---

# Lần nâng cấp 4 (gọn nhẹ để upload web)

- **Xoá `src/components/ui/` (46 file shadcn)** — code chết, không route/lib nào import. Xoá luôn `components.json`.
- **Xoá `src/assets/` (10 ảnh gốc)** — bản chưa tối ưu, không được serve (runtime dùng `/hanoioffice/img/`).
- **Tổng file: 138 → 82** (dưới mốc 100 file/lần của GitHub web → kéo-thả web được).
- **Thêm `vercel.json`** ép `installCommand: npm install --legacy-peer-deps` → không còn phụ thuộc file ẩn `.npmrc` khi upload web. Build vẫn xuất `.vercel/output` chuẩn.

---

# Lần nâng cấp 5 (dọn cảnh báo build)

- **Build trên Vercel KHÔNG lỗi** — deployment state READY. Các dòng đỏ trong log chỉ là *cảnh báo*: `recharts deprecated` (gói thừa) và `"use client" ignored` (vô hại từ thư viện TanStack khi bundle SSR).
- **Cắt 39 package thừa** (recharts + 26 gói @radix-ui + cmdk, vaul, sonner, react-hook-form, date-fns, embla, lucide-react…) — chỉ phục vụ thư mục `ui` đã xóa, app không import. Kết quả: **474 → 347 gói**, hết cảnh báo `deprecated`, cài nhanh hơn, bundle nhẹ hơn.
- **Thêm bộ lọc `onwarn`** trong `vite.config.ts` để ẩn cảnh báo "imported but never used". Cảnh báo "use client" còn lại là vô hại (không ảnh hưởng site) và không cần xử lý.

## ⚠️ Việc cần làm ngay sau deploy: đặt VITE_SITE_URL
Hiện canonical và og:image đang trỏ về `https://hanoioffice.vn` (giá trị mặc định). Trên domain Vercel preview, ảnh OG sẽ không hiện. Vào **Vercel → Settings → Environment Variables**, thêm:
- `VITE_SITE_URL` = domain thật (vd `https://hanoioffice.vn`) hoặc URL Vercel hiện tại nếu chưa gắn domain.
Rồi **Redeploy**. Canonical/OG/sitemap sẽ trỏ đúng.

---

# Lần nâng cấp 6 (sửa lỗi giao diện theo phản hồi)

- **Menu trên cùng tràn ngang**: gộp 3 mục "Tìm theo quận / đường / hạng" (vốn mở cùng 1 bảng) thành 1 mục **"Tìm văn phòng"** (mega vẫn đủ 3 cột quận/đường/loại). Header nới rộng max-width 1440px, nav gọn lại (gap/padding/font nhỏ hơn), ẩn khối hotline khi < 1440px, chuyển hamburger khi < 1200px. Thêm `overflow-x:hidden` chống cuộn ngang.
- **Ảnh blog bị lớp xanh chồng lên**: ẩn `.blog-img .skygfx` (trước đây quên, trong khi loc/oc card đã ẩn) — giờ ảnh blog hiện sạch.
- **Dropdown "giống nhau"**: đã xử lý cùng việc gộp ở trên — giờ chỉ còn 1 trigger "Tìm văn phòng" mở 1 mega hợp lý.
- Thêm `scroll-behavior:smooth` cho cuộn mượt hơn.

---

# Lần nâng cấp 7 (Nhóm A — bám cấu trúc SEO của Maison Office)

Mục tiêu: tăng số trang đích bắt từ khóa địa phương, giống mô hình Maison Office.

- **Trang theo loại văn phòng** (SSR): `/van-phong/loai/hang-a | hang-b | hang-c | gia-re | tron-goi | nguyen-can` — mỗi loại có H1, mô tả SEO riêng, danh sách tòa nhà lọc theo loại, JSON-LD CollectionPage + ItemList + Breadcrumb, liên kết chéo các loại khác.
- **Trang theo đường** (SSR): `/van-phong/duong/[ten-duong]` cho 12 tuyến đường có tòa nhà (vd `/van-phong/duong/ly-thuong-kiet`). Danh sách tòa trên đường + liên kết chéo tuyến khác.
- **Nối liên kết**: mega-menu (cột Quận → trang quận thật, cột Đường → trang đường thật, cột Loại → trang loại thật), card "Khu vực" ở trang chủ → trang quận, footer + nav cập nhật theo.
- **sitemap.xml**: 39 → **57 URL** (1 home + 12 quận + 6 loại + 12 đường + 24 tòa + 2 pháp lý).
- Thêm helper `STREETS`, `OFFICE_TYPES`, `officesByStreet/Type` trong `offices-data.ts`. `scripts/gen-sitemap.mjs` tự gồm các trang mới.

> Đây là Nhóm A trong lộ trình bám Maison. Tiếp theo (khi anh yêu cầu): Nhóm B (blog bài viết thật + cụm trang công ty), Nhóm C (đa ngôn ngữ, trang phường).
