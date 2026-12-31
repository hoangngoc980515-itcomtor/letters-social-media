// =============================================================
// Buổi 10: THÔNG TIN NHÀ PHÁT TRIỂN (hiện ở trang "/profile")
// Muốn sửa họ tên, giới thiệu, kỹ năng... chỉ cần sửa file này,
// ProfilePage tự hiển thị theo (dữ liệu tách riêng khỏi giao diện).
// =============================================================
export const nhaPhatTrien = {
  hoTen: "Nguyễn Thị Hoàng Ngọc",
  tenDangNhap: "hoangngoc", // trùng tài khoản trên mạng xã hội -> đếm được số bài đã đăng
  anhDaiDien: "avatar-4.png",
  vaiTro: "Sinh viên · Nhà phát triển Letters Social Mini",
  lop: "Ứng dụng Web",
  ungDung: "Letters Social Mini 5.0",
  gioiThieu:
    "Mình xây dựng Letters Social Mini qua từng buổi học: từ Component đầu tiên đến bản đồ Mapbox và nhiều trang với React Router.",
  github: "https://github.com/hoangngoc980515-itcomtor/letters-social-media",
  trangWeb: "https://hoangngoc980515-itcomtor.github.io/letters-social-media/",
};

// Hành trình học: mỗi buổi thêm được gì vào dự án
export const hanhTrinhHoc = [
  { buoi: "Các buổi đầu", noiDung: "Component, JSX, Props: PostCard, LeftSidebar, RightSidebar" },
  { buoi: "Buổi 5", noiDung: "React Fundamentals: State, sự kiện, render, nút Thích, ẩn / hiện bảng tin" },
  { buoi: "Buổi 6", noiDung: "Form, controlled input, validation: đăng bài, bình luận, góp ý" },
  { buoi: "Buổi 7", noiDung: "Conditional rendering, lọc theo chủ đề, sắp xếp, tìm kiếm" },
  { buoi: "Buổi 8", noiDung: "useEffect + REST API: GET / POST JSON, Loading / Error" },
  { buoi: "Buổi 9", noiDung: "useRef + Mapbox: bản đồ, ghim vị trí bài viết, nhà thành viên" },
  { buoi: "Buổi 10", noiDung: "React Router: nhiều trang (SPA), NavLink, useNavigate" },
];

export const congNghe = ["React 19", "Vite", "React Router", "Mapbox GL", "REST API", "localStorage", "CSS Grid / Flexbox"];
