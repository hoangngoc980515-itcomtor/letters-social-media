// =============================================================
// CÁC LOẠI CẢM XÚC (giống Facebook)
// Mỗi bài viết LƯU (Buổi 9):
//  - likes     : tổng số lượt cảm xúc
//  - demCamXuc : đếm theo từng loại, vd { thich: 3, yeuThich: 5 }
//  - camXucCua : tài khoản nào chọn cảm xúc gì, vd { hoangngoc: "yeuThich" }
// Khi hiển thị, App tính thêm cho tài khoản đang đăng nhập (tienIch/taiKhoan.js):
//  - daThich: mình đã bày tỏ cảm xúc chưa (true/false)
//  - camXuc : mình chọn cảm xúc nào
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

// Đổi cảm xúc của 1 tài khoản trên 1 bài viết. Hàm THUẦN: trả về bài viết MỚI, không sửa bài cũ.
//  - loaiMoi = "thich", "yeuThich"...: chọn (hoặc đổi sang) cảm xúc đó
//  - loaiMoi = null: bỏ cảm xúc
// Cập nhật cùng lúc 3 trường để luôn khớp nhau: likes, demCamXuc, camXucCua.
export function doiCamXuc(baiViet, tenDangNhap, loaiMoi) {
  const camXucCua = baiViet.camXucCua ?? {};
  const loaiCu = camXucCua[tenDangNhap] ?? null;
  if (loaiCu === loaiMoi) return baiViet; // không có gì thay đổi

  const demCamXuc = { ...(baiViet.demCamXuc ?? {}) }; // sao chép trước khi sửa
  let likes = baiViet.likes;
  if (loaiCu) {
    // bỏ cảm xúc cũ: loại cũ -1, tổng -1
    demCamXuc[loaiCu] = Math.max(0, (demCamXuc[loaiCu] ?? 0) - 1);
    likes -= 1;
  }
  if (loaiMoi) {
    // thêm cảm xúc mới: loại mới +1, tổng +1
    demCamXuc[loaiMoi] = (demCamXuc[loaiMoi] ?? 0) + 1;
    likes += 1;
  }

  const camXucCuaMoi = { ...camXucCua };
  if (loaiMoi) {
    camXucCuaMoi[tenDangNhap] = loaiMoi;
  } else {
    delete camXucCuaMoi[tenDangNhap]; // xóa trên BẢN SAO nên state cũ không bị đổi
  }
  return { ...baiViet, likes, demCamXuc, camXucCua: camXucCuaMoi };
}

// Các biểu tượng cảm xúc nhiều nhất của bài (tối đa 3), vd "❤️👍😮"
export function bieuTuongNhieuNhat(baiViet, soLuong = 3) {
  return Object.entries(baiViet.demCamXuc ?? {})
    .filter(([, so]) => so > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, soLuong)
    .map(([loai]) => layCamXuc(loai).bieuTuong)
    .join("");
}
