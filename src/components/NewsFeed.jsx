import { useEffect } from "react";
import PostCard from "./PostCard";
import { CAC_BO_LOC, CAC_KIEU_SAP_XEP } from "../tienIch/xuLyBaiViet";

// =============================================================
// COMPONENT: NewsFeed - danh sách bài viết trên bảng tin
// `...hanhDongBaiViet` (rest props) gom tất cả các props còn lại
// (onLike, onBinhLuan, onSua, onXoa, onMoTrangCaNhan, bayGio)
// rồi chuyển tiếp nguyên vẹn xuống từng PostCard.
// =============================================================
function NewsFeed({
  posts,
  tuKhoa,
  tongSoBaiViet,
  khiXoaTuKhoa,
  kieuSapXep,
  khiDoiKieuSapXep,
  boLoc,
  khiDoiBoLoc,
  ...hanhDongBaiViet
}) {
  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  const dangTimKiem = tuKhoa.trim() !== "";

  return (
    <section className="feed">
      {/* Thanh lọc và sắp xếp */}
      <div className="thanh-bo-loc">
        <div className="nhom-nut-loc" role="group" aria-label="Lọc bài viết">
          {CAC_BO_LOC.map((luaChon) => (
            <button
              key={luaChon.giaTri}
              type="button"
              className={boLoc === luaChon.giaTri ? "nut-loc dang-chon" : "nut-loc"}
              aria-pressed={boLoc === luaChon.giaTri}
              onClick={() => khiDoiBoLoc(luaChon.giaTri)}
            >
              {luaChon.nhan}
            </button>
          ))}
        </div>

        <select
          className="o-sap-xep"
          value={kieuSapXep}
          onChange={(suKien) => khiDoiKieuSapXep(suKien.target.value)}
          aria-label="Sắp xếp bài viết"
        >
          {CAC_KIEU_SAP_XEP.map((luaChon) => (
            <option key={luaChon.giaTri} value={luaChon.giaTri}>
              {luaChon.nhan}
            </option>
          ))}
        </select>
      </div>

      {/* Đang tìm kiếm thì hiện "Tìm thấy x / y", không thì hiện tổng số */}
      <h3 className="feed-count">
        {dangTimKiem
          ? `🔍 Tìm thấy ${posts.length} / ${tongSoBaiViet} bài viết cho "${tuKhoa.trim()}"`
          : `${posts.length} bài viết`}
      </h3>

      {/* Không có bài viết nào -> hiện thông báo */}
      {posts.length === 0 && (
        <div className="khong-tim-thay">
          <p>
            {dangTimKiem
              ? "😢 Không tìm thấy bài viết nào phù hợp."
              : "📭 Chưa có bài viết nào trong mục này."}
          </p>
          {dangTimKiem && (
            <button className="toggle-button" onClick={khiXoaTuKhoa}>
              ✕ Xóa tìm kiếm
            </button>
          )}
        </div>
      )}

      {posts.map(post => (
        <PostCard key={post.id} post={post} tuKhoa={tuKhoa} {...hanhDongBaiViet} />
      ))}
    </section>
  );
}
export default NewsFeed;
