import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  getTypeBySlug,
  officesByType,
  OFFICE_TYPES,
  type Office,
} from "@/lib/offices-data";
import { SITE_URL } from "@/lib/site-config";

export const Route = createFileRoute("/van-phong/loai/$type")({
  loader: ({ params }) => {
    const type = getTypeBySlug(params.type);
    if (!type) throw notFound();
    return { type, offices: officesByType(params.type) };
  },
  head: ({ loaderData }) => {
    const t = loaderData?.type;
    if (!t) return {};
    const url = `${SITE_URL}/van-phong/loai/${t.slug}`;
    const title = `${t.heading} — Giá tốt 2026 | HaNoioffice`;
    const desc = t.intro.slice(0, 160);
    const offices = loaderData?.offices ?? [];
    const ld = {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "CollectionPage", name: title, description: desc, url },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: t.heading, item: url },
          ],
        },
        {
          "@type": "ItemList",
          itemListElement: offices.map((o, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/toa-nha/${o.slug}`,
            name: o.name,
          })),
        },
      ],
    };
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:url", content: url },
        { name: "robots", content: "index, follow" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(ld) }],
    };
  },
  notFoundComponent: () => (
    <main style={mainStyle}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "40px 20px" }}>
        <h1 style={{ fontSize: 28, color: "#071827" }}>Không tìm thấy loại văn phòng</h1>
        <Link to="/" style={linkStyle}>← Về trang chủ</Link>
      </div>
    </main>
  ),
  component: TypePage,
});

const mainStyle: React.CSSProperties = {
  background: "#F6F8FB",
  minHeight: "100vh",
  color: "#111827",
  fontFamily: "'Be Vietnam Pro', system-ui, sans-serif",
};
const linkStyle: React.CSSProperties = { color: "#2DA8FF", fontWeight: 600, textDecoration: "none" };

function TypePage() {
  const { type: t, offices } = Route.useLoaderData();

  return (
    <main style={mainStyle}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 20px 80px" }}>
        <nav style={{ fontSize: 13, color: "#667085", marginBottom: 16 }}>
          <Link to="/" style={linkStyle}>Trang chủ</Link>
          {" / "}
          <span>{t.name}</span>
        </nav>

        <h1 style={{ fontSize: 32, fontWeight: 800, color: "#071827", margin: "0 0 12px" }}>
          {t.heading}
        </h1>
        <p style={{ color: "#475467", maxWidth: 780, lineHeight: 1.7, margin: "0 0 8px" }}>{t.intro}</p>
        <p style={{ color: "#667085", fontSize: 14, margin: "0 0 26px" }}>
          {offices.length > 0
            ? `Đang hiển thị ${offices.length} tòa nhà tiêu biểu.`
            : "Liên hệ HaNoioffice để nhận danh sách phù hợp."}
        </p>

        {offices.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16 }}>
            {offices.map((o: Office) => (
              <Link
                key={o.id}
                to="/toa-nha/$slug"
                params={{ slug: o.slug }}
                style={{ background: "#fff", borderRadius: 16, overflow: "hidden", border: "1px solid #eef2f6", textDecoration: "none", display: "block" }}
              >
                <picture>
                  <source srcSet={`/hanoioffice/img/bld-${o.img}.avif`} type="image/avif" />
                  <source srcSet={`/hanoioffice/img/bld-${o.img}.webp`} type="image/webp" />
                  <img
                    src={`/hanoioffice/img/bld-${o.img}.jpg`}
                    alt={`Văn phòng ${o.name} - ${t.name}`}
                    width={400}
                    height={220}
                    loading="lazy"
                    style={{ width: "100%", height: 160, objectFit: "cover", display: "block" }}
                  />
                </picture>
                <div style={{ padding: 16 }}>
                  <div style={{ fontWeight: 700, color: "#071827" }}>{o.name}</div>
                  <div style={{ fontSize: 13, color: "#667085", margin: "4px 0 8px" }}>📍 {o.address}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ color: "#2DA8FF", fontWeight: 800 }}>${o.price}<small style={{ color: "#667085", fontWeight: 500 }}>/m²</small></span>
                    <span style={{ fontSize: 12, background: "#071827", color: "#fff", padding: "3px 10px", borderRadius: 14, fontWeight: 700 }}>Hạng {o.cls}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div style={{ background: "#071827", borderRadius: 18, padding: "26px 24px", color: "#fff", marginTop: 36 }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, margin: "0 0 6px" }}>Cần tư vấn {t.name.toLowerCase()}?</h2>
          <p style={{ color: "#c8d6e4", margin: "0 0 16px" }}>
            Để lại yêu cầu, chuyên gia HaNoioffice gửi danh sách phù hợp và báo giá trong 24h.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <a href="tel:0918281726" style={{ background: "#D6A84F", color: "#071827", padding: "12px 22px", borderRadius: 10, fontWeight: 700, textDecoration: "none" }}>
              Gọi 0918 281 726
            </a>
            <Link to="/" hash="lead" style={{ border: "1px solid rgba(255,255,255,.3)", color: "#fff", padding: "12px 22px", borderRadius: 10, fontWeight: 600, textDecoration: "none" }}>
              Gửi yêu cầu thuê →
            </Link>
          </div>
        </div>

        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#071827", margin: "36px 0 12px" }}>
          Loại văn phòng khác
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {OFFICE_TYPES.filter((x) => x.slug !== t.slug).map((x) => (
            <Link
              key={x.slug}
              to="/van-phong/loai/$type"
              params={{ type: x.slug }}
              style={{ background: "#fff", border: "1px solid #eef2f6", borderRadius: 20, padding: "6px 14px", fontSize: 14, color: "#334155", textDecoration: "none" }}
            >
              Văn phòng {x.name}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
