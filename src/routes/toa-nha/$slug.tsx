import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getOfficeBySlug, officesByDistrict, type Office } from "@/lib/offices-data";
import { SITE_URL } from "@/lib/site-config";

export const Route = createFileRoute("/toa-nha/$slug")({
  loader: ({ params }) => {
    const office = getOfficeBySlug(params.slug);
    if (!office) throw notFound();
    return { office };
  },
  head: ({ loaderData }) => {
    const o = loaderData?.office;
    if (!o) return {};
    const url = `${SITE_URL}/toa-nha/${o.slug}`;
    const title = `Cho thuê văn phòng ${o.name} — ${o.district}, Hà Nội | HaNoioffice`;
    const desc = `${o.name} (${o.address}) — văn phòng hạng ${o.cls}, giá từ $${o.price}/m²/tháng, diện tích trống ${o.area}m². ${o.floors} tầng, ${o.elevators} thang máy. Liên hệ 0918 281 726.`;
    const ld = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Apartment",
          name: o.name,
          description: desc,
          url,
          image: `${SITE_URL}/hanoioffice/img/bld-${o.img}.jpg`,
          address: {
            "@type": "PostalAddress",
            streetAddress: o.address,
            addressLocality: o.district,
            addressRegion: "Hà Nội",
            addressCountry: "VN",
          },
          numberOfRooms: o.floors,
          floorSize: { "@type": "QuantitativeValue", value: o.area, unitCode: "MTK" },
        },
        {
          "@type": "Offer",
          priceCurrency: "USD",
          price: o.price,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: o.price,
            priceCurrency: "USD",
            unitText: "m²/tháng",
          },
          availability: o.avail
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          itemOffered: { "@type": "Apartment", name: o.name },
          seller: { "@type": "RealEstateAgent", name: "HaNoioffice", telephone: "+84918281726" },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE_URL },
            {
              "@type": "ListItem",
              position: 2,
              name: `Văn phòng ${o.district}`,
              item: `${SITE_URL}/van-phong/${o.districtSlug}`,
            },
            { "@type": "ListItem", position: 3, name: o.name, item: url },
          ],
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
        { property: "og:image", content: `${SITE_URL}/hanoioffice/img/bld-${o.img}.jpg` },
        { name: "robots", content: "index, follow" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(ld) }],
    };
  },
  notFoundComponent: () => (
    <Shell>
      <h1 style={{ fontSize: 28, color: "#071827" }}>Không tìm thấy tòa nhà</h1>
      <p style={{ color: "#667085" }}>Tòa nhà bạn tìm không tồn tại hoặc đã ngừng cho thuê.</p>
      <Link to="/" style={linkStyle}>← Về trang chủ</Link>
    </Shell>
  ),
  component: OfficeDetail,
});

const linkStyle: React.CSSProperties = { color: "#2DA8FF", fontWeight: 600, textDecoration: "none" };

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main style={{ background: "#F6F8FB", minHeight: "100vh", color: "#111827", fontFamily: "'Be Vietnam Pro', system-ui, sans-serif" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 20px 80px" }}>{children}</div>
    </main>
  );
}

function Pic({ img, alt }: { img: number; alt: string }) {
  const b = `/hanoioffice/img/bld-${img}`;
  return (
    <picture>
      <source srcSet={`${b}.avif`} type="image/avif" />
      <source srcSet={`${b}.webp`} type="image/webp" />
      <img
        src={`${b}.jpg`}
        alt={alt}
        width={820}
        height={616}
        loading="lazy"
        style={{ width: "100%", height: "auto", borderRadius: 16, display: "block" }}
      />
    </picture>
  );
}

function Spec({ k, v }: { k: string; v: string | number }) {
  return (
    <div style={{ background: "#fff", borderRadius: 12, padding: "12px 14px", border: "1px solid #eef2f6" }}>
      <div style={{ fontSize: 12, color: "#667085" }}>{k}</div>
      <div style={{ fontWeight: 700, color: "#071827" }}>{v}</div>
    </div>
  );
}

function OfficeDetail() {
  const { office: o } = Route.useLoaderData();
  const similar = officesByDistrict(o.districtSlug).filter((x: Office) => x.id !== o.id).slice(0, 3);

  return (
    <Shell>
      <nav style={{ fontSize: 13, color: "#667085", marginBottom: 18 }}>
        <Link to="/" style={linkStyle}>Trang chủ</Link>
        {" / "}
        <Link to="/van-phong/$district" params={{ district: o.districtSlug }} style={linkStyle}>
          Văn phòng {o.district}
        </Link>
        {" / "}
        <span>{o.name}</span>
      </nav>

      <h1 style={{ fontSize: 32, fontWeight: 800, color: "#071827", margin: "0 0 6px" }}>
        Cho thuê văn phòng {o.name}
      </h1>
      <p style={{ color: "#667085", margin: "0 0 20px" }}>📍 {o.address}</p>

      <Pic img={o.img} alt={`Tòa nhà văn phòng ${o.name} tại ${o.district}, Hà Nội`} />

      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "baseline", margin: "22px 0" }}>
        <div style={{ fontSize: 30, fontWeight: 800, color: "#2DA8FF" }}>
          ${o.price}
          <span style={{ fontSize: 15, color: "#667085", fontWeight: 500 }}>/m²/tháng</span>
        </div>
        <div style={{ fontWeight: 600, color: o.avail ? "#1c9d5a" : "#d34d4d" }}>
          {o.avail ? "● Còn trống" : "● Hết chỗ"}
        </div>
        <span style={{ background: "#071827", color: "#fff", padding: "4px 12px", borderRadius: 20, fontSize: 13, fontWeight: 700 }}>
          Hạng {o.cls}
        </span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10, margin: "0 0 28px" }}>
        <Spec k="Diện tích trống" v={`${o.area} m²`} />
        <Spec k="Phí dịch vụ" v={`$${o.serviceFee}/m²`} />
        <Spec k="Số tầng" v={o.floors} />
        <Spec k="Tầng hầm" v={o.basement} />
        <Spec k="Thang máy" v={o.elevators} />
        <Spec k="Chiều cao trần" v={`${o.ceiling} m`} />
        <Spec k="Đỗ xe" v={o.parking} />
        <Spec k="Bàn giao" v={o.handover} />
        <Spec k="Giờ hoạt động" v={o.hours} />
      </div>

      <h2 style={{ fontSize: 20, fontWeight: 700, color: "#071827", margin: "0 0 12px" }}>Tiện ích tòa nhà</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 30 }}>
        {o.amen.map((a) => (
          <span key={a} style={{ background: "#fff", border: "1px solid #eef2f6", borderRadius: 20, padding: "6px 14px", fontSize: 14 }}>
            ✓ {a}
          </span>
        ))}
      </div>

      <div style={{ background: "#071827", borderRadius: 18, padding: "26px 24px", color: "#fff", marginBottom: 36 }}>
        <h2 style={{ fontSize: 22, fontWeight: 800, margin: "0 0 6px" }}>Quan tâm tòa nhà {o.name}?</h2>
        <p style={{ color: "#c8d6e4", margin: "0 0 16px" }}>
          Gửi yêu cầu để HaNoioffice khảo sát, báo giá chính xác và hỗ trợ đàm phán. Phản hồi trong 24h.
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

      {similar.length > 0 && (
        <>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#071827", margin: "0 0 12px" }}>
            Văn phòng khác tại {o.district}
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 14 }}>
            {similar.map((s: Office) => (
              <Link
                key={s.id}
                to="/toa-nha/$slug"
                params={{ slug: s.slug }}
                style={{ background: "#fff", borderRadius: 14, padding: 16, border: "1px solid #eef2f6", textDecoration: "none" }}
              >
                <div style={{ fontWeight: 700, color: "#071827" }}>{s.name}</div>
                <div style={{ fontSize: 13, color: "#667085", margin: "4px 0" }}>{s.address}</div>
                <div style={{ color: "#2DA8FF", fontWeight: 700 }}>${s.price}/m²/tháng</div>
              </Link>
            ))}
          </div>
        </>
      )}
    </Shell>
  );
}
