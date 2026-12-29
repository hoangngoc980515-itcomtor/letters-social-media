// =============================================================
// DỊCH VỤ BẢN ĐỒ (Buổi 9 - Mapbox)
// Gom mọi thứ liên quan tới Mapbox token và API Mapbox vào 1 chỗ,
// giống postService.js của Buổi 8.
// =============================================================

// Vite chỉ đưa vào code những biến môi trường bắt đầu bằng VITE_
// Giá trị nằm trong file .env.local (KHÔNG đưa lên GitHub).
export const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN ?? "";

// Chỉ dùng PUBLIC token (bắt đầu bằng "pk."). Secret token ("sk.") tuyệt đối không dùng ở Front-end.
export const CO_TOKEN_MAPBOX = MAPBOX_TOKEN.startsWith("pk.");

// Trung tâm TP.HCM. Mapbox luôn dùng thứ tự [longitude, latitude] = [kinh độ, vĩ độ]
export const TRUNG_TAM_HCM = [106.7009, 10.7769];

// Khung chữ nhật bao TP.HCM [Tây, Nam, Đông, Bắc] để ô tìm kiếm chỉ tìm trong thành phố
// (không có khung này, gõ "Chợ Bến Thành" Mapbox lại ra "Phố Bến Láng, Hải Phòng")
export const VUNG_TPHCM = [106.35, 10.35, 107.05, 11.2];

// Đổi tọa độ thành tên địa điểm (reverse geocoding) bằng fetch, giống Buổi 8.
// Dùng khi người dùng BẤM vào bản đồ (lúc đó chỉ có tọa độ, chưa có tên).
export async function layTenDiaDiem(lng, lat) {
  const duongDan =
    `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json` +
    `?language=vi&limit=1&access_token=${MAPBOX_TOKEN}`;
  const response = await fetch(duongDan);
  if (!response.ok) throw new Error("Không lấy được tên địa điểm");
  const data = await response.json();
  return data.features?.[0]?.place_name ?? null;
}

// Hiện tọa độ gọn 4 chữ số thập phân, đúng thứ tự Mapbox: [kinh độ, vĩ độ]
export function hienToaDo(viTri) {
  return `[${viTri.lng.toFixed(4)}, ${viTri.lat.toFixed(4)}]`;
}
