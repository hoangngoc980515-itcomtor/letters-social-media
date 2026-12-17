import { useEffect } from "react";

// =============================================================
// CUSTOM HOOK: useBamRaNgoai
// Gọi hàm `khiBamRaNgoai` mỗi khi người dùng bấm chuột ra NGOÀI
// phần tử mà `thamChieu` (ref) đang trỏ tới.
// Dùng để tự đóng ô gợi ý tìm kiếm / menu thả xuống.
// (Tên hook bắt buộc bắt đầu bằng "use" theo quy tắc của React)
// =============================================================
export function useBamRaNgoai(thamChieu, khiBamRaNgoai) {
  useEffect(() => {
    function xuLyBamChuot(suKien) {
      const phanTu = thamChieu.current;
      // Nếu chỗ được bấm KHÔNG nằm bên trong phần tử -> đóng lại
      if (phanTu && !phanTu.contains(suKien.target)) {
        khiBamRaNgoai();
      }
    }

    // Setup: đăng ký lắng nghe sự kiện trên toàn trang
    document.addEventListener("mousedown", xuLyBamChuot);

    // Cleanup: gỡ bỏ khi component unmount (tránh rò rỉ bộ nhớ)
    return () => document.removeEventListener("mousedown", xuLyBamChuot);
  }, [thamChieu, khiBamRaNgoai]);
}
