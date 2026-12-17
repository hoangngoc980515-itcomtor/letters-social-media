import { useEffect, useState } from "react";

// =============================================================
// CUSTOM HOOK: useDongHo
// Trả về thời điểm hiện tại và TỰ CẬP NHẬT mỗi phút,
// để chữ "5 phút trước" tự đổi thành "6 phút trước" mà không cần F5.
// =============================================================
export function useDongHo(khoangLap = 60 * 1000) {
  const [bayGio, setBayGio] = useState(() => Date.now());

  useEffect(() => {
    // Setup: cứ mỗi `khoangLap` mili giây thì cập nhật lại giờ
    const maHenGio = setInterval(() => setBayGio(Date.now()), khoangLap);

    // Cleanup: hủy hẹn giờ khi component unmount
    return () => clearInterval(maHenGio);
  }, [khoangLap]);

  return bayGio;
}
