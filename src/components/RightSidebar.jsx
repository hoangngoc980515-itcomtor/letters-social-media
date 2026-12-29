import merryChristmas from "../assets/merry-christmas.png";
import DanhSachTaiKhoan from "./DanhSachTaiKhoan";

// Danh sách câu hỏi ôn tập
const reviewQuestions = [
  {
    id: 1,
    question: "Rendering khác DOM Commit như thế nào?",
    answer:
      "Rendering là quá trình React gọi các Component để tính toán giao diện mới. DOM Commit là quá trình React áp dụng những thay đổi cần thiết vào DOM thực tế.",
    file: "App.jsx",
    example: "setPosts(...) → React gọi lại App() (Render) → cập nhật DOM (Commit)",
  },
  {
    id: 2,
    question: "Vì sao không sửa trực tiếp post.likes++ trong State?",
    answer:
      "Vì State trong React cần được cập nhật theo nguyên tắc bất biến. Cần tạo mảng mới và Object mới thông qua setPosts để React nhận biết sự thay đổi.",
    file: "App.jsx",
    example: "{ ...baiViet, likes: likes + 1, demCamXuc: {...}, camXucCua: {...} } (doiCamXuc trong camXuc.js)",
  },
  {
    id: 3,
    question: "Vì sao cần key={post.id} khi dùng map()?",
    answer:
      "Key giúp React nhận diện từng bài viết trong danh sách. Khi thêm, xóa hoặc thay đổi vị trí bài viết, React có thể xác định đúng Component tương ứng.",
    file: "NewsFeed.jsx",
    example: "key={post.id}",
  },
  {
    id: 4,
    question: "Điều gì xảy ra khi NewsFeed bị unmount?",
    answer:
      "Khi NewsFeed bị unmount, React gỡ NewsFeed và các PostCard khỏi cây giao diện, đồng thời thực hiện hàm cleanup trong useEffect. Tuy nhiên, danh sách bài viết và số lượt thích vẫn được giữ nguyên vì State được quản lý tại Component cha App.",
    file: "NewsFeed.jsx",
    example: 'return () => console.log("NewsFeed: effect cleanup");',
  },
  {
    id: 5,
    question: "useEffect có phải công cụ xử lý mọi sự kiện click không?",
    answer:
      "Không. Sự kiện click được xử lý bằng onClick và handleLike. useEffect được sử dụng để đồng bộ tiêu đề trình duyệt và quan sát vòng đời của NewsFeed.",
    file: "PostCard.jsx",
    example: "onClick={() => onLike(post.id)}",
  },
];

// Props mới (từ App truyền xuống):
//  - hashtagNoiBat: danh sách hashtag nhiều bài nhất, vd [{ hashtag: "#react", soBai: 3 }]
//  - tuKhoaTimKiem: để tô đậm hashtag đang được chọn
//  - khiBamHashtag: callback, bấm vào 1 hashtag thì báo lên App
//  - Buổi 9: danhSachNguoiDung, tenDangNhapHienTai, khiDangNhap cho panel 🔐 Tài khoản
//  - giaoDien: giao diện đang dùng, giao diện Tết thì đổi banner
// Sự kiện sắp tới: dữ liệu ở mảng, vẽ bằng map()
const CAC_SU_KIEN = [
  { id: "nam-moi", bieuTuong: "🎆", ten: "Đón năm mới 2027", ngay: "Thứ Sáu, 01/01/2027" },
  { id: "tet", bieuTuong: "🧧", ten: "Tết Nguyên Đán Đinh Mùi", ngay: "Thứ Bảy, 06/02/2027 (mùng 1 Tết)" },
];

function RightSidebar({
  giaoDien,
  hashtagNoiBat,
  tuKhoaTimKiem,
  khiBamHashtag,
  danhSachNguoiDung,
  tenDangNhapHienTai,
  khiDangNhap,
}) {
  return (
    <aside className="right-sidebar">
      {/* Banner: giao diện Tết thì hiện thiệp chúc Tết, còn lại hiện ảnh Merry Christmas (? :) */}
      {giaoDien.ma === "tet" ? (
        <div className="banner-tet" role="img" aria-label="Chúc mừng năm mới Đinh Mùi 2027">
          <span className="den-long trai" aria-hidden="true">🏮</span>
          <span className="den-long phai" aria-hidden="true">🏮</span>
          <p className="chu-xuan" aria-hidden="true">🌼 Xuân 🌸</p>
          <strong>Chúc Mừng Năm Mới</strong>
          <p className="nam-moi">Đinh Mùi 2027 🐐</p>
          <p className="cau-chuc">An Khang · Thịnh Vượng · Vạn Sự Như Ý</p>
        </div>
      ) : (
        <img className="christmas-banner" src={merryChristmas} alt="Merry Christmas" />
      )}

      {/* Buổi 9: đăng nhập vào tài khoản của từng thành viên */}
      <DanhSachTaiKhoan
        danhSachNguoiDung={danhSachNguoiDung}
        tenDangNhapHienTai={tenDangNhapHienTai}
        khiDangNhap={khiDangNhap}
      />

      {/* Sự kiện sắp tới */}
      <section className="panel event-card" id="christmas-events">
        <h2>📅 Sự kiện sắp tới</h2>

        {CAC_SU_KIEN.map((suKien) => (
          <div key={suKien.id} className="event-content">
            <span className="event-icon">{suKien.bieuTuong}</span>
            <div>
              <strong>{suKien.ten}</strong>
              <p>{suKien.ngay}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Hashtag nổi bật */}
      <section className="panel hashtag-card">
        <h2>🔥 Hashtag nổi bật</h2>

        {hashtagNoiBat.length === 0 ? (
          <p className="chua-co-hashtag">Chưa có hashtag nào. Hãy gõ #chủđề khi đăng bài!</p>
        ) : (
          <ol className="danh-sach-hashtag">
            {hashtagNoiBat.map((muc, viTri) => (
              <li key={muc.hashtag}>
                <button
                  type="button"
                  className={
                    tuKhoaTimKiem.trim().toLowerCase() === muc.hashtag
                      ? "muc-hashtag dang-chon"
                      : "muc-hashtag"
                  }
                  onClick={() => khiBamHashtag(muc.hashtag)}
                >
                  <span className="thu-hang">{viTri + 1}</span>
                  <span className="ten-hashtag">{muc.hashtag}</span>
                  <span className="so-bai">{muc.soBai} bài</span>
                </button>
              </li>
            ))}
          </ol>
        )}
      </section>

      {/* Câu hỏi và bài tập */}
      <section className="panel review-card">
        <h2>📚 Câu hỏi và bài tập</h2>

        <p className="review-subtitle">BUỔI 5 • REACT FUNDAMENTALS</p>

        <div className="question-list">
          {reviewQuestions.map((question) => (
            <details className="question-item" key={question.id}>
              <summary>
                <span className="question-number">
                  {String(question.id).padStart(2, "0")}
                </span>

                <span className="question-title">{question.question}</span>
              </summary>

              <div className="question-content">
                <h4>✓ Câu trả lời</h4>

                <p>{question.answer}</p>

                <h5>Minh chứng: {question.file}</h5>

                <pre className="code-example">
                  <code>{question.example}</code>
                </pre>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Bài tập bổ sung */}
      <section className="panel exercise-card">
        <h2>📝 Bài tập bổ sung</h2>

        <p className="exercise-description">
          Bổ sung 2 bài viết mẫu và quan sát tiêu đề tab trình duyệt.
        </p>

        <div className="exercise-result">
          <div className="result-item">
            <strong>5</strong>
            <span>Ban đầu</span>
          </div>

          <span className="result-arrow">→</span>

          <div className="result-item result-new">
            <strong>7</strong>
            <span>Sau bổ sung</span>
          </div>
        </div>

        <div className="exercise-checklist">
          <p>✓ Bổ sung dữ liệu trong posts.js</p>

          <p>✓ Sử dụng map() tạo thêm PostCard</p>

          <p>✓ Quan sát tiêu đề tab trình duyệt</p>

          <p>✓ Kiểm tra chức năng tăng lượt thích</p>
        </div>

        <div className="exercise-note">
          💡 Kỹ thuật: Props, State, map() và useEffect.
        </div>
      </section>
    </aside>
  );
}

export default RightSidebar;
