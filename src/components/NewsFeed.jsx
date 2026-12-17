import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({ posts, onLike, tuKhoa, tongSoBaiViet, khiXoaTuKhoa }) {
  console.log("Render NewsFeed");
  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  return (
    <section className="feed">
      {/* Đang tìm kiếm thì hiện "Tìm thấy x / y", không thì hiện tổng số */}
      <h3 className="feed-count">
        {tuKhoa.trim() !== ""
          ? `🔍 Tìm thấy ${posts.length} / ${tongSoBaiViet} bài viết cho "${tuKhoa.trim()}"`
          : `${posts.length} bài viết`}
      </h3>

      {/* Không có kết quả -> hiện thông báo + nút xóa tìm kiếm */}
      {posts.length === 0 && (
        <div className="khong-tim-thay">
          <p>😢 Không tìm thấy bài viết nào phù hợp.</p>
          <button className="toggle-button" onClick={khiXoaTuKhoa}>
            ✕ Xóa tìm kiếm
          </button>
        </div>
      )}

      {posts.map(post => (
        <PostCard key={post.id} post={post} onLike={onLike} tuKhoa={tuKhoa} />
      ))}
    </section>
  );
}
export default NewsFeed;
