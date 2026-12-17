import { nguoiDungHienTai } from "../data/nguoiDungHienTai";

// =============================================================
// COMPONENT: ThanhDieuHuongDuoi
// Thanh menu nằm dưới cùng màn hình, CHỈ HIỆN TRÊN ĐIỆN THOẠI
// (CSS @media ẩn nó trên máy tính). Thay cho 2 sidebar bị ẩn.
// =============================================================
function ThanhDieuHuongDuoi({ manHinh, khiChuyenManHinh, cheDoToi, khiDoiGiaoDien }) {
  const laTrangCuaToi =
    manHinh.loai === "caNhan" && manHinh.tenDangNhap === nguoiDungHienTai.tenDangNhap;

  // Danh sách nút -> dùng map() để tạo ra các nút giống nhau
  const cacNut = [
    { nhan: "Bảng tin", bieuTuong: "🏠", dangChon: manHinh.loai === "bangTin", manHinhMoi: { loai: "bangTin" } },
    { nhan: "Thành viên", bieuTuong: "👥", dangChon: manHinh.loai === "thanhVien", manHinhMoi: { loai: "thanhVien" } },
    {
      nhan: "Cá nhân",
      bieuTuong: "👤",
      dangChon: laTrangCuaToi,
      manHinhMoi: { loai: "caNhan", tenDangNhap: nguoiDungHienTai.tenDangNhap },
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

      <button type="button" onClick={khiDoiGiaoDien}>
        <span aria-hidden="true">{cheDoToi ? "☀️" : "🌙"}</span>
        {cheDoToi ? "Sáng" : "Tối"}
      </button>
    </nav>
  );
}

export default ThanhDieuHuongDuoi;
