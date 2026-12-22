// =============================================================
// CÁC HÀM SẮP XẾP VÀ LỌC BẢNG TIN (hàm tự viết, hàm thuần)
// =============================================================

// Các lựa chọn sắp xếp hiện trong ô chọn
export const CAC_KIEU_SAP_XEP = [
  { giaTri: "moiNhat", nhan: "🕒 Mới nhất" },
  { giaTri: "nhieuThichNhat", nhan: "❤️ Nhiều lượt thích nhất" },
  { giaTri: "nhieuBinhLuanNhat", nhan: "💬 Nhiều bình luận nhất" },
];

// Các nút lọc phía trên bảng tin
export const CAC_BO_LOC = [
  { giaTri: "tatCa", nhan: "Tất cả" },
  { giaTri: "daThich", nhan: "❤️ Đã thích" },
  { giaTri: "cuaToi", nhan: "✍️ Bài của tôi" },
];

// Sắp xếp bài viết. Lưu ý: hàm sort() SỬA LUÔN mảng gốc,
// nên phải sao chép ra mảng mới [...danhSach] trước khi sắp xếp
// (không được làm thay đổi state trực tiếp).
export function sapXepBaiViet(danhSachBaiViet, kieuSapXep) {
  const banSao = [...danhSachBaiViet];

  if (kieuSapXep === "nhieuThichNhat") {
    return banSao.sort((a, b) => b.likes - a.likes);
  }
  if (kieuSapXep === "nhieuBinhLuanNhat") {
    return banSao.sort((a, b) => b.binhLuan.length - a.binhLuan.length);
  }
  // Mặc định: mới nhất lên đầu (mốc thời gian lớn hơn = mới hơn)
  return banSao.sort((a, b) => b.thoiGianDang - a.thoiGianDang);
}

// Lọc bài viết theo nút lọc đang chọn
export function locTheoBoLoc(danhSachBaiViet, boLoc, tenDangNhapCuaToi) {
  if (boLoc === "daThich") {
    return danhSachBaiViet.filter((baiViet) => baiViet.daThich);
  }
  if (boLoc === "cuaToi") {
    return danhSachBaiViet.filter((baiViet) => baiViet.username === tenDangNhapCuaToi);
  }
  return danhSachBaiViet;
}

// ----- CHỦ ĐỀ BÀI VIẾT (Buổi 7) -----
export const TAT_CA_CHU_DE = "Tất cả";
export const CAC_CHU_DE = ["Học tập", "Công nghệ", "Chia sẻ"];

// Lọc theo chủ đề: chọn "Tất cả" thì giữ hết, không thì chỉ giữ bài đúng chủ đề
export function locTheoChuDe(danhSachBaiViet, chuDeDangChon) {
  return danhSachBaiViet.filter(
    (baiViet) => chuDeDangChon === TAT_CA_CHU_DE || baiViet.chuDe === chuDeDangChon
  );
}
