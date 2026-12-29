// =============================================================
// COMPONENT: DanhSachTaiKhoan - đăng nhập tài khoản (Buổi 9, sidebar phải)
// Hiện các tài khoản của lớp. Bấm "Đăng nhập" -> gọi khiDangNhap(tenDangNhap)
// báo lên App. App đổi state tenDangNhapHienTai rồi mở trang cá nhân của
// người đó (có khung đăng bài) -> Lifting State Up.
// Không có Backend nên đây là đăng nhập GIẢ LẬP (không cần mật khẩu).
// =============================================================
function DanhSachTaiKhoan({ danhSachNguoiDung, tenDangNhapHienTai, khiDangNhap }) {
  return (
    <section className="panel danh-sach-tai-khoan" aria-label="Đăng nhập tài khoản">
      <h2>🔐 Tài khoản</h2>
      <p className="mo-ta-panel">Bấm Đăng nhập để vào trang của thành viên và đăng bài.</p>

      <ul>
        {danhSachNguoiDung.map((nguoiDung) => {
          const dangDung = nguoiDung.tenDangNhap === tenDangNhapHienTai;
          return (
            <li key={nguoiDung.tenDangNhap} className={dangDung ? "dang-dung" : ""}>
              <img src={`${import.meta.env.BASE_URL}images/${nguoiDung.anhDaiDien}`} alt="" />
              <span className="ten-tk">
                <strong>{nguoiDung.ten}</strong>
                <small>@{nguoiDung.tenDangNhap}</small>
              </span>
              {/* Tài khoản đang dùng: hiện nhãn. Tài khoản khác: hiện nút (? :) */}
              {dangDung ? (
                <span className="nhan-dang-dung">Đang dùng</span>
              ) : (
                <button
                  type="button"
                  className="nut-dang-nhap"
                  onClick={() => khiDangNhap(nguoiDung.tenDangNhap)}
                  aria-label={`Đăng nhập bằng tài khoản ${nguoiDung.ten}`}
                >
                  Đăng nhập
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default DanhSachTaiKhoan;
