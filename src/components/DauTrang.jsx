import { useRef, useState } from "react";
import ThanhTimKiem from "./ThanhTimKiem";
import { useBamRaNgoai } from "../tienIch/useBamRaNgoai";
import { sapXepBaiViet } from "../tienIch/xuLyBaiViet";
import { thoiGianTuongDoi } from "../tienIch/thoiGian";
import { CAC_GIAO_DIEN, giaoDienKeTiep } from "../data/giaoDien";

// Số thông báo hiển thị = 3 bài viết mới nhất
const SO_THONG_BAO = 3;

// =============================================================
// COMPONENT: DauTrang (Header)
// Gồm 2 phần:
//  1. Banner (Giáng Sinh hoặc Tết, cuộn đi bình thường)
//  2. Thanh công cụ DÍNH trên cùng: điều hướng, tìm kiếm,
//     đổi giao diện (Giáng Sinh / Tết / Tối), thông báo, menu tài khoản
// =============================================================
function DauTrang({
  tuKhoaTimKiem,
  khiDoiTuKhoa,
  danhSachNguoiDung,
  danhSachBaiViet,
  manHinh,
  khiChuyenManHinh,
  khiMoTrangCaNhan,
  giaoDien, // thông tin giao diện đang dùng { ma, ten, bieuTuong, nhanDauTrang... }
  khiChonGiaoDien, // callback: chọn giao diện theo mã "noel" / "tet" / "toi"
  khiKhoiPhucDuLieu,
  bayGio,
  nguoiDungHienTai, // Buổi 9: người đang đăng nhập (App truyền xuống)
  khiDoiTaiKhoan, // Buổi 9: mở trang Thành viên để chọn tài khoản khác
}) {
  // Menu nào đang mở: null (không mở) | "thongBao" | "taiKhoan"
  // -> Dùng 1 state thay vì 2 biến true/false để đảm bảo chỉ mở 1 menu một lúc
  const [menuDangMo, setMenuDangMo] = useState(null);
  const [daXemThongBao, setDaXemThongBao] = useState(false);

  const khungMenu = useRef(null);
  useBamRaNgoai(khungMenu, () => setMenuDangMo(null));

  // Thông báo dẫn xuất từ dữ liệu bài viết: những bài đăng mới nhất
  const danhSachThongBao = sapXepBaiViet(danhSachBaiViet, "moiNhat").slice(0, SO_THONG_BAO);
  const soThongBaoChuaXem = daXemThongBao ? 0 : danhSachThongBao.length;

  function batTatMenu(tenMenu) {
    setMenuDangMo((menuCu) => (menuCu === tenMenu ? null : tenMenu));
    if (tenMenu === "thongBao") {
      setDaXemThongBao(true);
    }
  }

  // Chọn 1 mục trong menu: đóng menu rồi mới làm việc tương ứng
  function chonMuc(hanhDong) {
    setMenuDangMo(null);
    hanhDong();
  }

  const duongDanAnh = (tenAnh) => `${import.meta.env.BASE_URL}images/${tenAnh}`;

  return (
    <>
      {/* ===== Phần 1: Banner ===== */}
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-icon" aria-hidden="true">💌</span>
            <div>
              <h1>Letters Social Mini <span aria-hidden="true">✨</span></h1>
              <p>Bảng tin lớp Ứng dụng Web</p>
            </div>
          </div>
          <span className="holiday-badge">{giaoDien.nhanDauTrang}</span>
        </div>
      </header>

      {/* ===== Phần 2: Thanh công cụ dính trên cùng ===== */}
      <div className="thanh-cong-cu">
        <div className="thanh-cong-cu-ben-trong">
          <nav className="menu-dieu-huong" aria-label="Điều hướng chính">
            <button
              className={manHinh.loai === "bangTin" ? "nut-dieu-huong dang-chon" : "nut-dieu-huong"}
              onClick={() => khiChuyenManHinh({ loai: "bangTin" })}
              title="Trang chủ"
            >
              🏠 <span>Trang chủ</span>
            </button>
            <button
              className={manHinh.loai === "thanhVien" ? "nut-dieu-huong dang-chon" : "nut-dieu-huong"}
              onClick={() => khiChuyenManHinh({ loai: "thanhVien" })}
              title="Thành viên"
            >
              👥 <span>Thành viên</span>
            </button>
          </nav>

          <ThanhTimKiem
            tuKhoa={tuKhoaTimKiem}
            khiDoiTuKhoa={khiDoiTuKhoa}
            danhSachNguoiDung={danhSachNguoiDung}
            khiChonNguoiDung={khiMoTrangCaNhan}
          />

          <div className="cum-ben-phai" ref={khungMenu}>
            {/* --- Nút đổi nhanh giao diện: Giáng Sinh -> Tết -> Tối -> ... --- */}
            <button
              className="nut-tron"
              onClick={() => khiChonGiaoDien(giaoDienKeTiep(giaoDien.ma).ma)}
              aria-label={`Giao diện ${giaoDien.ten}, bấm để đổi sang ${giaoDienKeTiep(giaoDien.ma).ten}`}
              title={`Giao diện ${giaoDien.ten} (bấm để đổi sang ${giaoDienKeTiep(giaoDien.ma).ten})`}
            >
              {giaoDien.bieuTuong}
            </button>

            {/* --- Nút thông báo --- */}
            <div className="khung-menu">
              <button
                className="nut-tron"
                onClick={() => batTatMenu("thongBao")}
                aria-expanded={menuDangMo === "thongBao"}
                aria-label={`Thông báo (${soThongBaoChuaXem} chưa xem)`}
              >
                🔔
                {soThongBaoChuaXem > 0 && (
                  <span className="cham-do">{soThongBaoChuaXem}</span>
                )}
              </button>

              {menuDangMo === "thongBao" && (
                <div className="hop-tha-xuong">
                  <h3>🔔 Thông báo</h3>
                  {danhSachThongBao.map((baiViet) => (
                    <button
                      className="muc-thong-bao"
                      key={baiViet.id}
                      onClick={() => chonMuc(() => khiMoTrangCaNhan(baiViet.username))}
                    >
                      <img src={duongDanAnh(baiViet.avatar)} alt="" />
                      <span>
                        <strong>{baiViet.author}</strong> vừa đăng bài viết mới
                        <small>{thoiGianTuongDoi(baiViet.thoiGianDang, bayGio)}</small>
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* --- Nút tài khoản --- */}
            <div className="khung-menu">
              <button
                className="nut-tai-khoan"
                onClick={() => batTatMenu("taiKhoan")}
                aria-expanded={menuDangMo === "taiKhoan"}
              >
                <img src={duongDanAnh(nguoiDungHienTai.anhDaiDien)} alt="" />
                <span className="ten-tai-khoan">{nguoiDungHienTai.tenNgan}</span>
                <span aria-hidden="true">▾</span>
              </button>

              {menuDangMo === "taiKhoan" && (
                <div className="hop-tha-xuong">
                  <div className="thong-tin-tai-khoan">
                    <img src={duongDanAnh(nguoiDungHienTai.anhDaiDien)} alt="" />
                    <p>
                      <strong>{nguoiDungHienTai.ten}</strong>
                      <small>@{nguoiDungHienTai.tenDangNhap}</small>
                    </p>
                  </div>
                  <button
                    className="muc-menu"
                    onClick={() => chonMuc(() => khiMoTrangCaNhan(nguoiDungHienTai.tenDangNhap))}
                  >
                    👤 Trang cá nhân
                  </button>
                  {/* Chọn 1 trong các giao diện, cái đang dùng có dấu ✓ */}
                  <p className="tieu-de-menu">Giao diện</p>
                  {CAC_GIAO_DIEN.map((muc) => (
                    <button
                      key={muc.ma}
                      className={muc.ma === giaoDien.ma ? "muc-menu dang-chon" : "muc-menu"}
                      aria-pressed={muc.ma === giaoDien.ma}
                      onClick={() => chonMuc(() => khiChonGiaoDien(muc.ma))}
                    >
                      {muc.bieuTuong} {muc.ten} {muc.ma === giaoDien.ma && "✓"}
                    </button>
                  ))}
                  <button className="muc-menu" onClick={() => chonMuc(khiKhoiPhucDuLieu)}>
                    🔄 Khôi phục dữ liệu mẫu
                  </button>
                  <button className="muc-menu" onClick={() => chonMuc(khiDoiTaiKhoan)}>
                    🔐 Đổi tài khoản
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default DauTrang;
