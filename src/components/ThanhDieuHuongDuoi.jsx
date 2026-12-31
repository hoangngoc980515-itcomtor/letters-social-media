import { useLocation, useNavigate } from "react-router-dom";
import { giaoDienKeTiep } from "../data/giaoDien";

// =============================================================
// COMPONENT: ThanhDieuHuongDuoi
// Thanh menu nằm dưới cùng màn hình, CHỈ HIỆN TRÊN ĐIỆN THOẠI
// (CSS @media ẩn nó trên máy tính). Thay cho 2 sidebar bị ẩn.
// Buổi 10: mỗi nút ứng với 1 đường dẫn (Route); useLocation() để biết nút nào đang chọn.
// =============================================================
function ThanhDieuHuongDuoi({
  khiMoBangTin,
  khiMoTrangCaNhan,
  tenDangNhapDangXem,
  giaoDien,
  khiChonGiaoDien,
  tenDangNhapHienTai,
}) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const laTrangCuaToi =
    pathname === "/trang-ca-nhan" && (tenDangNhapDangXem ?? tenDangNhapHienTai) === tenDangNhapHienTai;

  // Danh sách nút -> dùng map() để tạo ra các nút giống nhau
  const cacNut = [
    { nhan: "Bảng tin", bieuTuong: "🏠", dangChon: pathname === "/", khiBam: khiMoBangTin },
    { nhan: "Bản đồ", bieuTuong: "🗺️", dangChon: pathname === "/map", khiBam: () => navigate("/map") },
    { nhan: "Thành viên", bieuTuong: "👥", dangChon: pathname === "/thanh-vien", khiBam: () => navigate("/thanh-vien") },
    { nhan: "Cá nhân", bieuTuong: "👤", dangChon: laTrangCuaToi, khiBam: () => khiMoTrangCaNhan(tenDangNhapHienTai) },
  ];

  return (
    <nav className="thanh-dieu-huong-duoi" aria-label="Điều hướng trên điện thoại">
      {cacNut.map((nut) => (
        <button
          key={nut.nhan}
          type="button"
          className={nut.dangChon ? "dang-chon" : ""}
          aria-current={nut.dangChon ? "page" : undefined}
          onClick={nut.khiBam}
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
