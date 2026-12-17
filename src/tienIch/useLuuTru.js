import { useEffect, useState } from "react";

// =============================================================
// CUSTOM HOOK: useLuuTru
// Dùng giống hệt useState, nhưng giá trị được LƯU VÀO localStorage
// của trình duyệt, nên bấm F5 tải lại trang vẫn không bị mất.
//
// Cách dùng: const [posts, setPosts] = useLuuTru("khoa-luu", giaTriBanDau);
// =============================================================
export function useLuuTru(khoa, giaTriBanDau) {
  // Hàm truyền vào useState chỉ chạy 1 LẦN ĐẦU TIÊN (lazy initializer):
  // đọc dữ liệu đã lưu, nếu chưa có thì dùng giá trị ban đầu.
  const [giaTri, setGiaTri] = useState(() => {
    try {
      const chuoiDaLuu = localStorage.getItem(khoa);
      return chuoiDaLuu !== null ? JSON.parse(chuoiDaLuu) : giaTriBanDau;
    } catch {
      return giaTriBanDau; // dữ liệu hỏng hoặc trình duyệt chặn -> dùng mặc định
    }
  });

  // Mỗi khi giaTri thay đổi -> ghi lại vào localStorage.
  // Đây là việc ĐỒNG BỘ với hệ thống bên ngoài React, nên dùng useEffect là đúng chỗ.
  useEffect(() => {
    try {
      localStorage.setItem(khoa, JSON.stringify(giaTri));
    } catch {
      // Bộ nhớ đầy hoặc bị chặn: bỏ qua, ứng dụng vẫn chạy bình thường
    }
  }, [khoa, giaTri]);

  return [giaTri, setGiaTri];
}
