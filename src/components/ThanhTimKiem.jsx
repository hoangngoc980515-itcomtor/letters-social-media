import { useRef, useState } from "react";
import ToSangTuKhoa from "./ToSangTuKhoa";
import { timNguoiDung } from "../tienIch/xuLyChuoi";
import { useBamRaNgoai } from "../tienIch/useBamRaNgoai";

// =============================================================
// COMPONENT: ThanhTimKiem
// - Ô nhập là "controlled input": giá trị lấy từ props `tuKhoa`
//   (state nằm ở App), mỗi lần gõ gọi `khiDoiTuKhoa` báo lên cha.
// - Bên dưới hiện danh sách GỢI Ý NGƯỜI DÙNG khớp với từ khóa,
//   bấm vào 1 người thì mở trang cá nhân của người đó.
// =============================================================
function ThanhTimKiem({ tuKhoa, khiDoiTuKhoa, danhSachNguoiDung, khiChonNguoiDung }) {
  // State riêng của thanh tìm kiếm: có đang mở ô gợi ý không
  const [dangMoGoiY, setDangMoGoiY] = useState(false);

  // Ref trỏ tới khung tìm kiếm để biết người dùng có bấm ra ngoài không
  const khungTimKiem = useRef(null);
  useBamRaNgoai(khungTimKiem, () => setDangMoGoiY(false));

  // Dữ liệu dẫn xuất (derived): tính lại mỗi lần render, không cần state
  const danhSachGoiY = timNguoiDung(danhSachNguoiDung, tuKhoa);
  const coHienGoiY = dangMoGoiY && danhSachGoiY.length > 0;

  function xuLyNhap(suKien) {
    khiDoiTuKhoa(suKien.target.value);
    setDangMoGoiY(true);
  }

  function chonNguoiDung(nguoiDung) {
    khiDoiTuKhoa(""); // xóa từ khóa
    setDangMoGoiY(false);
    khiChonNguoiDung(nguoiDung.tenDangNhap); // báo lên App: mở trang cá nhân
  }

  function xoaTuKhoa() {
    khiDoiTuKhoa("");
    setDangMoGoiY(false);
  }

  // Phím Esc: lần 1 đóng gợi ý, lần 2 xóa từ khóa
  function xuLyBanPhim(suKien) {
    if (suKien.key === "Escape") {
      if (coHienGoiY) {
        setDangMoGoiY(false);
      } else {
        xoaTuKhoa();
      }
    }
  }

  return (
    <div className="thanh-tim-kiem" ref={khungTimKiem} role="search">
      <span className="bieu-tuong-tim-kiem" aria-hidden="true">
        🔍
      </span>

      <input
        type="text"
        value={tuKhoa}
        onChange={xuLyNhap}
        onFocus={() => setDangMoGoiY(true)}
        onKeyDown={xuLyBanPhim}
        placeholder="Tìm tên, @username hoặc nội dung..."
        aria-label="Tìm kiếm người dùng và bài viết"
        aria-expanded={coHienGoiY}
        autoComplete="off"
      />

      {/* Chỉ hiện nút xóa khi đã nhập gì đó (conditional rendering) */}
      {tuKhoa && (
        <button
          type="button"
          className="nut-xoa-tu-khoa"
          onClick={xoaTuKhoa}
          aria-label="Xóa từ khóa"
        >
          ✕
        </button>
      )}

      {coHienGoiY && (
        <ul className="danh-sach-goi-y">
          <li className="tieu-de-goi-y">Người dùng</li>

          {danhSachGoiY.map((nguoiDung) => (
            <li key={nguoiDung.tenDangNhap}>
              <button type="button" onClick={() => chonNguoiDung(nguoiDung)}>
                <img
                  src={`${import.meta.env.BASE_URL}images/${nguoiDung.anhDaiDien}`}
                  alt=""
                />
                <span>
                  <strong>
                    <ToSangTuKhoa vanBan={nguoiDung.ten} tuKhoa={tuKhoa} />
                  </strong>
                  <small>
                    @<ToSangTuKhoa vanBan={nguoiDung.tenDangNhap} tuKhoa={tuKhoa} />
                    {" · "}
                    {nguoiDung.soBaiViet} bài viết
                  </small>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ThanhTimKiem;
