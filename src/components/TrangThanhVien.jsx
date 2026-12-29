import NutTheoDoi from "./NutTheoDoi";

// =============================================================
// COMPONENT: TrangThanhVien - danh sách thành viên của lớp
// Danh sách thành viên lấy từ data/thanhVien.js, được App gắn thêm
// thống kê (số bài, lượt thích) rồi truyền xuống qua props.
// =============================================================
// Buổi 9: có thêm nút "🔑 Đăng nhập" để đổi tài khoản (tiện trên điện thoại, vì sidebar phải bị ẩn)
function TrangThanhVien({
  danhSachNguoiDung,
  khiMoTrangCaNhan,
  dangTheoDoi,
  khiTheoDoi,
  tenDangNhapHienTai,
  khiDangNhap,
}) {
  // Sắp xếp theo tên tiếng Việt (sao chép mảng trước khi sort)
  const danhSachDaSapXep = [...danhSachNguoiDung].sort((a, b) =>
    a.ten.localeCompare(b.ten, "vi")
  );

  return (
    <section>
      <div className="feed-heading">
        <h2>👥 Thành viên</h2>
      </div>
      <p className="feed-description">
        Lớp có {danhSachNguoiDung.length} thành viên, bạn đang theo dõi {dangTheoDoi.length} người.
        Bấm vào một người để xem trang cá nhân.
      </p>

      <ul className="luoi-thanh-vien">
        {danhSachDaSapXep.map((nguoiDung) => (
          <li key={nguoiDung.tenDangNhap} className="o-thanh-vien">
            <button
              type="button"
              className="the-thanh-vien"
              onClick={() => khiMoTrangCaNhan(nguoiDung.tenDangNhap)}
            >
              <img src={`${import.meta.env.BASE_URL}images/${nguoiDung.anhDaiDien}`} alt="" />
              <strong>{nguoiDung.ten}</strong>
              <span className="post-username">@{nguoiDung.tenDangNhap}</span>
              <span className="gioi-thieu">{nguoiDung.gioiThieu}</span>
              <span className="thong-ke-nho">
                ✍️ {nguoiDung.soBaiViet} bài · ❤️ {nguoiDung.tongLuotThich}
              </span>
              {nguoiDung.tenDangNhap === tenDangNhapHienTai && (
                <span className="nhan-cua-ban">Bạn</span>
              )}
            </button>

            {/* Không tự theo dõi chính mình. Nút nằm NGOÀI thẻ button ở trên
                (HTML không cho đặt button trong button) */}
            {nguoiDung.tenDangNhap !== tenDangNhapHienTai && (
              <div className="nhom-nut-thanh-vien">
                <NutTheoDoi
                  dangTheoDoi={dangTheoDoi.includes(nguoiDung.tenDangNhap)}
                  khiBam={() => khiTheoDoi(nguoiDung.tenDangNhap)}
                />
                <button
                  type="button"
                  className="nut-phu nut-dang-nhap-tv"
                  onClick={() => khiDangNhap(nguoiDung.tenDangNhap)}
                >
                  🔑 Đăng nhập
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default TrangThanhVien;
