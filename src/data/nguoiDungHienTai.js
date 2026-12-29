// =============================================================
// NGƯỜI DÙNG ĐANG ĐĂNG NHẬP
// Trước đây ghi cứng 1 người ("hoangngoc"). Từ Buổi 9 có chức năng
// ĐĂNG NHẬP (đổi tài khoản), nên tên đăng nhập là STATE ở App
// (`tenDangNhapHienTai`), còn file này chỉ còn:
//  - tài khoản mặc định khi mới mở app lần đầu
//  - hàm tìm thông tin đầy đủ của người đang đăng nhập
// Không có Backend nên đây là đăng nhập GIẢ LẬP: bấm là vào, không cần mật khẩu.
// =============================================================
export const TEN_DANG_NHAP_MAC_DINH = "hoangngoc";

// Tên ngắn hiện trên header = 2 chữ cuối của họ tên.
// Ví dụ: "Nguyễn Thị Hoàng Ngọc" -> "Hoàng Ngọc"
export function taoTenNgan(hoTen) {
  return hoTen.split(" ").slice(-2).join(" ");
}

// Tìm người đang đăng nhập trong danh sách thành viên.
// Không tìm thấy (vd tài khoản đã lưu bị xóa khỏi danh sách) thì dùng tài khoản mặc định.
export function timNguoiDung(danhSachNguoiDung, tenDangNhap) {
  const thongTin =
    danhSachNguoiDung.find((nguoiDung) => nguoiDung.tenDangNhap === tenDangNhap) ??
    danhSachNguoiDung.find((nguoiDung) => nguoiDung.tenDangNhap === TEN_DANG_NHAP_MAC_DINH);
  return { ...thongTin, tenNgan: taoTenNgan(thongTin.ten) };
}
