# 💌 Letters Social Mini

Mạng xã hội mini của lớp **Ứng dụng Web**, viết bằng **React + Vite + React Router**, phiên bản **5.0** (Giáng Sinh 2026 🎄 / Tết Đinh Mùi 2027 🧧).

🔗 **Xem trực tiếp:** https://hoangngoc980515-itcomtor.github.io/letters-social-media/

## Chức năng

- 🧭 **Nhiều trang (SPA) với React Router** (Buổi 10): `/` Trang chủ, `/create` Đăng bài, `/map` Bản đồ, `/thanh-vien` Thành viên, `/profile` Hồ sơ nhà phát triển, `/about` Giới thiệu, `/help` Trợ giúp, URL sai hiện trang 404. Chuyển trang không tải lại, không mất dữ liệu; nút Back / Forward chạy đúng
- 🗺️ **Trang Bản đồ riêng** `/map`: ghim nhà thành viên + bài viết, chọn vị trí rồi bấm "Đăng bài tại vị trí này" để mang vị trí sang trang Đăng bài
- 🔍 **Tìm kiếm** theo tên, `@username` hoặc nội dung, không cần gõ dấu ("ngoc" vẫn ra "Ngọc"), có gợi ý người dùng và tô sáng chữ tìm thấy
- 📌 **Header dính** trên cùng: điều hướng, thông báo, menu tài khoản
- ✏️ **Đăng bài viết** (bấm nút hoặc Ctrl + Enter), bài mới hiện ở đầu bảng tin
- ✏️ **Trang Đăng bài riêng** `/create`, báo lỗi khi đăng bài trống, đăng xong tự về bảng tin
- 📖 **Xem thêm / Thu gọn** cho bài viết dài hơn 120 ký tự
- 🏷️ **Chủ đề bài viết** (Học tập / Công nghệ / Chia sẻ): chọn khi đăng, lọc trên bảng tin, nút **Xóa bộ lọc** và bộ đếm "Đang hiển thị X / Y"
- 🌐 **Kết nối REST API** (JSONPlaceholder): tải thêm bài viết bằng GET, đăng bài gửi JSON bằng POST, có trạng thái Đang tải / Lỗi, nút **Tải lại từ API** (không thêm trùng bài) và bộ đếm bài API / bài cục bộ
- 🗺️ **Bản đồ Mapbox ở chân trang** (Buổi 9): hiện / ẩn bản đồ, bấm để chọn vị trí, hiện tọa độ `[kinh độ, vĩ độ]` và tên địa điểm, tìm kiếm địa điểm (vd "Chợ Bến Thành"), ghim nhà các thành viên và các bài viết có vị trí
- 📍 **Ghim vị trí khi đăng bài** (vd đi chơi Noel: đăng ảnh kèm nơi đến), bấm "📍 tại ..." để xem bản đồ nhỏ
- 🔐 **Đăng nhập tài khoản** của từng thành viên (giả lập, không mật khẩu) để vào trang cá nhân và đăng bài; lượt thích, bài đã lưu, người theo dõi tính **riêng cho từng tài khoản**
- 🏠 **Ghim nhà** trên trang cá nhân, đổi được vị trí nhà
- 📊 **Thống kê** ở cột trái: top bài nhiều 👍 / ❤️ nhất (bấm để tới bài), số bài và cảm xúc theo chủ đề (bấm để lọc)
- 💌 **Góp ý ở chân trang** có kiểm tra dữ liệu (validation)
- 😆 **Bày tỏ cảm xúc** giống Facebook: rê chuột (hoặc nhấn giữ trên điện thoại) vào nút Thích để chọn 👍 ❤️ 😆 😮 😢 😡
- 🖼️ **Đăng ảnh** kèm bài viết (tự thu nhỏ ảnh), bấm ảnh để phóng to
- 🔖 **Lưu bài viết** và xem lại ở mục "Đã lưu"
- 👥 **Theo dõi** thành viên, lọc bảng tin "Đang theo dõi"
- 💬 **Trả lời** và **thích** bình luận
- #️⃣ **Hashtag**: gõ `#chủđề` trong bài, bấm vào hashtag để xem các bài cùng chủ đề; ô **🔥 Hashtag nổi bật** xếp hạng 5 hashtag có nhiều bài nhất
- 👍 **Thích / bỏ thích** (bấm lần nữa để bỏ thích)
- 💬 **Bình luận** dưới mỗi bài viết
- ✏️ **Sửa / xóa** bài viết của chính mình qua nút "⋯"
- 🕒 **Thời gian tương đối**: "Vừa xong", "5 phút trước", "Hôm qua"... tự cập nhật mỗi phút
- 👥 **Trang Thành viên** (có lời giới thiệu, xóa hết bài vẫn là thành viên) và 👤 **Trang cá nhân** của từng người
- 🗂️ **Lọc** (Tất cả / Đã thích / Bài của tôi) và **sắp xếp** (Mới nhất / Nhiều lượt thích / Nhiều bình luận)
- 💾 **Lưu dữ liệu** vào localStorage: F5 không mất lượt thích, bình luận
- 🎨 **Giao diện theo chủ đề: Giáng Sinh 🎄 / Tết Đinh Mùi 2027 🧧 / Tối 🌙**
- 📱 **Responsive**: trên điện thoại ẩn 2 cột bên, có thanh menu dưới cùng

## Chạy dự án

```bash
npm install      # cài thư viện (chỉ cần 1 lần)
npm run dev      # chạy thử ở máy, mở link hiện ra trong terminal
npm run build    # đóng gói vào thư mục docs/ để đưa lên GitHub Pages
```

**Bản đồ Mapbox:** chép `.env.example` thành `.env.local` rồi điền **public token** (bắt đầu bằng `pk.`) lấy ở https://account.mapbox.com/. File `.env.local` không được đưa lên GitHub (đã có trong `.gitignore`). Chưa có token thì app vẫn chạy, chỗ bản đồ hiện hướng dẫn. Lưu ý: token vẫn nằm trong mã JS chạy ở trình duyệt, nên cần **giới hạn URL** cho token trên trang Mapbox.

## Cấu trúc thư mục

```
src/
├── main.jsx                 Gắn App vào trang, bọc BrowserRouter (Buổi 10)
├── App.jsx                  Component gốc: giữ state chung, các hàm xử lý, <Routes>
├── pages/                   Buổi 10: mỗi trang 1 file
│   ├── HomePage.jsx         "/"        Bảng tin
│   ├── CreatePostPage.jsx   "/create"  Đăng bài
│   ├── MapPage.jsx          "/map"     Bản đồ cộng đồng
│   ├── ProfilePage.jsx      "/profile" Hồ sơ nhà phát triển
│   ├── AboutPage.jsx        "/about"   Giới thiệu
│   ├── HelpPage.jsx         "/help"    Trợ giúp
│   └── NotFoundPage.jsx     URL sai (404)
├── components/
│   ├── DauTrang.jsx         Header + thanh công cụ dính
│   ├── Navigation.jsx       Menu chính bằng NavLink (Buổi 10)
│   ├── ThanhTimKiem.jsx     Ô tìm kiếm + gợi ý người dùng
│   ├── ToSangTuKhoa.jsx     Tô vàng chữ khớp từ khóa
│   ├── KhungDangBai.jsx     Khung viết bài mới
│   ├── NewsFeed.jsx         Bảng tin + thanh lọc / sắp xếp / chủ đề
│   ├── DanhSachBaiViet.jsx  Danh sách bài (bảng tin trống thì báo)
│   ├── PostCard.jsx         Một bài viết (thích, bình luận, sửa, xóa)
│   ├── NoiDungBaiViet.jsx   Nội dung bài, biến hashtag thành nút bấm
│   ├── KhungBinhLuan.jsx    Danh sách bình luận + ô trả lời
│   ├── BinhLuan.jsx         1 bình luận + các câu trả lời
│   ├── ONhapBinhLuan.jsx    Ô nhập bình luận (dùng chung)
│   ├── NutCamXuc.jsx        Nút Thích + thanh cảm xúc
│   ├── XemAnhLon.jsx        Phóng to ảnh
│   ├── NutTheoDoi.jsx       Nút Theo dõi
│   ├── MenuTuyChon.jsx      Menu "⋯" (Sửa / Xóa)
│   ├── TrangThanhVien.jsx   Trang danh sách thành viên
│   ├── TrangCaNhan.jsx      Trang cá nhân 1 người
│   ├── ThanhDieuHuongDuoi.jsx  Menu dưới cùng trên điện thoại
│   ├── Footer.jsx           Chân trang: bản đồ Mapbox + ô góp ý
│   ├── MapView.jsx          Bản đồ Mapbox (useRef + useEffect + cleanup)
│   ├── BangThongKe.jsx      Thống kê 👍 / ❤️ / chủ đề (cột trái)
│   ├── DanhSachTaiKhoan.jsx Đăng nhập tài khoản (cột phải)
│   └── LeftSidebar.jsx, RightSidebar.jsx
├── services/
│   ├── postService.js       Gọi API: getPosts (GET), sendPost (POST JSON)
│   └── banDoService.js      Token Mapbox, lấy tên địa điểm từ tọa độ
├── data/
│   ├── posts.js             Dữ liệu bài viết mẫu
│   ├── thanhVien.js         Danh sách thành viên của lớp
│   ├── nguoiDungHienTai.js  Tài khoản mặc định, tìm người đang đăng nhập
│   ├── giaoDien.js          Danh sách chủ đề giao diện (Giáng Sinh, Tết, Tối)
│   └── nhaPhatTrien.js      Thông tin nhà phát triển (trang Hồ sơ)
└── tienIch/                 Hàm tiện ích và custom hook tự viết
    ├── xuLyChuoi.js         Bỏ dấu, lọc bài viết, tìm người dùng
    ├── xuLyBaiViet.js       Sắp xếp và lọc bảng tin
    ├── hashtag.js           Tìm và đếm hashtag
    ├── camXuc.js            Danh sách cảm xúc, đổi cảm xúc theo tài khoản
    ├── taiKhoan.js          Tính daThich / daLuu cho tài khoản đang đăng nhập
    ├── thongKe.js           Top bài theo cảm xúc, thống kê chủ đề
    ├── useChonViTri.js      Hook chọn vị trí + tự lấy tên địa điểm
    ├── binhLuan.js          Sửa / đếm bình luận lồng nhau
    ├── anh.js               Thu nhỏ ảnh tải lên
    ├── thoiGian.js          "5 phút trước"...
    ├── useLuuTru.js         Hook lưu state vào localStorage
    ├── useDongHo.js         Hook đồng hồ tự cập nhật mỗi phút
    └── useBamRaNgoai.js     Hook đóng menu khi bấm ra ngoài
```

📖 Giải thích chi tiết các kỹ thuật React đã dùng: xem [ON_TAP_VAN_DAP.md](ON_TAP_VAN_DAP.md).
