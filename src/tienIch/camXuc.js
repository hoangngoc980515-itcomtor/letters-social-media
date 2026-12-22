// =============================================================
// CÁC LOẠI CẢM XÚC (giống Facebook)
// Mỗi bài viết lưu:
//  - likes  : tổng số người đã bày tỏ cảm xúc
//  - daThich: mình đã bày tỏ cảm xúc chưa (true/false)
//  - camXuc : mình chọn cảm xúc nào ("thich", "yeuThich", ...)
// =============================================================
export const CAC_CAM_XUC = [
  { loai: "thich", bieuTuong: "👍", nhan: "Thích" },
  { loai: "yeuThich", bieuTuong: "❤️", nhan: "Yêu thích" },
  { loai: "haha", bieuTuong: "😆", nhan: "Haha" },
  { loai: "wow", bieuTuong: "😮", nhan: "Wow" },
  { loai: "buon", bieuTuong: "😢", nhan: "Buồn" },
  { loai: "phanNo", bieuTuong: "😡", nhan: "Phẫn nộ" },
];

// Tìm thông tin 1 cảm xúc theo loại. Không có (bài cũ chưa lưu loại) thì coi là "Thích".
export function layCamXuc(loai) {
  return CAC_CAM_XUC.find((camXuc) => camXuc.loai === loai) ?? CAC_CAM_XUC[0];
}

// Câu tóm tắt dưới bài viết, ví dụ: "Bạn và 3 người khác" hoặc "4 lượt cảm xúc"
export function moTaCamXuc(baiViet) {
  if (!baiViet.daThich) {
    return `${baiViet.likes} lượt cảm xúc`;
  }
  const soNguoiKhac = baiViet.likes - 1;
  return soNguoiKhac > 0 ? `Bạn và ${soNguoiKhac} người khác` : "Bạn";
}
