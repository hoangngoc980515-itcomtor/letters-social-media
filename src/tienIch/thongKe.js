// =============================================================
// THỐNG KÊ BẢNG TIN (Buổi 9 - sidebar trái). Hàm thuần, dữ liệu dẫn xuất.
// =============================================================
import { CAC_CHU_DE } from "./xuLyBaiViet";

// Top bài viết có nhiều cảm xúc loại `loai` nhất ("thich" = 👍, "yeuThich" = ❤️)
// Kết quả: [{ baiViet, so }], bỏ các bài có 0 lượt.
export function topBaiTheoCamXuc(danhSachBaiViet, loai, soLuong = 3) {
  return danhSachBaiViet
    .map((baiViet) => ({ baiViet, so: baiViet.demCamXuc?.[loai] ?? 0 }))
    .filter((muc) => muc.so > 0)
    .sort((a, b) => b.so - a.so)
    .slice(0, soLuong);
}

// Mỗi chủ đề có bao nhiêu bài và tổng bao nhiêu lượt cảm xúc
// Kết quả: [{ chuDe: "Học tập", soBai: 4, soCamXuc: 15 }, ...]
export function thongKeChuDe(danhSachBaiViet) {
  return CAC_CHU_DE.map((chuDe) => {
    const baiCuaChuDe = danhSachBaiViet.filter((baiViet) => baiViet.chuDe === chuDe);
    return {
      chuDe,
      soBai: baiCuaChuDe.length,
      soCamXuc: baiCuaChuDe.reduce((tong, baiViet) => tong + baiViet.likes, 0),
    };
  });
}
