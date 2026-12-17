import { useEffect, useState } from "react";
import DauTrang from "./components/DauTrang";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import LeftSidebar from "./components/LeftSidebar";
import RightSidebar from "./components/RightSidebar";
import { initialPosts } from "./data/posts";
import { locBaiViet, layDanhSachNguoiDung } from "./tienIch/xuLyChuoi";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  // State lưu từ khóa tìm kiếm - đặt ở App (component cha) để cả
  // DauTrang (nơi nhập) và NewsFeed (nơi hiển thị) cùng dùng được -> Lifting State Up
  const [tuKhoaTimKiem, setTuKhoaTimKiem] = useState("");
  console.log("Render App");

  // Dữ liệu dẫn xuất (derived data): tính từ state có sẵn mỗi lần render,
  // KHÔNG tạo thêm state và KHÔNG cần useEffect
  const baiVietDaLoc = locBaiViet(posts, tuKhoaTimKiem);
  const danhSachNguoiDung = layDanhSachNguoiDung(posts);

  function xuLyDoiTuKhoa(tuKhoaMoi) {
    setTuKhoaTimKiem(tuKhoaMoi);
    // Đang ẩn bảng tin mà người dùng gõ tìm kiếm -> tự hiện lại bảng tin
    if (tuKhoaMoi.trim() !== "") {
      setShowFeed(true);
    }
  }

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
      <DauTrang
        tuKhoaTimKiem={tuKhoaTimKiem}
        khiDoiTuKhoa={xuLyDoiTuKhoa}
        danhSachNguoiDung={danhSachNguoiDung}
        danhSachBaiViet={posts}
      />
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
          {showFeed && (
            <NewsFeed
              posts={baiVietDaLoc}
              onLike={handleLike}
              tuKhoa={tuKhoaTimKiem}
              tongSoBaiViet={posts.length}
              khiXoaTuKhoa={() => setTuKhoaTimKiem("")}
            />
          )}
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
