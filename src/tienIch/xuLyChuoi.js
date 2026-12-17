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

// Lấy danh sách người dùng KHÔNG TRÙNG LẶP từ các bài viết,
// kèm số bài viết và tổng lượt thích của từng người.
export function layDanhSachNguoiDung(danhSachBaiViet) {
  const bangNguoiDung = new Map(); // key: username, value: thông tin người dùng

  for (const baiViet of danhSachBaiViet) {
    const nguoiDungDaCo = bangNguoiDung.get(baiViet.username);

    if (nguoiDungDaCo) {
      nguoiDungDaCo.soBaiViet += 1;
      nguoiDungDaCo.tongLuotThich += baiViet.likes;
    } else {
      bangNguoiDung.set(baiViet.username, {
        ten: baiViet.author,
        tenDangNhap: baiViet.username,
        anhDaiDien: baiViet.avatar,
        soBaiViet: 1,
        tongLuotThich: baiViet.likes,
      });
    }
  }

  return Array.from(bangNguoiDung.values());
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
