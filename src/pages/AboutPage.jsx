import { Link } from "react-router-dom";

// =============================================================
// Buổi 10 - TRANG GIỚI THIỆU "/about"
// Trang tĩnh: không nhận props, không có state.
// =============================================================
const CAC_TRANG = [
  ["/", "Trang chủ", "Bảng tin: tìm kiếm, lọc, sắp xếp, cảm xúc, bình luận"],
  ["/create", "Đăng bài", "Biểu mẫu đăng bài có ảnh, chủ đề và ghim vị trí"],
  ["/map", "Bản đồ", "Mapbox: nhà thành viên, bài viết có vị trí, tìm địa điểm"],
  ["/thanh-vien", "Thành viên", "Danh sách thành viên, theo dõi, đăng nhập"],
  ["/profile", "Hồ sơ", "Thông tin nhà phát triển"],
  ["/help", "Trợ giúp", "Hướng dẫn sử dụng"],
];

export default function AboutPage() {
  return (
    <section className="trang-rieng">
      <h2>ℹ️ Giới thiệu</h2>
      <p>
        <strong>Letters Social Mini</strong> là dự án thực hành môn Ứng dụng Web bằng React: một mạng xã hội nhỏ của
        lớp, nơi các bạn đăng bài, thả cảm xúc, bình luận và ghim vị trí trên bản đồ.
      </p>
      <p>
        Đã học: Component, Props, State, Form, Conditional Rendering, useEffect, REST API, Mapbox và React Router.
      </p>

      <h3>🧭 Ứng dụng có những trang nào?</h3>
      <p>
        Từ phiên bản 5.0, ứng dụng là một <strong>SPA</strong> (Single Page Application): chỉ có 1 file HTML, mỗi
        trang là 1 <strong>Route</strong>. Bấm menu thì React Router đổi URL và đổi Component, trình duyệt{" "}
        <strong>không tải lại</strong> trang nên dữ liệu đang có không mất.
      </p>
      <table className="bang-trang">
        <thead>
          <tr>
            <th>Đường dẫn</th>
            <th>Trang</th>
            <th>Có gì</th>
          </tr>
        </thead>
        <tbody>
          {CAC_TRANG.map(([duongDan, ten, moTa]) => (
            <tr key={duongDan}>
              <td>
                <Link to={duongDan}>
                  <code>{duongDan}</code>
                </Link>
              </td>
              <td>{ten}</td>
              <td>{moTa}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="goi-y-nho">Phiên bản: Letters Social Mini 5.0 · Buổi 10: React Router & SPA</p>
    </section>
  );
}
