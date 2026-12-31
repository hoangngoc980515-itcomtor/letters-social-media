import { Link, useLocation } from "react-router-dom";

// =============================================================
// Buổi 10 - TRANG 404: hiện khi URL không khớp Route nào (path="*")
// useLocation() cho biết URL hiện tại để báo cho người dùng.
// =============================================================
export default function NotFoundPage() {
  const { pathname } = useLocation();
  return (
    <section className="trang-rieng trang-404">
      <p className="so-404">404</p>
      <h2>Không tìm thấy trang</h2>
      <p>
        Đường dẫn <code>{pathname}</code> không có trong Letters Social Mini.
      </p>
      <Link to="/" className="toggle-button">
        🏠 Về Trang chủ
      </Link>
    </section>
  );
}
