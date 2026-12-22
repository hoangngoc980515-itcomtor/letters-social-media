import { useEffect } from "react";

// =============================================================
// COMPONENT: XemAnhLon - phủ tối cả màn hình, hiện ảnh to
// Đóng khi: bấm vào vùng tối, bấm nút ✕, hoặc nhấn phím Esc.
// =============================================================
function XemAnhLon({ duongDan, khiDong }) {
  // Lắng nghe phím Esc trên cả trang: đây là việc NGOÀI React -> dùng useEffect
  useEffect(() => {
    function xuLyPhim(suKien) {
      if (suKien.key === "Escape") khiDong();
    }
    document.addEventListener("keydown", xuLyPhim);
    return () => document.removeEventListener("keydown", xuLyPhim); // cleanup
  }, [khiDong]);

  return (
    <div className="lop-phu-anh" role="dialog" aria-label="Xem ảnh" onClick={khiDong}>
      <button type="button" className="nut-dong-anh" aria-label="Đóng" onClick={khiDong}>
        ✕
      </button>
      {/* stopPropagation: bấm vào ảnh thì KHÔNG đóng (không cho sự kiện lan ra lớp phủ) */}
      <img src={duongDan} alt="Ảnh trong bài viết" onClick={(suKien) => suKien.stopPropagation()} />
    </div>
  );
}

export default XemAnhLon;
