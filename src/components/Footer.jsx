import { useState } from "react";

const SO_KY_TU_TOI_THIEU = 10;

// =============================================================
// COMPONENT: Footer - chân trang + ô góp ý (form có validation)
// State cục bộ: chỉ Footer cần biết nên để ngay tại đây.
// =============================================================
function Footer() {
  const [gopY, setGopY] = useState(""); // chữ đang gõ (controlled input)
  const [loi, setLoi] = useState(""); // câu báo lỗi, "" = không lỗi
  const [soLanGop, setSoLanGop] = useState(0); // đã gửi bao nhiêu góp ý

  function xuLyGui(suKien) {
    suKien.preventDefault(); // chặn form tải lại trang
    const gopYGon = gopY.trim();

    // Validation: kiểm tra từng trường hợp sai, sai thì báo lỗi và DỪNG (return)
    if (gopYGon === "") {
      setLoi("⚠️ Vui lòng nhập góp ý.");
      return;
    }
    if (gopYGon.length < SO_KY_TU_TOI_THIEU) {
      setLoi(`⚠️ Góp ý cần ít nhất ${SO_KY_TU_TOI_THIEU} ký tự.`);
      return;
    }

    // Hợp lệ
    setSoLanGop((cu) => cu + 1);
    setGopY("");
    setLoi("");
  }

  return (
    <footer className="footer">
      <form className="form-gop-y" onSubmit={xuLyGui} noValidate>
        <label htmlFor="o-gop-y">💌 Góp ý cho Letters Social Mini</label>
        <div className="hang-gop-y">
          <input
            id="o-gop-y"
            value={gopY}
            onChange={(suKien) => {
              setGopY(suKien.target.value);
              setLoi("");
            }}
            placeholder="Bạn muốn trang có thêm chức năng gì?"
            aria-invalid={loi !== ""}
          />
          <button type="submit" className="toggle-button">
            Gửi
          </button>
        </div>

        {/* Conditional rendering: có lỗi thì hiện lỗi, đã gửi thì hiện lời cảm ơn */}
        {loi && <p className="loi-form" role="alert">{loi}</p>}
        {soLanGop > 0 && !loi && (
          <p className="thanh-cong-form">🎁 Cảm ơn bạn! Đã nhận {soLanGop} góp ý.</p>
        )}
      </form>

      <p>© 2026 | Letters Social Mini · 🎄 Merry Christmas!</p>
    </footer>
  );
}
export default Footer;
