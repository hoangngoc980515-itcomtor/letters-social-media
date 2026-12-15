import { useEffect, useState } from "react";
import Header from "./components/Header";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import LeftSidebar from "./components/LeftSidebar";
import RightSidebar from "./components/RightSidebar";
import { initialPosts } from "./data/posts";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  console.log("Render App");

  function handleLike(id) {
    setPosts(prev => prev.map(post =>
      post.id === id ? { ...post, likes: post.likes + 1 } : post
    ));
  }

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  return (
    <>
      <Header />
      <div className="page">
        <LeftSidebar />
        <main className="feed-panel" id="feed-area">
          <div className="feed-heading">
            <h2>📣 Bảng tin lớp</h2>
            <button className="toggle-button" aria-expanded={showFeed} onClick={() => setShowFeed(prev => !prev)}>
              {showFeed ? "◉ Ẩn bảng tin" : "◉ Hiện bảng tin"}
            </button>
          </div>
          <p className="feed-description">Chia sẻ, học tập và cùng xây dựng dự án Letters Social Mini! 🎄</p>
          {showFeed && <NewsFeed posts={posts} onLike={handleLike} />}
        </main>
        <RightSidebar />
      </div>
      <Footer />
      <div className="snow-layer" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => (
          <span key={index} style={{ left: `${(index * 37) % 100}%`, animationDelay: `${-(index * 1.7)}s`, animationDuration: `${10 + index % 7}s`, fontSize: `${12 + (index % 4) * 4}px` }}>❄</span>
        ))}
      </div>
    </>
  );
}
export default App;
