import { giaoDienKeTiep } from "../data/giaoDien";

// =============================================================
// COMPONENT: ThanhDieuHuongDuoi
// Thanh menu nằm dưới cùng màn hình, CHỈ HIỆN TRÊN ĐIỆN THOẠI
// (CSS @media ẩn nó trên máy tính). Thay cho 2 sidebar bị ẩn.
// =============================================================
function ThanhDieuHuongDuoi({ manHinh, khiChuyenManHinh, giaoDien, khiChonGiaoDien, tenDangNhapHienTai }) {
  const laTrangCuaToi =
    manHinh.loai === "caNhan" && manHinh.tenDangNhap === tenDangNhapHienTai;

  // Danh sách nút -> dùng map() để tạo ra các nút giống nhau
  const cacNut = [
    { nhan: "Bảng tin", bieuTuong: "🏠", dangChon: manHinh.loai === "bangTin", manHinhMoi: { loai: "bangTin" } },
    { nhan: "Thành viên", bieuTuong: "👥", dangChon: manHinh.loai === "thanhVien", manHinhMoi: { loai: "thanhVien" } },
    {
      nhan: "Cá nhân",
      bieuTuong: "👤",
      dangChon: laTrangCuaToi,
      manHinhMoi: { loai: "caNhan", tenDangNhap: tenDangNhapHienTai },
    },
  ];

  return (
    <nav className="thanh-dieu-huong-duoi" aria-label="Điều hướng trên điện thoại">
      {cacNut.map((nut) => (
        <button
          key={nut.nhan}
          type="button"
          className={nut.dangChon ? "dang-chon" : ""}
          aria-current={nut.dangChon ? "page" : undefined}
          onClick={() => khiChuyenManHinh(nut.manHinhMoi)}
        >
          <span aria-hidden="true">{nut.bieuTuong}</span>
          {nut.nhan}
        </button>
      ))}

      {/* Bấm để đổi sang giao diện kế tiếp: Giáng Sinh -> Tết -> Tối -> ... */}
      <button
        type="button"
        onClick={() => khiChonGiaoDien(giaoDienKeTiep(giaoDien.ma).ma)}
        title={`Đổi sang giao diện ${giaoDienKeTiep(giaoDien.ma).ten}`}
      >
        <span aria-hidden="true">{giaoDien.bieuTuong}</span>
        {giaoDien.ten}
      </button>
    </nav>
  );
}

export default ThanhDieuHuongDuoi;
