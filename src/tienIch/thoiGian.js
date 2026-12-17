// =============================================================
// CÁC HÀM XỬ LÝ THỜI GIAN (hàm tự viết, không phải của React)
// Thời gian được lưu dạng "mốc thời gian" = số mili giây tính từ
// 01/01/1970 (giống Date.now()), nên trừ cho nhau là ra khoảng cách.
// =============================================================

const MOT_PHUT = 60 * 1000;
const MOT_GIO = 60 * MOT_PHUT;
const MOT_NGAY = 24 * MOT_GIO;

// Tạo mốc thời gian cách hiện tại một khoảng.
// Ví dụ: truocDay({ gio: 2 }) -> mốc thời gian của 2 giờ trước
export function truocDay({ ngay = 0, gio = 0, phut = 0 }) {
  return Date.now() - ngay * MOT_NGAY - gio * MOT_GIO - phut * MOT_PHUT;
}

// Đổi mốc thời gian thành chữ dễ đọc: "Vừa xong", "5 phút trước", "2 giờ trước"...
export function thoiGianTuongDoi(mocThoiGian, bayGio = Date.now()) {
  const khoangCach = bayGio - mocThoiGian;

  if (khoangCach < MOT_PHUT) return "Vừa xong";
  if (khoangCach < MOT_GIO) return `${Math.floor(khoangCach / MOT_PHUT)} phút trước`;
  if (khoangCach < MOT_NGAY) return `${Math.floor(khoangCach / MOT_GIO)} giờ trước`;
  if (khoangCach < 2 * MOT_NGAY) return "Hôm qua";
  if (khoangCach < 7 * MOT_NGAY) return `${Math.floor(khoangCach / MOT_NGAY)} ngày trước`;

  return new Date(mocThoiGian).toLocaleDateString("vi-VN");
}

// Ngày giờ đầy đủ, hiện khi rê chuột vào thời gian. Ví dụ: "08:30:00 17/12/2026"
export function thoiGianDayDu(mocThoiGian) {
  return new Date(mocThoiGian).toLocaleString("vi-VN");
}
