// =============================================================
// CÁC GIAO DIỆN (THEME) CỦA TRANG
// Mỗi giao diện là 1 object. App giữ `giaoDien` (mã: "noel" / "tet" / "toi")
// trong state, rồi lấy thông tin ở đây để hiển thị (dữ liệu dẫn xuất).
// Màu sắc nằm trong index.css theo thuộc tính data-giao-dien trên thẻ <html>.
// Muốn thêm giao diện mới (vd Trung Thu): thêm 1 object + 1 khối CSS.
// =============================================================
export const CAC_GIAO_DIEN = [
  {
    ma: "noel",
    bieuTuong: "🎄",
    ten: "Giáng Sinh",
    nhanDauTrang: "🎄 Giáng Sinh 2026",
    kyHieuRoi: ["❄"], // các ký hiệu rơi trên màn hình
    kyHieuThe: "❄", // trang trí góc mỗi bài viết
    loiChuc: "🎄 Merry Christmas!",
  },
  {
    ma: "tet",
    bieuTuong: "🧧",
    ten: "Tết",
    // 2027 là năm Đinh Mùi - con Dê
    nhanDauTrang: "🧧 Tết Đinh Mùi 2027",
    kyHieuRoi: ["🌸", "🌼"], // hoa đào (miền Bắc) và hoa mai (miền Nam)
    kyHieuThe: "🌸",
    loiChuc: "🧧 Chúc Mừng Năm Mới · An Khang Thịnh Vượng!",
  },
  {
    ma: "toi",
    bieuTuong: "🌙",
    ten: "Tối",
    nhanDauTrang: "🎄 Giáng Sinh 2026",
    kyHieuRoi: ["❄"],
    kyHieuThe: "❄",
    loiChuc: "🎄 Merry Christmas!",
  },
];

export const GIAO_DIEN_MAC_DINH = "noel";

// Lấy thông tin 1 giao diện theo mã. Mã lạ (vd dữ liệu cũ hỏng) thì dùng giao diện đầu tiên.
export function layGiaoDien(ma) {
  return CAC_GIAO_DIEN.find((giaoDien) => giaoDien.ma === ma) ?? CAC_GIAO_DIEN[0];
}

// Giao diện kế tiếp khi bấm nút đổi nhanh: Giáng Sinh -> Tết -> Tối -> Giáng Sinh ...
export function giaoDienKeTiep(ma) {
  const viTri = CAC_GIAO_DIEN.findIndex((giaoDien) => giaoDien.ma === ma);
  return CAC_GIAO_DIEN[(viTri + 1) % CAC_GIAO_DIEN.length];
}
