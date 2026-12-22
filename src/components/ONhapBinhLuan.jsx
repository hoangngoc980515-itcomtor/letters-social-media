import { useState } from "react";

// =============================================================
// COMPONENT: ONhapBinhLuan - ô nhập + nút Gửi
// Dùng lại cho 2 chỗ: viết bình luận mới, và trả lời 1 bình luận.
// - chuBanDau: chữ có sẵn khi mở ô (vd "@minhanh " khi trả lời)
// - khiGui(noiDung): callback báo lên component cha
// =============================================================
function ONhapBinhLuan({ khiGui, chuBanDau = "", goiY = "Viết bình luận...", tuDongTroVao = false }) {
  // Lazy initializer: chỉ lấy chuBanDau ở lần render ĐẦU TIÊN
  const [noiDung, setNoiDung] = useState(() => chuBanDau);
  const coTheGui = noiDung.trim() !== "";

  function xuLyGui(suKien) {
    suKien.preventDefault(); // chặn form tải lại trang
    if (!coTheGui) return;
    khiGui(noiDung.trim());
    setNoiDung(""); // gửi xong thì xóa trắng
  }

  return (
    <form className="o-nhap-binh-luan" onSubmit={xuLyGui}>
      <input
        type="text"
        value={noiDung}
        onChange={(suKien) => setNoiDung(suKien.target.value)}
        placeholder={goiY}
        aria-label={goiY}
        maxLength={300}
        autoFocus={tuDongTroVao}
      />
      <button type="submit" disabled={!coTheGui}>
        Gửi
      </button>
    </form>
  );
}

export default ONhapBinhLuan;
