import ToSangTuKhoa from "./ToSangTuKhoa";
import { TACH_HASHTAG } from "../tienIch/hashtag";

// =============================================================
// COMPONENT: NoiDungBaiViet - hiển thị nội dung 1 bài viết
// Tách nội dung thành các đoạn: đoạn chữ thường và đoạn hashtag.
// - Đoạn hashtag -> thành NÚT bấm được (màu xanh)
// - Bấm vào hashtag -> gọi callback `khiBamHashtag("#react")` báo lên cha
// Vẫn giữ chức năng tô vàng từ khóa tìm kiếm (ToSangTuKhoa).
// =============================================================
function NoiDungBaiViet({ noiDung, tuKhoa, khiBamHashtag }) {
  // "Học #react vui" -> ["Học ", "#react", " vui"]
  // Vị trí CHẴN (0, 2, 4...) là chữ thường, vị trí LẺ (1, 3, 5...) là hashtag
  const cacDoan = noiDung.split(TACH_HASHTAG);

  return (
    <p className="post-content">
      {cacDoan.map((doan, viTri) =>
        viTri % 2 === 1 ? (
          <button
            key={viTri}
            type="button"
            className="hashtag"
            onClick={() => khiBamHashtag(doan.toLowerCase())}
            title={`Xem các bài có ${doan}`}
          >
            <ToSangTuKhoa vanBan={doan} tuKhoa={tuKhoa} />
          </button>
        ) : (
          <ToSangTuKhoa key={viTri} vanBan={doan} tuKhoa={tuKhoa} />
        )
      )}
    </p>
  );
}

export default NoiDungBaiViet;
