// =============================================================
// CÁC HÀM XỬ LÝ CHUỖI DÙNG CHO CHỨC NĂNG TÌM KIẾM
// (Hàm thuần - pure function: cùng đầu vào luôn cho cùng kết quả,
//  không sửa dữ liệu gốc, nên rất dễ kiểm tra)
// =============================================================

// Bỏ dấu tiếng Việt + chuyển về chữ thường để so sánh.
// Ví dụ: "Nguyễn Thị Hoàng Ngọc" -> "nguyen thi hoang ngoc"
// Nhờ vậy gõ "ngoc" vẫn tìm ra "Ngọc".
export function boDauTiengViet(chuoi) {
  return chuoi
    .normalize("NFC") // gom chữ về dạng chuẩn (mỗi chữ có dấu là 1 ký tự)
    .normalize("NFD") // tách chữ và dấu: "ọ" -> "o" + dấu nặng
    .replace(/[̀-ͯ]/g, "") // xóa toàn bộ các dấu đã tách ra
    .replace(/đ/g, "d") // chữ "đ" không tách được nên đổi riêng
    .replace(/Đ/g, "D")
    .toLowerCase();
}

// Lọc danh sách bài viết theo từ khóa.
// - Từ khóa rỗng          -> trả về toàn bộ bài viết
// - Bắt đầu bằng "@"       -> chỉ tìm theo tên đăng nhập (username)
// - Còn lại                -> tìm theo tên tác giả, username và nội dung
export function locBaiViet(danhSachBaiViet, tuKhoa) {
  const tuKhoaChuan = boDauTiengViet(tuKhoa).trim();

  if (tuKhoaChuan === "") {
    return danhSachBaiViet;
  }

  if (tuKhoaChuan.startsWith("@")) {
    const tenDangNhapCanTim = tuKhoaChuan.slice(1);
    return danhSachBaiViet.filter((baiViet) =>
      boDauTiengViet(baiViet.username).includes(tenDangNhapCanTim)
    );
  }

  return danhSachBaiViet.filter(
    (baiViet) =>
      boDauTiengViet(baiViet.author).includes(tuKhoaChuan) ||
      boDauTiengViet(baiViet.username).includes(tuKhoaChuan) ||
      boDauTiengViet(baiViet.content).includes(tuKhoaChuan)
  );
}

// Tạo danh sách thành viên KÈM THỐNG KÊ (số bài viết, tổng lượt thích).
// - Thông tin thành viên lấy từ danhSachThanhVien (cố định, không phụ thuộc bài viết)
// - Thống kê thì tính từ bài viết
// => Thành viên chưa có bài nào (hoặc đã xóa hết bài) VẪN có trong danh sách, với 0 bài viết.
// Buổi 9: nhaDaDoi = vị trí nhà người dùng đã tự đổi, ghi đè lên vị trí có sẵn trong thanhVien.js
export function layDanhSachNguoiDung(danhSachThanhVien, danhSachBaiViet, nhaDaDoi = {}) {
  return danhSachThanhVien.map((thanhVien) => {
    const baiVietCuaNguoiNay = danhSachBaiViet.filter(
      (baiViet) => baiViet.username === thanhVien.tenDangNhap
    );

    return {
      ...thanhVien, // chép thông tin: ten, tenDangNhap, anhDaiDien, gioiThieu, nha
      nha: nhaDaDoi[thanhVien.tenDangNhap] ?? thanhVien.nha,
      soBaiViet: baiVietCuaNguoiNay.length,
      tongLuotThich: baiVietCuaNguoiNay.reduce((tong, baiViet) => tong + baiViet.likes, 0),
    };
  });
}

// Tìm người dùng để hiện ở ô gợi ý (tối đa 5 người).
export function timNguoiDung(danhSachNguoiDung, tuKhoa, soLuongToiDa = 5) {
  const tuKhoaChuan = boDauTiengViet(tuKhoa).trim().replace(/^@/, "");

  if (tuKhoaChuan === "") {
    return [];
  }

  return danhSachNguoiDung
    .filter(
      (nguoiDung) =>
        boDauTiengViet(nguoiDung.ten).includes(tuKhoaChuan) ||
        boDauTiengViet(nguoiDung.tenDangNhap).includes(tuKhoaChuan)
    )
    .slice(0, soLuongToiDa);
}
