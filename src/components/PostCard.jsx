function PostCard({ post, onLike }) {
  console.log("Render PostCard:", post.id);

  return (
    <article className="post-card">
      <img
        className="post-avatar"
        src={`${import.meta.env.BASE_URL}images/avatar-${post.id}.png`}
        alt={`Ảnh đại diện của ${post.author}`}
      />

      <div className="post-body">
        <div className="post-meta">
          {/* Tên người đăng và tên tài khoản */}
          <div className="post-author">
            <strong>{post.author}</strong>

            <span className="post-username">@{post.username}</span>
          </div>

          {/* Thời gian và quyền riêng tư */}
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
        <p className="post-content">{post.content}</p>

        {/* Số lượt thích và nút Thích */}
        <div className="post-actions">
          <span className="like-count">❤️ {post.likes} lượt thích</span>

          <button className="like-button" onClick={() => onLike(post.id)}>
            👍 Thích
          </button>
        </div>
      </div>

      <span className="card-snowflake" aria-hidden="true">
        ❄
      </span>
    </article>
  );
}

export default PostCard;
