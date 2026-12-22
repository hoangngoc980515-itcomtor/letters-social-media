import PostCard from "./PostCard";

// =============================================================
// COMPONENT: DanhSachBaiViet - phần danh sách bài viết của bảng tin
// Buổi 7 - Bài 1: dùng câu lệnh IF TRƯỚC RETURN.
// Bảng tin trống thì return SỚM một câu thông báo, KHÔNG chạy xuống map() bên dưới.
// (Tách riêng khỏi NewsFeed để thanh lọc / sắp xếp vẫn còn khi danh sách trống.)
// =============================================================
function DanhSachBaiViet({ posts, tongSoBaiViet, tuKhoa, khiXoaTuKhoa, ...hanhDongBaiViet }) {
  // Trường hợp 1: cả trang chưa có bài viết nào (ví dụ đã xóa hết)
  if (tongSoBaiViet === 0) {
    return <p className="empty-feed">📭 Chưa có bài viết nào. Hãy đăng bài đầu tiên!</p>;
  }

  // Trường hợp 2: có bài, nhưng tìm kiếm / bộ lọc không còn bài nào khớp
  if (posts.length === 0) {
    const dangTimKiem = tuKhoa.trim() !== "";
    return (
      <div className="empty-feed">
        <p>
          {dangTimKiem
            ? "😢 Không tìm thấy bài viết nào phù hợp."
            : "📭 Không có bài viết nào phù hợp với bộ lọc."}
        </p>
        {dangTimKiem && (
          <button type="button" className="toggle-button" onClick={khiXoaTuKhoa}>
            ✕ Xóa tìm kiếm
          </button>
        )}
      </div>
    );
  }

  // Trường hợp bình thường: có bài -> vẽ từng PostCard bằng map()
  return (
    <>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} tuKhoa={tuKhoa} {...hanhDongBaiViet} />
      ))}
    </>
  );
}

export default DanhSachBaiViet;
