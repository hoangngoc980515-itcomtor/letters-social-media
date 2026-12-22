// =============================================================
// HÀM XỬ LÝ BÌNH LUẬN (có trả lời lồng bên trong)
// Mỗi bình luận: { id, tacGia, tenDangNhap, anhDaiDien, noiDung, thoiGian,
//                  luotThich, daThich, traLoi: [ ...các bình luận trả lời ] }
// =============================================================

// Tạo MẢNG MỚI trong đó bình luận có id = idBinhLuan được thay bằng hamDoi(binhLuanCu).
// Bình luận có thể nằm ở ngoài cùng HOẶC nằm trong traLoi của bình luận khác,
// nên hàm tự gọi lại chính nó (đệ quy) để tìm tiếp bên trong traLoi.
export function doiBinhLuan(danhSachBinhLuan, idBinhLuan, hamDoi) {
  return danhSachBinhLuan.map((binhLuan) => {
    if (binhLuan.id === idBinhLuan) {
      return hamDoi(binhLuan);
    }
    if (binhLuan.traLoi?.length) {
      return { ...binhLuan, traLoi: doiBinhLuan(binhLuan.traLoi, idBinhLuan, hamDoi) };
    }
    return binhLuan; // không liên quan -> giữ nguyên
  });
}

// Đếm tất cả bình luận của 1 bài, tính cả các câu trả lời
export function demBinhLuan(baiViet) {
  return baiViet.binhLuan.reduce(
    (tong, binhLuan) => tong + 1 + (binhLuan.traLoi?.length ?? 0),
    0
  );
}
