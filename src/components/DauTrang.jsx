import { useRef, useState } from "react";
import ThanhTimKiem from "./ThanhTimKiem";
import { useBamRaNgoai } from "../tienIch/useBamRaNgoai";
import { sapXepBaiViet } from "../tienIch/xuLyBaiViet";
import { thoiGianTuongDoi } from "../tienIch/thoiGian";

// Số thông báo hiển thị = 3 bài viết mới nhất
const SO_THONG_BAO = 3;

// =============================================================
// COMPONENT: DauTrang (Header)
// Gồm 2 phần:
//  1. Banner Giáng Sinh (cuộn đi bình thường)
//  2. Thanh công cụ DÍNH trên cùng: điều hướng, tìm kiếm,
//     đổi giao diện sáng/tối, thông báo, menu tài khoản
// =============================================================
function DauTrang({
  tuKhoaTimKiem,
  khiDoiTuKhoa,
  danhSachNguoiDung,
  danhSachBaiViet,
  manHinh,
  khiChuyenManHinh,
  khiMoTrangCaNhan,
  cheDoToi,
  khiDoiGiaoDien,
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
          <span className="holiday-badge">🎄 Giáng Sinh 2026</span>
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
            {/* --- Nút đổi giao diện sáng / tối --- */}
            <button
              className="nut-tron"
              onClick={khiDoiGiaoDien}
              aria-label={cheDoToi ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"}
              title={cheDoToi ? "Giao diện sáng" : "Giao diện tối"}
            >
              {cheDoToi ? "☀️" : "🌙"}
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
                  <button className="muc-menu" onClick={() => chonMuc(khiDoiGiaoDien)}>
                    {cheDoToi ? "☀️ Giao diện sáng" : "🌙 Giao diện tối"}
                  </button>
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
