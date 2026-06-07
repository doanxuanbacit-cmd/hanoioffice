import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  getDistrictBySlug,
  officesByDistrict,
  DISTRICTS,
  type Office,
} from "@/lib/offices-data";
import { SITE_URL } from "@/lib/site-config";

export const Route = createFileRoute("/van-phong/$district")({
  loader: ({ params }) => {
    const district = getDistrictBySlug(params.district);
    if (!district) throw notFound();
    return { district, offices: officesByDistrict(params.district) };
  },
  head: ({ loaderData }) => {
    const d = loaderData?.district;
    if (!d) return {};
    const url = `${SITE_URL}/van-phong/${d.slug}`;
    const title = `Cho thuê văn phòng ${d.name} — Giá tốt, cập nhật 2026 | HaNoioffice`;
    const desc = `Danh sách văn phòng cho thuê tại ${d.name}, Hà Nội: hạng A, B, C và trọn gói. HaNoioffice tư vấn miễn phí, khảo sát và đàm phán giá tốt nhất. Hotline 0918 281 726.`;
    const offices = loaderData?.offices ?? [];
    const ld = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          name: title,
          description: desc,
          url,
          about: { "@type": "Place", name: `${d.name}, Hà Nội` },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: `Văn phòng ${d.name}`, item: url },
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
        <h1 style={{ fontSize: 28, color: "#071827" }}>Không tìm thấy khu vực</h1>
        <Link to="/" style={linkStyle}>← Về trang chủ</Link>
      </div>
    </main>
  ),
  component: DistrictPage,
});

const mainStyle: React.CSSProperties = {
  background: "#F6F8FB",
  minHeight: "100vh",
  color: "#111827",
  fontFamily: "'Be Vietnam Pro', system-ui, sans-serif",
};
const linkStyle: React.CSSProperties = { color: "#2DA8FF", fontWeight: 600, textDecoration: "none" };

function DistrictPage() {
  const { district: d, offices } = Route.useLoaderData();
  const avail = offices.filter((o: Office) => o.avail).length;
  const minPrice = offices.length ? Math.min(...offices.map((o: Office) => o.price)) : 0;

  return (
    <main style={mainStyle}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 20px 80px" }}>
        <nav style={{ fontSize: 13, color: "#667085", marginBottom: 16 }}>
          <Link to="/" style={linkStyle}>Trang chủ</Link>
          {" / "}
          <span>Văn phòng {d.name}</span>
        </nav>

        <h1 style={{ fontSize: 32, fontWeight: 800, color: "#071827", margin: "0 0 10px" }}>
          Cho thuê văn phòng {d.name}, Hà Nội
        </h1>
        <p style={{ color: "#475467", maxWidth: 760, lineHeight: 1.7, margin: "0 0 8px" }}>
          {d.name} là một trong những khu vực có nhu cầu thuê văn phòng cao tại Hà Nội. HaNoioffice
          tổng hợp các tòa nhà văn phòng hạng A, B, C tại {d.name}, hỗ trợ khảo sát thực tế, so sánh
          và đàm phán giá thuê tốt nhất theo đúng diện tích và ngân sách của doanh nghiệp bạn.
        </p>
        <p style={{ color: "#667085", fontSize: 14, margin: "0 0 26px" }}>
          Đang hiển thị {offices.length} tòa nhà tiêu biểu · {avail} còn trống
          {minPrice ? ` · giá từ $${minPrice}/m²/tháng` : ""}.
        </p>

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
                  alt={`Văn phòng ${o.name} tại ${d.name}`}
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

        <div style={{ background: "#071827", borderRadius: 18, padding: "26px 24px", color: "#fff", marginTop: 36 }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, margin: "0 0 6px" }}>Cần tư vấn văn phòng tại {d.name}?</h2>
          <p style={{ color: "#c8d6e4", margin: "0 0 16px" }}>
            Để lại yêu cầu, chuyên gia HaNoioffice sẽ gửi danh sách phù hợp và báo giá trong 24h.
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
          Thuê văn phòng tại các quận khác
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {DISTRICTS.filter((x) => x.slug !== d.slug).map((x) => (
            <Link
              key={x.slug}
              to="/van-phong/$district"
              params={{ district: x.slug }}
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
