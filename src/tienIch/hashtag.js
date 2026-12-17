// =============================================================
// CÁC HÀM XỬ LÝ HASHTAG (hàm tự viết, hàm thuần)
// Hashtag = dấu # + liền sau là chữ cái / số / dấu gạch dưới.
// Ví dụ: "#react", "#giángsinh", "#buoi_6"
// =============================================================

// Mẫu (regex) nhận ra MỘT hashtag:
//   #        : bắt đầu bằng dấu #
//   \p{L}    : chữ cái bất kỳ (Letter), kể cả chữ có dấu tiếng Việt
//   \p{M}    : dấu thanh đi kèm chữ (Mark), phòng khi bộ gõ tách dấu riêng
//   \p{N}    : chữ số (Number)
//   _        : dấu gạch dưới
//   +        : lặp lại 1 hoặc nhiều lần
//   cờ u     : bật chế độ Unicode để hiểu \p{...}
//   cờ g     : tìm TẤT CẢ hashtag trong chuỗi, không dừng ở cái đầu tiên
export const MAU_HASHTAG = /#[\p{L}\p{M}\p{N}_]+/gu;

// Cùng mẫu nhưng bọc trong ( ) để dùng với split():
// split() sẽ GIỮ LẠI các hashtag trong mảng kết quả.
// "Học #react vui" .split(...) -> ["Học ", "#react", " vui"]
//                                   ↑ chữ thường  ↑ hashtag  ↑ chữ thường
export const TACH_HASHTAG = /(#[\p{L}\p{M}\p{N}_]+)/u;

// Lấy danh sách hashtag trong 1 nội dung, đổi về chữ thường.
// "Học #React và #props" -> ["#react", "#props"]
export function layHashtag(noiDung) {
  const ketQua = noiDung.match(MAU_HASHTAG) ?? []; // không có hashtag nào thì match trả về null
  return ketQua.map((hashtag) => hashtag.toLowerCase());
}

// Đếm mỗi hashtag xuất hiện trong BAO NHIÊU BÀI VIẾT, lấy ra những cái nhiều nhất.
// Trả về: [{ hashtag: "#react", soBai: 3 }, { hashtag: "#props", soBai: 2 }, ...]
export function demHashtag(danhSachBaiViet, soLuongToiDa = 5) {
  const bangDem = {}; // ví dụ: { "#react": 3, "#props": 2 }

  for (const baiViet of danhSachBaiViet) {
    // new Set(...) bỏ trùng: 1 bài ghi #react 2 lần thì chỉ tính 1 bài
    const hashtagCuaBai = new Set(layHashtag(baiViet.content));

    for (const hashtag of hashtagCuaBai) {
      bangDem[hashtag] = (bangDem[hashtag] ?? 0) + 1; // chưa có thì coi như 0, rồi cộng 1
    }
  }

  return Object.entries(bangDem) // { "#react": 3 } -> [["#react", 3]]
    .map(([hashtag, soBai]) => ({ hashtag, soBai }))
    .sort((a, b) => b.soBai - a.soBai || a.hashtag.localeCompare(b.hashtag, "vi")) // nhiều bài lên trước, bằng nhau thì theo ABC
    .slice(0, soLuongToiDa);
}
