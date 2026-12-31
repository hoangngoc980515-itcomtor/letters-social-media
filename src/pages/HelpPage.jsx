import { Link } from "react-router-dom";

// =============================================================
// Buổi 10 - Bài tập nâng cao A: TRANG TRỢ GIÚP "/help"
// Danh sách câu hỏi là mảng dữ liệu -> hiển thị bằng map().
// Dùng thẻ <details> của HTML: bấm vào câu hỏi thì tự mở / đóng, không cần state.
// =============================================================
const CAU_HOI = [
  {
    hoi: "Làm sao để đăng bài?",
    dap: "Bấm “Đăng bài” trên menu, nhập nội dung (hoặc chọn ảnh), chọn chủ đề rồi bấm 📤 Đăng bài. Đăng xong tự quay về Trang chủ.",
    link: ["/create", "Mở trang Đăng bài"],
  },
  {
    hoi: "Làm sao để gắn vị trí vào bài viết?",
    dap: "Cách 1: trong khung đăng bài bấm “📍 Vị trí” rồi chọn trên bản đồ. Cách 2: chọn vị trí ở trang Bản đồ, sau đó bấm “Đăng bài tại vị trí này”, vị trí được điền sẵn.",
    link: ["/map", "Mở trang Bản đồ"],
  },
  {
    hoi: "Làm sao để đăng nhập tài khoản khác?",
    dap: "Ở sidebar phải (hoặc trang Thành viên) bấm “Đăng nhập” cạnh tên thành viên. Bài đăng, cảm xúc, bài đã lưu sẽ tính cho tài khoản đó.",
    link: ["/thanh-vien", "Mở trang Thành viên"],
  },
  {
    hoi: "Đổi giao diện Giáng Sinh / Tết / Tối ở đâu?",
    dap: "Bấm nút tròn cạnh chuông thông báo trên thanh công cụ, hoặc chọn trong menu tài khoản (mục Giao diện).",
  },
  {
    hoi: "Tải lại trang (F5) có mất bài viết không?",
    dap: "Không. Bài viết, cảm xúc, giao diện được lưu vào localStorage của trình duyệt. Nhưng đổi sang máy hoặc trình duyệt khác thì không thấy, vì chưa có Database.",
  },
  {
    hoi: "Nút Back / Forward của trình duyệt có dùng được không?",
    dap: "Có. Mỗi trang có URL riêng (/, /create, /map...) nên Back / Forward chuyển đúng trang, và có thể gửi link 1 trang cho bạn khác.",
  },
];

export default function HelpPage() {
  return (
    <section className="trang-rieng">
      <h2>❓ Trợ giúp</h2>
      <p className="mo-ta-trang">Bấm vào từng câu hỏi để xem hướng dẫn.</p>
      <div className="danh-sach-tro-giup">
        {CAU_HOI.map((cau) => (
          <details key={cau.hoi} className="cau-tro-giup">
            <summary>{cau.hoi}</summary>
            <p>{cau.dap}</p>
            {/* Có link thì mới hiện (&&) */}
            {cau.link && <Link to={cau.link[0]}>👉 {cau.link[1]}</Link>}
          </details>
        ))}
      </div>
    </section>
  );
}
