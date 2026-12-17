import { danhSachThanhVien } from "./thanhVien";

// Tên đăng nhập của người đang dùng ứng dụng.
// Tạm thời ghi cứng vì dự án chưa có chức năng đăng nhập.
const TEN_DANG_NHAP_CUA_TOI = "hoangngoc";

// Người dùng đang đăng nhập = lấy đúng 1 thành viên trong danh sách thành viên,
// rồi thêm tên ngắn để hiện trên header.
// Dùng ở: DauTrang (menu tài khoản), PostCard (kiểm tra bài của mình),
// App (tác giả của bài viết và bình luận mới), KhungDangBai, TrangCaNhan,
// TrangThanhVien, LeftSidebar, ThanhDieuHuongDuoi.
export const nguoiDungHienTai = {
  ...danhSachThanhVien.find((thanhVien) => thanhVien.tenDangNhap === TEN_DANG_NHAP_CUA_TOI),
  tenNgan: "Hoàng Ngọc",
};
