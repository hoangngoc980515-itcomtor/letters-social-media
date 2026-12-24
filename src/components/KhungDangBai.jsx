import { useRef, useState } from "react";
import { nguoiDungHienTai } from "../data/nguoiDungHienTai";
import { CAC_CHU_DE } from "../tienIch/xuLyBaiViet";
import { thuNhoAnh } from "../tienIch/anh";

const SO_KY_TU_TOI_DA = 500;

// =============================================================
// COMPONENT: KhungDangBai - ô viết bài mới ở đầu bảng tin
// - Chữ đang gõ là state cục bộ `noiDung` (chỉ khung này cần biết)
// - Bấm "Đăng bài" -> gọi callback `khiDangBai(noiDung, chuDe, anh)` báo lên App,
//   App mới là nơi thêm bài viết vào state `posts`
// - `thamChieuONhap` là ref do App truyền xuống, để khi bấm "✏️ Đăng bài"
//   ở menu trái thì App đưa được con trỏ chuột vào ô nhập này
// =============================================================
// - Buổi 8: `dangGui` (true khi App đang POST lên API) để khóa nút Đăng bài
function KhungDangBai({ khiDangBai, thamChieuONhap, dangGui = false }) {
  const [noiDung, setNoiDung] = useState("");
  const [chuDe, setChuDe] = useState(CAC_CHU_DE[0]); // mặc định "Học tập"
  const [loi, setLoi] = useState(""); // câu báo lỗi validation ("" = không có lỗi)
  const [anh, setAnh] = useState(null); // ảnh đã chọn (chuỗi data URL), null = chưa chọn
  const [dangXuLyAnh, setDangXuLyAnh] = useState(false); // đang thu nhỏ ảnh

  // Ref trỏ tới <input type="file"> bị ẩn, để nút "🖼️ Ảnh" bấm hộ nó
  const oChonTep = useRef(null);

  // Dữ liệu dẫn xuất
  const noiDungGon = noiDung.trim();
  const coTheDang = noiDungGon !== "" || anh !== null; // có chữ HOẶC có ảnh là đăng được
  const sapHetKyTu = SO_KY_TU_TOI_DA - noiDung.length <= 50;

  // Buổi 8: hàm submit là async vì phải CHỜ App gửi bài lên API xong
  async function xuLyDang(suKien) {
    suKien.preventDefault(); // chặn form tải lại trang
    if (dangGui) return; // đang gửi thì không cho bấm thêm lần nữa (tránh gửi trùng)
    // Validation: form rỗng thì báo lỗi, KHÔNG đăng
    if (!coTheDang) {
      setLoi("⚠️ Vui lòng nhập nội dung hoặc chọn ảnh.");
      return;
    }
    setLoi("");
    const thanhCong = await khiDangBai(noiDungGon, chuDe, anh); // báo lên App, chờ kết quả true/false
    // Bài tập nâng cao B: CHỈ xóa trắng form khi gửi thành công.
    // Gửi lỗi -> giữ nguyên chữ và ảnh để người dùng bấm thử lại.
    if (thanhCong) {
      setNoiDung("");
      setAnh(null);
    }
  }

  // Người dùng chọn xong 1 tệp ảnh
  async function xuLyChonAnh(suKien) {
    const tepAnh = suKien.target.files[0];
    suKien.target.value = ""; // reset để lần sau chọn lại đúng tệp đó vẫn chạy onChange
    if (!tepAnh) return; // bấm Hủy, không chọn gì

    if (!tepAnh.type.startsWith("image/")) {
      setLoi("⚠️ Chỉ được chọn tệp ảnh (jpg, png...).");
      return;
    }

    setDangXuLyAnh(true);
    try {
      const chuoiAnh = await thuNhoAnh(tepAnh); // chờ thu nhỏ xong
      setAnh(chuoiAnh);
      setLoi("");
    } catch {
      setLoi("⚠️ Không đọc được ảnh này, hãy thử ảnh khác.");
    } finally {
      setDangXuLyAnh(false);
    }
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

        {/* Xem trước ảnh đã chọn, có nút ✕ để bỏ ảnh */}
        {anh && (
          <div className="xem-truoc-anh">
            <img src={anh} alt="Ảnh sẽ đăng" />
            <button type="button" className="nut-bo-anh" aria-label="Bỏ ảnh" onClick={() => setAnh(null)}>
              ✕
            </button>
          </div>
        )}

        {/* Có lỗi thì mới hiện dòng báo lỗi (&&) */}
        {loi && <p className="loi-form" role="alert">{loi}</p>}

        <div className="thanh-dang-bai">
          <span className={sapHetKyTu ? "dem-ky-tu sap-het" : "dem-ky-tu"}>
            {noiDung.length}/{SO_KY_TU_TOI_DA}
          </span>
          {/* Ô chọn tệp thật bị ẩn đi, nút "🖼️ Ảnh" đẹp hơn sẽ bấm hộ qua ref */}
          <input
            ref={oChonTep}
            type="file"
            accept="image/*"
            hidden
            onChange={xuLyChonAnh}
          />
          <button
            type="button"
            className="nut-chon-anh"
            onClick={() => oChonTep.current.click()}
            disabled={dangXuLyAnh}
          >
            {dangXuLyAnh ? "⏳ Đang xử lý..." : "🖼️ Ảnh"}
          </button>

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
          <button type="submit" className="toggle-button" disabled={dangGui}>
            {dangGui ? "⏳ Đang gửi..." : "📤 Đăng bài"}
          </button>
        </div>
      </div>
    </form>
  );
}

export default KhungDangBai;
