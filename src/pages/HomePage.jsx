import { Link } from "react-router-dom";
import NewsFeed from "../components/NewsFeed";

// =============================================================
// Buổi 10 - TRANG CHỦ "/" : bảng tin lớp
// Page chỉ HIỂN THỊ. Dữ liệu (posts) và các hàm xử lý vẫn nằm ở App,
// nên chuyển sang trang khác rồi quay lại KHÔNG mất bài viết, lượt thích, bộ lọc.
//   - thamSoBangTin: các props của NewsFeed (danh sách bài, bộ lọc, sắp xếp, nút Thích...)
//     được App gom vào 1 object, ở đây truyền tiếp bằng {...thamSoBangTin}
// =============================================================
export default function HomePage({
  showFeed,
  khiBatTatBangTin,
  dangTaiApi,
  loiTaiApi,
  dangTaiLai,
  soBaiApi,
  soBaiCucBo,
  khiTaiLaiTuApi,
  thamSoBangTin,
}) {
  return (
    <>
      <div className="feed-heading">
        <h2>📣 Bảng tin lớp</h2>
        <button className="toggle-button" aria-expanded={showFeed} onClick={khiBatTatBangTin}>
          {showFeed ? "◉ Ẩn bảng tin" : "◉ Hiện bảng tin"}
        </button>
      </div>
      <p className="feed-description">Chia sẻ, học tập và cùng xây dựng dự án Letters Social Mini! 🎄</p>

      {/* Buổi 10: biểu mẫu đăng bài đã có TRANG RIÊNG "/create" -> ở đây chỉ còn Link dẫn tới đó */}
      <Link to="/create" className="nut-mo-khung-dang-bai">
        ✏️ Tạo bài viết
      </Link>

      {/* Buổi 8: trạng thái tải bài viết từ API */}
      <div className="thanh-api">
        {dangTaiApi ? (
          <p className="trang-thai-api" role="status">⏳ Đang tải bài viết từ API...</p>
        ) : (
          // Nâng cao C (Buổi 8): số bài API / cục bộ; chưa có bài API thì ghi khác (? :)
          <p className="dem-nguon-bai">
            🌐 {soBaiApi > 0 ? `${soBaiApi} bài từ API` : "Chưa có bài từ API"} · 💾 {soBaiCucBo} bài cục bộ
          </p>
        )}
        <button
          type="button"
          className="nut-phu nut-tai-lai-api"
          onClick={khiTaiLaiTuApi}
          disabled={dangTaiApi || dangTaiLai}
        >
          {dangTaiLai ? "⏳ Đang tải lại..." : "🔄 Tải lại từ API"}
        </button>
      </div>
      {loiTaiApi && (
        <p className="trang-thai-api loi" role="alert">⚠️ {loiTaiApi}. Đang dùng dữ liệu mẫu.</p>
      )}

      {showFeed && <NewsFeed {...thamSoBangTin} />}
    </>
  );
}
