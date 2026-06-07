import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/site-config";

export const Route = createFileRoute("/chinh-sach-bao-mat")({
  head: () => ({
    meta: [
      { title: "Chính sách bảo mật — HaNoioffice" },
      {
        name: "description",
        content:
          "Chính sách bảo mật của HaNoioffice: cách chúng tôi thu thập, sử dụng và bảo vệ thông tin cá nhân của bạn.",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Chính sách bảo mật — HaNoioffice" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/chinh-sach-bao-mat` }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return <LegalLayout title="Chính sách bảo mật" updated="01/06/2026">{PRIVACY}</LegalLayout>;
}

function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <main style={{ background: "#F6F8FB", minHeight: "100vh", color: "#111827" }}>
      <div
        style={{
          maxWidth: 820,
          margin: "0 auto",
          padding: "48px 20px 80px",
          fontFamily: "'Be Vietnam Pro', system-ui, sans-serif",
          lineHeight: 1.7,
        }}
      >
        <Link to="/" style={{ color: "#2DA8FF", textDecoration: "none", fontWeight: 600 }}>
          ← Về trang chủ
        </Link>
        <h1 style={{ fontSize: 34, fontWeight: 800, color: "#071827", margin: "20px 0 6px" }}>
          {title}
        </h1>
        <p style={{ color: "#667085", fontSize: 14, marginBottom: 28 }}>
          Cập nhật lần cuối: {updated}
        </p>
        <div style={{ color: "#374151" }}>{children}</div>
      </div>
    </main>
  );
}

const h: React.CSSProperties = {
  fontSize: 20,
  fontWeight: 700,
  color: "#071827",
  margin: "28px 0 10px",
};

const PRIVACY = (
  <>
    <p>
      HaNoioffice tôn trọng và cam kết bảo vệ thông tin cá nhân của Quý khách. Chính sách này mô tả
      cách chúng tôi thu thập, sử dụng, lưu trữ và bảo vệ thông tin khi Quý khách sử dụng website và
      dịch vụ tư vấn thuê văn phòng của chúng tôi.
    </p>

    <h2 style={h}>1. Thông tin chúng tôi thu thập</h2>
    <p>
      Khi Quý khách gửi yêu cầu tư vấn, chúng tôi có thể thu thập: họ tên, số điện thoại, email, tên
      công ty, khu vực và diện tích mong muốn, ngân sách dự kiến cùng các thông tin khác do Quý khách
      cung cấp. Chúng tôi cũng có thể thu thập dữ liệu kỹ thuật ẩn danh (loại thiết bị, trình duyệt,
      hành vi truy cập) thông qua công cụ phân tích.
    </p>

    <h2 style={h}>2. Mục đích sử dụng</h2>
    <p>
      Thông tin được sử dụng để: liên hệ tư vấn và báo giá theo nhu cầu thuê văn phòng; gửi thông tin
      về các tòa nhà, mặt bằng phù hợp; cải thiện chất lượng dịch vụ và trải nghiệm website. Chúng tôi
      không bán hay cho thuê thông tin cá nhân của Quý khách cho bên thứ ba vì mục đích thương mại.
    </p>

    <h2 style={h}>3. Chia sẻ thông tin</h2>
    <p>
      Thông tin chỉ được chia sẻ với các chủ đầu tư, ban quản lý tòa nhà hoặc đối tác liên quan trong
      phạm vi cần thiết để phục vụ yêu cầu thuê văn phòng của Quý khách, và với các nhà cung cấp công
      cụ kỹ thuật (phân tích, lưu trữ) tuân thủ quy định bảo mật.
    </p>

    <h2 style={h}>4. Lưu trữ và bảo mật</h2>
    <p>
      Chúng tôi áp dụng các biện pháp kỹ thuật và quản lý hợp lý để bảo vệ thông tin khỏi truy cập trái
      phép. Thông tin được lưu trữ trong thời gian cần thiết để phục vụ mục đích nêu trên hoặc theo quy
      định pháp luật.
    </p>

    <h2 style={h}>5. Quyền của Quý khách</h2>
    <p>
      Quý khách có quyền yêu cầu xem, chỉnh sửa hoặc xóa thông tin cá nhân của mình, cũng như từ chối
      nhận liên hệ tư vấn bất cứ lúc nào bằng cách liên hệ với chúng tôi qua thông tin bên dưới.
    </p>

    <h2 style={h}>6. Liên hệ</h2>
    <p>
      Mọi thắc mắc về chính sách bảo mật, vui lòng liên hệ: <strong>HaNoioffice</strong> — Hotline{" "}
      <a href="tel:0918281726" style={{ color: "#2DA8FF" }}>
        0918 281 726
      </a>{" "}
      — Email{" "}
      <a href="mailto:info@hanoioffice.vn" style={{ color: "#2DA8FF" }}>
        info@hanoioffice.vn
      </a>
      .
    </p>
  </>
);
