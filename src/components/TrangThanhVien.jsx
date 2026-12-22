import { nguoiDungHienTai } from "../data/nguoiDungHienTai";
import NutTheoDoi from "./NutTheoDoi";

// =============================================================
// COMPONENT: TrangThanhVien - danh sách thành viên của lớp
// Danh sách thành viên lấy từ data/thanhVien.js, được App gắn thêm
// thống kê (số bài, lượt thích) rồi truyền xuống qua props.
// =============================================================
function TrangThanhVien({ danhSachNguoiDung, khiMoTrangCaNhan, dangTheoDoi, khiTheoDoi }) {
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
              {nguoiDung.tenDangNhap === nguoiDungHienTai.tenDangNhap && (
                <span className="nhan-cua-ban">Bạn</span>
              )}
            </button>

            {/* Không tự theo dõi chính mình. Nút nằm NGOÀI thẻ button ở trên
                (HTML không cho đặt button trong button) */}
            {nguoiDung.tenDangNhap !== nguoiDungHienTai.tenDangNhap && (
              <NutTheoDoi
                dangTheoDoi={dangTheoDoi.includes(nguoiDung.tenDangNhap)}
                khiBam={() => khiTheoDoi(nguoiDung.tenDangNhap)}
              />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default TrangThanhVien;
