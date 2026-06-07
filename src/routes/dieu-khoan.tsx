import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/site-config";

export const Route = createFileRoute("/dieu-khoan")({
  head: () => ({
    meta: [
      { title: "Điều khoản sử dụng — HaNoioffice" },
      {
        name: "description",
        content:
          "Điều khoản sử dụng website và dịch vụ tư vấn thuê văn phòng HaNoioffice.",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Điều khoản sử dụng — HaNoioffice" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/dieu-khoan` }],
  }),
  component: TermsPage,
});

const h: React.CSSProperties = {
  fontSize: 20,
  fontWeight: 700,
  color: "#071827",
  margin: "28px 0 10px",
};

function TermsPage() {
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
          Điều khoản sử dụng
        </h1>
        <p style={{ color: "#667085", fontSize: 14, marginBottom: 28 }}>
          Cập nhật lần cuối: 01/06/2026
        </p>
        <div style={{ color: "#374151" }}>
          <p>
            Bằng việc truy cập và sử dụng website HaNoioffice, Quý khách đồng ý với các điều khoản dưới
            đây. Vui lòng đọc kỹ trước khi sử dụng.
          </p>

          <h2 style={h}>1. Phạm vi dịch vụ</h2>
          <p>
            HaNoioffice cung cấp dịch vụ tư vấn, môi giới thuê văn phòng tại Hà Nội. Các thông tin về
            tòa nhà, giá thuê, diện tích trên website mang tính tham khảo và có thể thay đổi theo thực
            tế thị trường tại thời điểm giao dịch.
          </p>

          <h2 style={h}>2. Trách nhiệm của người dùng</h2>
          <p>
            Quý khách cam kết cung cấp thông tin chính xác khi gửi yêu cầu tư vấn và không sử dụng
            website vào mục đích vi phạm pháp luật hoặc gây ảnh hưởng đến hoạt động của chúng tôi.
          </p>

          <h2 style={h}>3. Quyền sở hữu trí tuệ</h2>
          <p>
            Toàn bộ nội dung, thương hiệu, logo và thiết kế trên website thuộc quyền sở hữu của
            HaNoioffice. Việc sao chép, sử dụng lại cần có sự đồng ý bằng văn bản.
          </p>

          <h2 style={h}>4. Giới hạn trách nhiệm</h2>
          <p>
            HaNoioffice nỗ lực bảo đảm thông tin chính xác nhưng không chịu trách nhiệm cho các thiệt
            hại phát sinh từ việc sử dụng thông tin trên website mà không qua xác nhận trực tiếp với
            đội ngũ tư vấn.
          </p>

          <h2 style={h}>5. Liên hệ</h2>
          <p>
            Mọi thắc mắc, vui lòng liên hệ Hotline{" "}
            <a href="tel:0918281726" style={{ color: "#2DA8FF" }}>
              0918 281 726
            </a>{" "}
            — Email{" "}
            <a href="mailto:info@hanoioffice.vn" style={{ color: "#2DA8FF" }}>
              info@hanoioffice.vn
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
