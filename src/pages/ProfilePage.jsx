import { Link } from "react-router-dom";
import { nhaPhatTrien, hanhTrinhHoc, congNghe } from "../data/nhaPhatTrien";

// =============================================================
// Buổi 10 - TRANG HỒ SƠ "/profile": giới thiệu NHÀ PHÁT TRIỂN của ứng dụng
// Thông tin lấy từ data/nhaPhatTrien.js (sửa file đó là trang tự đổi).
// posts: để đếm số bài nhà phát triển đã đăng (dữ liệu dẫn xuất, không cần state).
// =============================================================
export default function ProfilePage({ posts, khiMoTrangCaNhan }) {
  const soBaiDaDang = posts.filter((post) => post.username === nhaPhatTrien.tenDangNhap).length;
  const soLuotThich = posts
    .filter((post) => post.username === nhaPhatTrien.tenDangNhap)
    .reduce((tong, post) => tong + post.likes, 0);

  return (
    <section className="trang-rieng ho-so-nha-phat-trien">
      <div className="dau-ho-so">
        <img
          className="anh-ho-so"
          src={`${import.meta.env.BASE_URL}images/${nhaPhatTrien.anhDaiDien}`}
          alt={nhaPhatTrien.hoTen}
        />
        <div>
          <p className="nhan-trang">👩‍💻 Hồ sơ nhà phát triển</p>
          <h2>{nhaPhatTrien.hoTen}</h2>
          <p className="vai-tro">{nhaPhatTrien.vaiTro}</p>
        </div>
      </div>

      <p>{nhaPhatTrien.gioiThieu}</p>

      <dl className="bang-thong-tin">
        <dt>Họ tên</dt>
        <dd>{nhaPhatTrien.hoTen}</dd>
        <dt>Lớp / môn</dt>
        <dd>{nhaPhatTrien.lop}</dd>
        <dt>Ứng dụng</dt>
        <dd>{nhaPhatTrien.ungDung}</dd>
        <dt>Tài khoản</dt>
        <dd>
          <button type="button" className="nut-ten" onClick={() => khiMoTrangCaNhan(nhaPhatTrien.tenDangNhap)}>
            @{nhaPhatTrien.tenDangNhap}
          </button>{" "}
          · {soBaiDaDang} bài viết · {soLuotThich} lượt cảm xúc
        </dd>
        <dt>Mã nguồn</dt>
        <dd>
          {/* Link ra trang web KHÁC thì dùng thẻ <a> thường, không dùng Link của React Router */}
          <a href={nhaPhatTrien.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </dd>
      </dl>

      <h3>🛠️ Công nghệ đã dùng</h3>
      <ul className="danh-sach-the">
        {congNghe.map((ten) => (
          <li key={ten}>{ten}</li>
        ))}
      </ul>

      <h3>📚 Hành trình xây dựng dự án</h3>
      <ol className="hanh-trinh">
        {hanhTrinhHoc.map((muc) => (
          <li key={muc.buoi}>
            <strong>{muc.buoi}:</strong> {muc.noiDung}
          </li>
        ))}
      </ol>

      <p className="goi-y-nho">
        Xem thêm phần <Link to="/about">Giới thiệu</Link> ứng dụng.
      </p>
    </section>
  );
}
