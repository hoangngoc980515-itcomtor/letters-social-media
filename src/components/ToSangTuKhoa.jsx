import { boDauTiengViet } from "../tienIch/xuLyChuoi";

// =============================================================
// COMPONENT: ToSangTuKhoa
// Hiển thị đoạn văn bản, tô vàng (thẻ <mark>) phần khớp với từ khóa.
// Tìm không phân biệt dấu: từ khóa "ngoc" vẫn tô sáng chữ "Ngọc".
// =============================================================
function ToSangTuKhoa({ vanBan, tuKhoa }) {
  const tuKhoaChuan = boDauTiengViet(tuKhoa).trim().replace(/^@/, "");

  if (tuKhoaChuan === "") {
    return vanBan;
  }

  // vanBanGoc và vanBanKhongDau có độ dài bằng nhau (mỗi chữ có dấu -> 1 chữ không dấu)
  // nên vị trí tìm được trong bản không dấu dùng để cắt luôn bản gốc.
  const vanBanGoc = vanBan.normalize("NFC");
  const vanBanKhongDau = boDauTiengViet(vanBanGoc);

  const cacDoan = [];
  let viTriBatDau = 0;
  let viTriTimThay = vanBanKhongDau.indexOf(tuKhoaChuan);

  while (viTriTimThay !== -1) {
    // Phần chữ thường nằm trước từ khóa
    cacDoan.push(vanBanGoc.slice(viTriBatDau, viTriTimThay));

    // Phần khớp từ khóa -> bọc trong <mark>
    const viTriKetThuc = viTriTimThay + tuKhoaChuan.length;
    cacDoan.push(
      <mark key={viTriTimThay}>{vanBanGoc.slice(viTriTimThay, viTriKetThuc)}</mark>
    );

    viTriBatDau = viTriKetThuc;
    viTriTimThay = vanBanKhongDau.indexOf(tuKhoaChuan, viTriBatDau);
  }

  // Phần chữ còn lại phía sau
  cacDoan.push(vanBanGoc.slice(viTriBatDau));

  return <>{cacDoan}</>;
}

export default ToSangTuKhoa;
