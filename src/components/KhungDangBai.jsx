import { useState } from "react";
import { nguoiDungHienTai } from "../data/nguoiDungHienTai";
import { CAC_CHU_DE } from "../tienIch/xuLyBaiViet";

const SO_KY_TU_TOI_DA = 500;

// =============================================================
// COMPONENT: KhungDangBai - ô viết bài mới ở đầu bảng tin
// - Chữ đang gõ là state cục bộ `noiDung` (chỉ khung này cần biết)
// - Bấm "Đăng bài" -> gọi callback `khiDangBai(noiDung, chuDe)` báo lên App,
//   App mới là nơi thêm bài viết vào state `posts`
// - `thamChieuONhap` là ref do App truyền xuống, để khi bấm "✏️ Đăng bài"
//   ở menu trái thì App đưa được con trỏ chuột vào ô nhập này
// =============================================================
function KhungDangBai({ khiDangBai, thamChieuONhap }) {
  const [noiDung, setNoiDung] = useState("");
  const [chuDe, setChuDe] = useState(CAC_CHU_DE[0]); // mặc định "Học tập"
  const [loi, setLoi] = useState(""); // câu báo lỗi validation ("" = không có lỗi)

  // Dữ liệu dẫn xuất
  const noiDungGon = noiDung.trim();
  const coTheDang = noiDungGon !== "";
  const sapHetKyTu = SO_KY_TU_TOI_DA - noiDung.length <= 50;

  function xuLyDang(suKien) {
    suKien.preventDefault(); // chặn form tải lại trang
    // Validation: form rỗng thì báo lỗi, KHÔNG đăng
    if (!coTheDang) {
      setLoi("⚠️ Vui lòng nhập nội dung bài viết.");
      return;
    }
    khiDangBai(noiDungGon, chuDe); // báo lên App
    setNoiDung(""); // đăng xong thì xóa trắng ô nhập
    setLoi("");
  }

  function xuLyNhap(suKien) {
    setNoiDung(suKien.target.value);
    setLoi(""); // bắt đầu gõ lại thì ẩn lỗi
  }

  // Ctrl + Enter (hoặc Cmd + Enter trên Mac) để đăng nhanh
  function xuLyBanPhim(suKien) {
    if (suKien.key === "Enter" && (suKien.ctrlKey || suKien.metaKey)) {
      xuLyDang(suKien);
    }
  }

  return (
    <form className="khung-dang-bai" onSubmit={xuLyDang}>
      <img
        className="anh-nguoi-dang"
        src={`${import.meta.env.BASE_URL}images/${nguoiDungHienTai.anhDaiDien}`}
        alt=""
      />

      <div className="noi-dung-dang-bai">
        <textarea
          ref={thamChieuONhap}
          value={noiDung}
          onChange={xuLyNhap}
          onKeyDown={xuLyBanPhim}
          placeholder={`${nguoiDungHienTai.tenNgan} ơi, bạn đang nghĩ gì thế? 🎄`}
          aria-label="Nội dung bài viết mới"
          maxLength={SO_KY_TU_TOI_DA}
          rows={3}
          aria-invalid={loi !== ""}
        />

        {/* Có lỗi thì mới hiện dòng báo lỗi (&&) */}
        {loi && <p className="loi-form" role="alert">{loi}</p>}

        <div className="thanh-dang-bai">
          <span className={sapHetKyTu ? "dem-ky-tu sap-het" : "dem-ky-tu"}>
            {noiDung.length}/{SO_KY_TU_TOI_DA}
          </span>
          <select
            className="o-chu-de-dang-bai"
            value={chuDe}
            onChange={(suKien) => setChuDe(suKien.target.value)}
            aria-label="Chủ đề bài viết"
          >
            {CAC_CHU_DE.map((tenChuDe) => (
              <option key={tenChuDe}>{tenChuDe}</option>
            ))}
          </select>
          <span className="goi-y-phim">Gõ #chủđề để gắn hashtag · Ctrl + Enter để đăng</span>
          <button type="submit" className="toggle-button">
            📤 Đăng bài
          </button>
        </div>
      </div>
    </form>
  );
}

export default KhungDangBai;
