import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { HANOIOFFICE_HTML } from "@/lib/hanoioffice-html";
import { SITE_URL } from "@/lib/site-config";
import { OFFICES } from "@/lib/offices-data";

const PHONE = "+84918281726";

// Hồ sơ mạng xã hội — dùng cho sameAs (giúp Google liên kết thực thể thương hiệu).
const SOCIAL_PROFILES = [
  "https://www.facebook.com/doanxuanbacai/",
  "https://x.com/doanxuanbacit",
  "https://www.linkedin.com/in/doanxuanbacit/",
  "https://www.tiktok.com/@doanxuanbacit",
  "https://www.instagram.com/doanxuanbac84/",
  "https://www.youtube.com/@doanxuanbacit",
];

// Dữ liệu có cấu trúc (Schema.org) — giúp Google hiểu doanh nghiệp & hiện rich result.
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RealEstateAgent",
      "@id": `${SITE_URL}/#business`,
      name: "HaNoioffice",
      description:
        "Đơn vị tư vấn thuê văn phòng tại Hà Nội: tìm kiếm, so sánh, khảo sát và đàm phán văn phòng hạng A, B, C và trọn gói theo đúng nhu cầu.",
      url: SITE_URL,
      logo: `${SITE_URL}/icon-512.png`,
      image: `${SITE_URL}/og-image.jpg`,
      telephone: PHONE,
      email: "info@hanoioffice.vn",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hà Nội",
        addressCountry: "VN",
      },
      areaServed: { "@type": "City", name: "Hà Nội" },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: PHONE,
        contactType: "customer service",
        areaServed: "VN",
        availableLanguage: ["Vietnamese"],
      },
      founder: { "@id": `${SITE_URL}/#xuanbac` },
      sameAs: SOCIAL_PROFILES,
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#xuanbac`,
      name: "Đoàn Xuân Bắc",
      jobTitle: "Chuyên gia tư vấn thuê văn phòng",
      worksFor: { "@id": `${SITE_URL}/#business` },
      telephone: PHONE,
      sameAs: SOCIAL_PROFILES,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "HaNoioffice",
      inLanguage: "vi-VN",
      publisher: { "@id": `${SITE_URL}/#business` },
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HaNoioffice — Tư vấn thuê văn phòng Hà Nội nhanh, minh bạch, đúng nhu cầu" },
      {
        name: "description",
        content:
          "HaNoioffice tư vấn thuê văn phòng tại Hà Nội: tìm kiếm, so sánh, khảo sát và đàm phán văn phòng hạng A, B, C, trọn gói theo đúng vị trí, diện tích và ngân sách. Hotline 0918281726.",
      },
      {
        name: "keywords",
        content:
          "cho thuê văn phòng Hà Nội, văn phòng hạng A, văn phòng Cầu Giấy, văn phòng Hoàn Kiếm, văn phòng trọn gói, tư vấn thuê văn phòng",
      },
      { property: "og:title", content: "HaNoioffice — Tư vấn thuê văn phòng Hà Nội" },
      {
        property: "og:description",
        content: "Tìm kiếm, so sánh, khảo sát và đàm phán văn phòng phù hợp tại Hà Nội. Báo giá nhanh trong 24h.",
      },
      { property: "og:url", content: SITE_URL },
      {
        name: "twitter:title",
        content: "HaNoioffice — Tư vấn thuê văn phòng Hà Nội",
      },
      {
        name: "twitter:description",
        content: "Tìm kiếm, so sánh, khảo sát và đàm phán văn phòng phù hợp tại Hà Nội. Báo giá nhanh trong 24h.",
      },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/` },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Be+Vietnam+Pro:wght@300;400;500;600;700&display=swap",
      },
      { rel: "preload", as: "image", href: "/hanoioffice/img/hero-skyline.jpg" },
      { rel: "stylesheet", href: "/hanoioffice/style.css" },
      { rel: "stylesheet", href: "/hanoioffice/overrides.css" },
    ],
  }),
  component: Index,
});

function Index() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = document.createElement("script");
    s.src = "/hanoioffice/main.js";
    s.defer = true;
    document.body.appendChild(s);
    return () => {
      document.body.removeChild(s);
    };
  }, []);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      <script
        dangerouslySetInnerHTML={{ __html: `window.__OFFICES__=${JSON.stringify(OFFICES)};` }}
      />
      <div ref={ref} dangerouslySetInnerHTML={{ __html: HANOIOFFICE_HTML }} />
    </>
  );
}

