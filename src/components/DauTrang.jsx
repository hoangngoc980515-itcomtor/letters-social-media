import { useRef, useState } from "react";
import ThanhTimKiem from "./ThanhTimKiem";
import { useBamRaNgoai } from "../tienIch/useBamRaNgoai";

// Người dùng đang đăng nhập (tạm thời ghi cứng, sau này lấy từ đăng nhập)
const nguoiDungHienTai = {
  ten: "Nguyễn Thị Hoàng Ngọc",
  tenNgan: "Hoàng Ngọc",
  tenDangNhap: "hoangngoc",
  anhDaiDien: "avatar-4.png",
};

// Số thông báo hiển thị = 3 bài viết mới nhất
const SO_THONG_BAO = 3;

// =============================================================
// COMPONENT: DauTrang (Header)
// Gồm 2 phần:
//  1. Banner Giáng Sinh (cuộn đi bình thường)
//  2. Thanh công cụ DÍNH trên cùng: tìm kiếm, điều hướng,
//     thông báo, menu tài khoản
// =============================================================
function DauTrang({ tuKhoaTimKiem, khiDoiTuKhoa, danhSachNguoiDung, danhSachBaiViet }) {
  // Menu nào đang mở: null (không mở) | "thongBao" | "taiKhoan"
  // -> Dùng 1 state thay vì 2 biến true/false để đảm bảo chỉ mở 1 menu một lúc
  const [menuDangMo, setMenuDangMo] = useState(null);
  const [daXemThongBao, setDaXemThongBao] = useState(false);

  const khungMenu = useRef(null);
  useBamRaNgoai(khungMenu, () => setMenuDangMo(null));

  // Thông báo dẫn xuất từ dữ liệu bài viết: những bài đăng gần nhất
  const danhSachThongBao = danhSachBaiViet.slice(-SO_THONG_BAO).reverse();
  const soThongBaoChuaXem = daXemThongBao ? 0 : danhSachThongBao.length;

  function batTatMenu(tenMenu) {
    setMenuDangMo((menuCu) => (menuCu === tenMenu ? null : tenMenu));
    if (tenMenu === "thongBao") {
      setDaXemThongBao(true);
    }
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
            <a className="nut-dieu-huong dang-chon" href="#feed-area" title="Trang chủ">
              🏠 <span>Trang chủ</span>
            </a>
            <button className="nut-dieu-huong" disabled title="Chưa triển khai">
              👥 <span>Thành viên</span>
            </button>
          </nav>

          <ThanhTimKiem
            tuKhoa={tuKhoaTimKiem}
            khiDoiTuKhoa={khiDoiTuKhoa}
            danhSachNguoiDung={danhSachNguoiDung}
          />

          <div className="cum-ben-phai" ref={khungMenu}>
            {/* --- Nút thông báo --- */}
            <div className="khung-menu">
              <button
                className="nut-thong-bao"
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
                    <div className="muc-thong-bao" key={baiViet.id}>
                      <img src={duongDanAnh(baiViet.avatar)} alt="" />
                      <p>
                        <strong>{baiViet.author}</strong> vừa đăng bài viết mới
                        <small>lúc {baiViet.time}</small>
                      </p>
                    </div>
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
                  <button className="muc-menu" disabled title="Chưa triển khai">
                    👤 Trang cá nhân
                  </button>
                  <button className="muc-menu" disabled title="Chưa triển khai">
                    ⚙️ Cài đặt
                  </button>
                  <button className="muc-menu" disabled title="Chưa triển khai">
                    🚪 Đăng xuất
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
