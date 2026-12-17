import ToSangTuKhoa from "./ToSangTuKhoa";

function PostCard({ post, onLike, tuKhoa }) {
  console.log("Render PostCard:", post.id);

  // Tìm bằng "@username" thì chỉ tô sáng username, không tô tên và nội dung
  const timTheoTenDangNhap = tuKhoa.trim().startsWith("@");
  const tuKhoaChoTenVaNoiDung = timTheoTenDangNhap ? "" : tuKhoa;

  return (
    <article className="post-card">
      {/* Ảnh đại diện */}
      <img
        className="post-avatar"
        src={`${import.meta.env.BASE_URL}images/${post.avatar}`}
        alt={`Ảnh đại diện của ${post.author}`}
      />

      <div className="post-body">
        {/* Thông tin người đăng */}
        <div className="post-meta">
          <div className="post-author">
            <strong>
              <ToSangTuKhoa vanBan={post.author} tuKhoa={tuKhoaChoTenVaNoiDung} />
            </strong>

            <span className="post-username">
              @<ToSangTuKhoa vanBan={post.username} tuKhoa={tuKhoa} />
            </span>
          </div>

          <div className="post-details">
            <span>{post.time}</span>

            <span>•</span>

            <span>Hôm nay</span>

            <span>•</span>

            <span className="post-visibility">
              <svg
                className="globe-icon"
                xmlns="http://www.w3.org/2000/svg"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />

                <path d="M2 12h20" />

                <ellipse cx="12" cy="12" rx="4" ry="10" />
              </svg>
              Công khai
            </span>
          </div>
        </div>

        {/* Nội dung bài viết */}
        <p className="post-content">
          <ToSangTuKhoa vanBan={post.content} tuKhoa={tuKhoaChoTenVaNoiDung} />
        </p>

        {/* Thao tác bài viết */}
        <div className="post-actions">
          <span className="like-count">❤️ {post.likes} lượt thích</span>

          <button className="like-button" onClick={() => onLike(post.id)}>
            👍 Thích
          </button>
        </div>
      </div>

      {/* Trang trí bông tuyết */}
      <span className="card-snowflake" aria-hidden="true">
        ❄
      </span>
    </article>
  );
}

export default PostCard;
