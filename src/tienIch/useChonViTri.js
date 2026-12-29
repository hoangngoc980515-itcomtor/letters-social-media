import { useState } from "react";
import { layTenDiaDiem } from "../services/banDoService";

// =============================================================
// CUSTOM HOOK: useChonViTri (Buổi 9)
// Giữ 1 vị trí đang chọn { ten, lng, lat } và tự tìm TÊN địa điểm.
//  - Chọn bằng ô tìm kiếm (Geocoder): đã có tên -> dùng luôn
//  - Bấm vào bản đồ: chỉ có tọa độ -> gọi layTenDiaDiem (fetch) để lấy tên
// Dùng chung ở 3 nơi: bản đồ Footer, khung đăng bài, đổi vị trí nhà.
//
// Cách dùng: const [viTri, chonViTri, xoaViTri] = useChonViTri();
// =============================================================
export function useChonViTri(giaTriBanDau = null) {
  const [viTri, setViTri] = useState(giaTriBanDau);

  async function chonViTri(viTriMoi) {
    setViTri(viTriMoi); // hiện tọa độ ngay, chưa cần chờ tên
    if (viTriMoi.ten) return;

    let ten = null;
    try {
      ten = await layTenDiaDiem(viTriMoi.lng, viTriMoi.lat);
    } catch {
      // mất mạng hoặc hết lượt dùng: vẫn giữ tọa độ, chỉ thiếu tên
    }
    // Chỉ gắn tên nếu người dùng CHƯA bấm sang chỗ khác trong lúc chờ
    setViTri((cu) =>
      cu && cu.lng === viTriMoi.lng && cu.lat === viTriMoi.lat
        ? { ...cu, ten: ten ?? "Vị trí đã chọn trên bản đồ" }
        : cu
    );
  }

  function xoaViTri() {
    setViTri(null);
  }

  return [viTri, chonViTri, xoaViTri];
}
