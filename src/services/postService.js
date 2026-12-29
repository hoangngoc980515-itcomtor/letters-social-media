// =============================================================
// LỚP DỊCH VỤ API (Buổi 8 - Chương 6, mục 2.1)
// Mọi việc "nói chuyện với server" đều gom vào file này.
// Component KHÔNG gọi fetch trực tiếp, chỉ gọi getPosts / sendPost.
// -> Sau này đổi sang API thật chỉ cần sửa file này, component giữ nguyên.
//
// JSONPlaceholder là API GIẢ LẬP:
//  - GET  /posts : trả về bài viết mẫu (dữ liệu có sẵn của họ)
//  - POST /posts : trả về phản hồi như thật (có id: 101) nhưng KHÔNG lưu lại
// =============================================================
import { truocDay } from "../tienIch/thoiGian";

const API_URL = "https://jsonplaceholder.typicode.com/posts";
const SO_BAI_LAY_VE = 5;
const SO_ANH_DAI_DIEN = 5; // public/images có avatar-1.png ... avatar-5.png

// Mọi bài lấy từ API đều có id bắt đầu bằng "api-" để phân biệt với bài cục bộ
export const TIEN_TO_ID_API = "api-";

export function laBaiTuApi(baiViet) {
  return String(baiViet.id).startsWith(TIEN_TO_ID_API);
}

// ÁNH XẠ: API trả về { id, userId, title, body },
// còn PostCard cần { id, author, username, avatar, content, chuDe, likes, binhLuan... }
// -> đổi tên trường cho khớp, nên PostCard KHÔNG phải sửa gì.
function anhXaBaiViet(item) {
  return {
    id: `${TIEN_TO_ID_API}${item.id}`, // "api-1": không trùng id số của bài cục bộ
    author: `Thành viên ${item.userId}`,
    username: `thanhvien${item.userId}`,
    avatar: `avatar-${((item.userId - 1) % SO_ANH_DAI_DIEN) + 1}.png`,
    // Lùi về 3 ngày trước để bài API nằm SAU bài mẫu khi xếp "Mới nhất"
    thoiGianDang: truocDay({ ngay: 3, gio: item.id }),
    content: item.body,
    chuDe: "Công nghệ",
    likes: 0,
    demCamXuc: {}, // Buổi 9: cảm xúc theo từng tài khoản
    camXucCua: {},
    nguoiLuu: [],
    binhLuan: [],
  };
}

// fetch chỉ ném lỗi khi KHÔNG kết nối được (mất mạng, sai tên miền...),
// lỗi đó có câu tiếng Anh "Failed to fetch" -> đổi sang câu tiếng Việt dễ hiểu.
// Lỗi AbortError (do mình chủ động hủy) thì ném lại nguyên vẹn để App nhận ra.
async function goiApi(duongDan, tuyChon) {
  try {
    return await fetch(duongDan, tuyChon);
  } catch (loi) {
    if (loi.name === "AbortError") throw loi;
    throw new Error("Không kết nối được tới API (kiểm tra mạng)", { cause: loi });
  }
}

// GET: tải bài viết. `signal` để hủy request khi component bị gỡ (AbortController)
export async function getPosts(signal) {
  const response = await goiApi(`${API_URL}?_limit=${SO_BAI_LAY_VE}`, { signal });
  // fetch KHÔNG tự báo lỗi khi server trả 404/500 -> phải tự kiểm tra response.ok
  if (!response.ok) throw new Error("Không tải được bài viết");
  const data = await response.json(); // chuỗi JSON -> mảng object
  return data.map(anhXaBaiViet);
}

// POST: gửi bài viết mới lên server dưới dạng JSON
export async function sendPost(post) {
  const response = await goiApi(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" }, // báo server: phần thân là JSON
    body: JSON.stringify({
      // object -> chuỗi JSON. Chỉ gửi các trường demo mà API chấp nhận
      title: post.chuDe,
      body: post.content,
      userId: 1,
    }),
  });
  if (!response.ok) throw new Error("Gửi bài viết thất bại");
  return response.json(); // JSONPlaceholder trả lại chính dữ liệu đã gửi + id: 101
}

// Bài tập nâng cao A: ghép bài API vào danh sách hiện có, BỎ QUA bài đã có id
// (tải lại nhiều lần, hoặc F5 khi localStorage đã lưu bài API, cũng không bị trùng)
export function ghepBaiApi(danhSachHienTai, baiApi) {
  const cacIdDaCo = new Set(danhSachHienTai.map((baiViet) => baiViet.id));
  const baiMoi = baiApi.filter((baiViet) => !cacIdDaCo.has(baiViet.id));
  return [...danhSachHienTai, ...baiMoi]; // bài mẫu giữ nguyên, bài API nối vào SAU
}
