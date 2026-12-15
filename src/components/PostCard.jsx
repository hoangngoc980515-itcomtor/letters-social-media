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
          <strong>{post.author}</strong>
          <span>◷ {post.time}</span>
        </div>
        <p className="post-content">{post.content}</p>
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
