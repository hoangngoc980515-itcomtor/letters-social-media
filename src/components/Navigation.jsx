import { NavLink } from "react-router-dom";

// =============================================================
// Buổi 10: MENU ĐIỀU HƯỚNG CHÍNH (React Router)
// Mỗi mục là [đường dẫn, biểu tượng, chữ]. Dùng map() để tạo các NavLink giống nhau.
// NavLink khác Link ở chỗ: tự biết mình có đang được chọn không (isActive)
// -> trả về class "nav-link active" để tô màu mục đang xem.
// =============================================================
const items = [
  ["/", "🏠", "Trang chủ"],
  ["/create", "✏️", "Đăng bài"],
  ["/map", "🗺️", "Bản đồ"],
  ["/thanh-vien", "👥", "Thành viên"],
  ["/profile", "👩‍💻", "Hồ sơ"],
  ["/about", "ℹ️", "Giới thiệu"],
  ["/help", "❓", "Trợ giúp"], // bài tập nâng cao A
];

export default function Navigation({ khiMoBangTin }) {
  return (
    <nav className="nav" aria-label="Điều hướng chính">
      {items.map(([to, bieuTuong, label]) => (
        <NavLink
          key={to}
          to={to}
          // end: "/" chỉ active khi đúng "/" (không thì "/map", "/create"... cũng làm "/" sáng lên)
          end={to === "/"}
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          // Bấm "Trang chủ" thì bỏ hết bộ lọc để thấy đủ bài (giống nút Bảng tin ở menu trái)
          onClick={to === "/" ? khiMoBangTin : undefined}
        >
          <span aria-hidden="true">{bieuTuong}</span> {label}
        </NavLink>
      ))}
    </nav>
  );
}
