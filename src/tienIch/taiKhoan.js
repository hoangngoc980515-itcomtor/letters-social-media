// =============================================================
// XEM DỮ LIỆU THEO TÀI KHOẢN ĐANG ĐĂNG NHẬP (Buổi 9)
// Bài viết chỉ LƯU "ai đã làm gì" (camXucCua, nguoiLuu, nguoiThich).
// Hàm dưới đây TÍNH RA các trường mà giao diện cũ đang dùng:
//   daThich, camXuc, daLuu (bài viết) và daThich (bình luận)
// -> Đây là DỮ LIỆU DẪN XUẤT: đổi tài khoản thì kết quả tự đổi,
//    các component PostCard, NutCamXuc, BinhLuan... KHÔNG phải sửa.
// =============================================================

export function xemTheoTaiKhoan(baiViet, tenDangNhap) {
  const camXucCuaToi = baiViet.camXucCua?.[tenDangNhap] ?? null;
  return {
    ...baiViet,
    daThich: camXucCuaToi !== null,
    camXuc: camXucCuaToi,
    daLuu: (baiViet.nguoiLuu ?? []).includes(tenDangNhap),
    binhLuan: xemBinhLuan(baiViet.binhLuan ?? [], tenDangNhap),
  };
}

// Bình luận có thể lồng câu trả lời -> hàm ĐỆ QUY (tự gọi lại cho mảng traLoi)
function xemBinhLuan(danhSachBinhLuan, tenDangNhap) {
  return danhSachBinhLuan.map((binhLuan) => ({
    ...binhLuan,
    daThich: (binhLuan.nguoiThich ?? []).includes(tenDangNhap),
    traLoi: xemBinhLuan(binhLuan.traLoi ?? [], tenDangNhap),
  }));
}

// Thêm / bớt 1 tên trong mảng (dùng cho Lưu bài, Thích bình luận). Trả về mảng MỚI.
export function batTatTrongMang(mang = [], giaTri) {
  return mang.includes(giaTri) ? mang.filter((x) => x !== giaTri) : [...mang, giaTri];
}
