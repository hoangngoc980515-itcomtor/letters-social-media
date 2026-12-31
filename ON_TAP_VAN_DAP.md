# 📖 Ôn tập vấn đáp: Letters Social Mini

Tài liệu này giải thích **bằng lời văn dễ hiểu** toàn bộ những gì dự án đang dùng: cái nào là hàm của React, cái nào là hàm tự viết, và các khái niệm Props, State, Lifting State Up...

📍 Mỗi chỗ nhắc tới code đều có link **tên file:số dòng**, ví dụ [App.jsx:38](src/App.jsx#L38). Bấm vào là nhảy thẳng tới dòng đó: trong VS Code (khi xem trước Markdown, bấm vào link) và trên GitHub.

> ⚠️ Số dòng đúng với code hiện tại. Nếu sau này sửa code thêm hoặc bớt dòng thì số dòng sẽ lệch, khi đó cần cập nhật lại.

---

## ⚡ Bảng tra nhanh: thầy cô hỏi gì thì mở dòng nào

| Câu hỏi / khái niệm | Mở ở đâu |
|---|---|
| `useState` là gì | [App.jsx:51](src/App.jsx#L51) (từ khóa tìm kiếm), [PostCard.jsx:42-44](src/components/PostCard.jsx#L42-L44) (state cục bộ) |
| `useEffect` + cleanup | [useDongHo.js:11-17](src/tienIch/useDongHo.js#L11-L17), [useBamRaNgoai.js:11-25](src/tienIch/useBamRaNgoai.js#L11-L25) |
| `useEffect` đồng bộ tiêu đề tab | [App.jsx:119-121](src/App.jsx#L119-L121) |
| `useRef` | [ThanhTimKiem.jsx:18-19](src/components/ThanhTimKiem.jsx#L18-L19) |
| Props: cha truyền xuống | [App.jsx:427-440](src/App.jsx#L427-L440) (App gom props bảng tin) → [App.jsx:490](src/App.jsx#L490) → [HomePage.jsx:60](src/pages/HomePage.jsx#L60) (HomePage → NewsFeed) |
| Props: con nhận | [PostCard.jsx:25](src/components/PostCard.jsx#L25) |
| Callback: con báo lên cha | [PostCard.jsx:259](src/components/PostCard.jsx#L259) → [NutCamXuc.jsx:42](src/components/NutCamXuc.jsx#L42) → [App.jsx:156](src/App.jsx#L156) |
| **Lifting State Up** | [App.jsx:51](src/App.jsx#L51) → [App.jsx:447](src/App.jsx#L447) → [DauTrang.jsx:86-91](src/components/DauTrang.jsx#L86-L91) → [ThanhTimKiem.jsx:60-61](src/components/ThanhTimKiem.jsx#L60-L61) |
| Controlled input | [ONhapBinhLuan.jsx:25-26](src/components/ONhapBinhLuan.jsx#L25-L26) |
| Dữ liệu dẫn xuất | [App.jsx:80-91](src/App.jsx#L80-L91) |
| Cập nhật bất biến (immutable) | [App.jsx:156-162](src/App.jsx#L156-L162), [App.jsx:284](src/App.jsx#L284), [App.jsx:323](src/App.jsx#L323) |
| Conditional rendering | [PostCard.jsx:164](src/components/PostCard.jsx#L164), [PostCard.jsx:167](src/components/PostCard.jsx#L167), [HomePage.jsx:60](src/pages/HomePage.jsx#L60) |
| `map()` + `key` | [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38) |
| Custom hook | [useLuuTru.js:10](src/tienIch/useLuuTru.js#L10), [useDongHo.js:8](src/tienIch/useDongHo.js#L8), [useBamRaNgoai.js:10](src/tienIch/useBamRaNgoai.js#L10) |
| localStorage | [useLuuTru.js:13-30](src/tienIch/useLuuTru.js#L13-L30), được dùng ở [App.jsx:38-38](src/App.jsx#L38-L38) |
| Rest / spread props | [App.jsx:411-424](src/App.jsx#L411-L424), [NewsFeed.jsx:23](src/components/NewsFeed.jsx#L23), [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38) |
| Chuyển trang (Buổi 10: React Router) | [main.jsx:12-14](src/main.jsx#L12-L14) (BrowserRouter), [App.jsx:477-552](src/App.jsx#L477-L552) (Routes), [Navigation.jsx:23-33](src/components/Navigation.jsx#L23-L33) (NavLink), [Phần 12](#phần-12-buổi-10-react-router-và-spa-chương-7) |
| Bỏ dấu tiếng Việt | [xuLyChuoi.js:10-18](src/tienIch/xuLyChuoi.js#L10-L18) |
| Đăng bài viết | [KhungDangBai.jsx:42-88](src/components/KhungDangBai.jsx#L42-L88) → [App.jsx:206-243](src/App.jsx#L206-L243) |
| Danh sách thành viên | [thanhVien.js:8](src/data/thanhVien.js#L8), [xuLyChuoi.js:51-64](src/tienIch/xuLyChuoi.js#L51-L64) |
| **Hashtag: bấm thì chạy đi đâu** | [NoiDungBaiViet.jsx:24](src/components/NoiDungBaiViet.jsx#L24) → [PostCard.jsx:191](src/components/PostCard.jsx#L191) → [App.jsx:420](src/App.jsx#L420) → [App.jsx:349-354](src/App.jsx#L349-L354) (xem mục "#️⃣ Hashtag" ở Phần 4) |
| Hashtag nổi bật (dữ liệu dẫn xuất) | [App.jsx:92](src/App.jsx#L92) → [hashtag.js:33-49](src/tienIch/hashtag.js#L33-L49) → [RightSidebar.jsx:115-132](src/components/RightSidebar.jsx#L115-L132) |
| **Buổi 7: if / && / ? :** | [Phần 7](#phần-7-buổi-7-conditional-rendering): [DanhSachBaiViet.jsx:11-13](src/components/DanhSachBaiViet.jsx#L11-L13), [HomePage.jsx:27](src/pages/HomePage.jsx#L27) (`? :`), [HomePage.jsx:60](src/pages/HomePage.jsx#L60) (`&&`), [PostCard.jsx:194-198](src/components/PostCard.jsx#L194-L198) |
| **Cảm xúc, ảnh, lưu bài, theo dõi, trả lời bình luận** | [Phần 8](#phần-8-chức-năng-mạng-xã-hội-cảm-xúc-ảnh-lưu-bài-theo-dõi-trả-lời-bình-luận) |
| **Buổi 8: GET / POST API, Loading / Error** | [Phần 9](#phần-9-buổi-8-react-kết-nối-rest-api-chương-6-mục-21): [postService.js](src/services/postService.js#L1), [App.jsx:124-141](src/App.jsx#L124-L141) (GET), [App.jsx:206-243](src/App.jsx#L206-L243) (POST) |
| **Buổi 9: Mapbox (useRef + useEffect + cleanup)** | [Phần 10](#phần-10-buổi-9-bản-đồ-mapbox-tài-khoản-thống-kê-chương-6-mục-22): [MapView.jsx:33](src/components/MapView.jsx#L33) (useRef), [MapView.jsx:50-104](src/components/MapView.jsx#L50-L104) (tạo bản đồ, cleanup `map.remove()`) |
| Buổi 9: bấm bản đồ → tọa độ → callback → state | [MapView.jsx:70-74](src/components/MapView.jsx#L70-L74) → [App.jsx:570](src/App.jsx#L570) → [useChonViTri.js:16-32](src/tienIch/useChonViTri.js#L16-L32) → [Footer.jsx:84-96](src/components/Footer.jsx#L84-L96) |
| Buổi 9: token, `.env.local` | [banDoService.js:9-12](src/services/banDoService.js#L9-L12), [.env.example](.env.example#L1) |
| Giao diện Tết / đổi chủ đề | [Phần 11](#phần-11-giao-diện-tết-sắp-xếp-lại-trang-và-sửa-lỗi-điều-hướng): [giaoDien.js:8-37](src/data/giaoDien.js#L8-L37), [App.jsx:149-151](src/App.jsx#L149-L151) |
| Lỗi Đã lưu → Bảng tin không hiện hết bài | [App.jsx:254-266](src/App.jsx#L254-L266) (`datLaiBoLocBangTin`, `moBangTin`) |
| **Buổi 10: React Router, SPA** | [Phần 12](#phần-12-buổi-10-react-router-và-spa-chương-7): [main.jsx:12-14](src/main.jsx#L12-L14) (BrowserRouter), [Navigation.jsx:23-33](src/components/Navigation.jsx#L23-L33) (NavLink), [App.jsx:477-552](src/App.jsx#L477-L552) (Routes) |
| `useNavigate` (chuyển trang bằng code) | [App.jsx:75](src/App.jsx#L75), [App.jsx:247-251](src/App.jsx#L247-L251) (đăng bài xong về "/") |
| Bài nâng cao C: vị trí từ /map sang /create | [MapPage.jsx:41](src/pages/MapPage.jsx#L41) → [CreatePostPage.jsx:31-43](src/pages/CreatePostPage.jsx#L31-L43) → [KhungDangBai.jsx:30](src/components/KhungDangBai.jsx#L30) |
| Đăng nhập tài khoản, dữ liệu riêng từng người | [App.jsx:42](src/App.jsx#L42), [App.jsx:374-378](src/App.jsx#L374-L378), [taiKhoan.js:10-19](src/tienIch/taiKhoan.js#L10-L19) |
| Thống kê 👍 ❤️ và chủ đề | [thongKe.js](src/tienIch/thongKe.js#L1), [BangThongKe.jsx:17-86](src/components/BangThongKe.jsx#L17-L86) |
| Ghim vị trí bài đăng, ghim nhà | [KhungDangBai.jsx:139-145](src/components/KhungDangBai.jsx#L139-L145), [TrangCaNhan.jsx:118-151](src/components/TrangCaNhan.jsx#L118-L151) |
| Thầy bảo "xóa dòng này, code trường hợp khác" | [Phần 6](#phần-6-thầy-bảo-xóa-dòng-này-code-trường-hợp-khác) |

---

## Phần 1. Bức tranh tổng thể

Hãy tưởng tượng ứng dụng như **một cái cây**. `App` ([App.jsx:34](src/App.jsx#L34)) là gốc cây, các component khác là cành và lá:

```
App  (giữ dữ liệu chung: danh sách bài viết, từ khóa tìm kiếm, màn hình đang xem...)
├── DauTrang
│   └── ThanhTimKiem
│       └── ToSangTuKhoa
├── LeftSidebar
├── Navigation  (Buổi 10: menu NavLink)
├── <Routes>  (Buổi 10: URL nào thì vẽ trang đó)
│   ├── HomePage "/" ──► NewsFeed ──► PostCard ──► KhungBinhLuan, MenuTuyChon, ToSangTuKhoa
│   ├── CreatePostPage "/create" ──► KhungDangBai
│   ├── MapPage "/map" ──► MapView
│   ├── ProfilePage "/profile", AboutPage "/about", HelpPage "/help"
│   ├── TrangThanhVien "/thanh-vien"
│   ├── TrangCaNhan "/trang-ca-nhan" ──► PostCard
│   └── NotFoundPage "*" (URL sai)
├── RightSidebar
├── Footer
└── ThanhDieuHuongDuoi
```

Ứng dụng được "gắn" vào trang web tại [main.jsx:10-16](src/main.jsx#L10-L16) bằng `createRoot(...).render(<App />)`. Từ Buổi 10, `<App />` được bọc trong `<BrowserRouter>` để dùng được React Router.

Dữ liệu trong React luôn **chảy từ trên xuống** (từ cha xuống con) qua **props**. Khi con muốn thay đổi dữ liệu, con **không tự sửa** mà **gọi một hàm cha đưa cho** để báo lên. Cha sửa state, React vẽ lại giao diện, và dữ liệu mới lại chảy xuống. Gần như mọi chức năng trong dự án đều chạy theo vòng lặp này:

> **Người dùng bấm → con gọi hàm của cha → cha cập nhật state → React render lại → giao diện mới hiện ra**

---

## Phần 2. Cái nào của React, cái nào tự viết?

Đây là câu dễ bị hỏi nhất. Có **3 loại**:

### 2.1. Hàm của React (import từ `"react"`)

Những hàm này đều bắt đầu bằng chữ `use` và được import ở đầu file, ví dụ [App.jsx:1](src/App.jsx#L1): `import { useEffect, useRef, useState } from "react";`

| Hàm | Dùng để làm gì | Ví dụ trong dự án |
|---|---|---|
| `useState` | Tạo một "ô nhớ" cho component. Khi giá trị đổi, React tự vẽ lại giao diện. | [App.jsx:48-61](src/App.jsx#L48-L61), [PostCard.jsx:42-44](src/components/PostCard.jsx#L42-L44), [KhungBinhLuan.jsx:14](src/components/KhungBinhLuan.jsx#L14), [DauTrang.jsx:34-35](src/components/DauTrang.jsx#L34-L35) |
| `useEffect` | Chạy code **sau khi** giao diện hiện ra, để đồng bộ với thứ **nằm ngoài React**. | [App.jsx:119](src/App.jsx#L119), [App.jsx:149](src/App.jsx#L149), [NewsFeed.jsx:25](src/components/NewsFeed.jsx#L25), [useLuuTru.js:24](src/tienIch/useLuuTru.js#L24), [useDongHo.js:11](src/tienIch/useDongHo.js#L11), [useBamRaNgoai.js:11](src/tienIch/useBamRaNgoai.js#L11) |
| `useRef` | Tạo một cái "móc" để nắm lấy một thẻ HTML thật trên trang. | [ThanhTimKiem.jsx:18](src/components/ThanhTimKiem.jsx#L18), [DauTrang.jsx:37](src/components/DauTrang.jsx#L37), [MenuTuyChon.jsx:12](src/components/MenuTuyChon.jsx#L12), [CreatePostPage.jsx:15](src/pages/CreatePostPage.jsx#L15) |

Ngoài ra còn những thứ của React có sẵn từ đầu dự án: `createRoot` và `StrictMode` ([main.jsx:1-2](src/main.jsx#L1-L2)), cú pháp JSX, thẻ rỗng `<>...</>` (Fragment), và thuộc tính `key`.

### 2.2. Hàm có sẵn của JavaScript / trình duyệt (không phải React, cũng không phải tự viết)

Những hàm này dùng được ở mọi trang web, kể cả không có React:

- **Hàm của mảng:**
  - `map`: biến mỗi phần tử thành cái khác ([App.jsx:157](src/App.jsx#L157))
  - `filter`: giữ lại phần tử thỏa điều kiện ([App.jsx:323](src/App.jsx#L323))
  - `sort`: sắp xếp ([xuLyBaiViet.js:29](src/tienIch/xuLyBaiViet.js#L29))
  - `find`: tìm 1 phần tử ([TrangCaNhan.jsx:49](src/components/TrangCaNhan.jsx#L49))
  - `reduce`: cộng dồn ([TrangCaNhan.jsx:67](src/components/TrangCaNhan.jsx#L67))
  - `slice`: cắt 1 đoạn ([DauTrang.jsx:41](src/components/DauTrang.jsx#L41))
- **Hàm của chuỗi:** `normalize` ([xuLyChuoi.js:12-13](src/tienIch/xuLyChuoi.js#L12-L13)), `includes`, `replace`, `toLowerCase`, `trim`, `startsWith` ([PostCard.jsx:54](src/components/PostCard.jsx#L54)), `indexOf`
- **Của trình duyệt:**
  - `localStorage`: bộ nhớ lâu dài ([useLuuTru.js:15](src/tienIch/useLuuTru.js#L15), [useLuuTru.js:26](src/tienIch/useLuuTru.js#L26))
  - `setTimeout`: chạy một việc **một lần** sau một khoảng thời gian ([App.jsx:388](src/App.jsx#L388))
  - `focus()` / `scrollIntoView()`: đưa con trỏ vào ô nhập ([CreatePostPage.jsx:19](src/pages/CreatePostPage.jsx#L19)) / cuộn tới bài viết ([App.jsx:390](src/App.jsx#L390))
  - `setInterval` / `clearInterval`: hẹn giờ lặp lại ([useDongHo.js:13](src/tienIch/useDongHo.js#L13), [useDongHo.js:16](src/tienIch/useDongHo.js#L16))
  - `addEventListener` / `removeEventListener`: nghe sự kiện ([useBamRaNgoai.js:21](src/tienIch/useBamRaNgoai.js#L21), [useBamRaNgoai.js:24](src/tienIch/useBamRaNgoai.js#L24))
  - `window.confirm`: hộp hỏi OK/Hủy ([PostCard.jsx:81](src/components/PostCard.jsx#L81))
  - `document.title`: tiêu đề tab ([App.jsx:120](src/App.jsx#L120))
- **Khác:** `Date.now()` (giờ hiện tại), `JSON.stringify` / `JSON.parse` (đổi object ↔ chuỗi)

### 2.3. Hàm tự viết (mình đặt tên)

**Component** (tên viết hoa chữ đầu, trả về JSX):

| Component | Dòng khai báo |
|---|---|
| `App` | [App.jsx:34](src/App.jsx#L34) |
| `DauTrang` | [DauTrang.jsx:19](src/components/DauTrang.jsx#L19) |
| `ThanhTimKiem` | [ThanhTimKiem.jsx:13](src/components/ThanhTimKiem.jsx#L13) |
| `ToSangTuKhoa` | [ToSangTuKhoa.jsx:8](src/components/ToSangTuKhoa.jsx#L8) |
| `KhungDangBai` | [KhungDangBai.jsx:23](src/components/KhungDangBai.jsx#L23) |
| `NewsFeed` | [NewsFeed.jsx:11](src/components/NewsFeed.jsx#L11) |
| `DanhSachBaiViet` | [DanhSachBaiViet.jsx:9](src/components/DanhSachBaiViet.jsx#L9) |
| `PostCard` | [PostCard.jsx:25](src/components/PostCard.jsx#L25) |
| `NoiDungBaiViet` | [NoiDungBaiViet.jsx:11](src/components/NoiDungBaiViet.jsx#L11) |
| `KhungBinhLuan` | [KhungBinhLuan.jsx:11](src/components/KhungBinhLuan.jsx#L11) |
| `BinhLuan` | [BinhLuan.jsx:10](src/components/BinhLuan.jsx#L10) |
| `ONhapBinhLuan` | [ONhapBinhLuan.jsx:9](src/components/ONhapBinhLuan.jsx#L9) |
| `NutCamXuc` | [NutCamXuc.jsx:11](src/components/NutCamXuc.jsx#L11) |
| `XemAnhLon` | [XemAnhLon.jsx:7](src/components/XemAnhLon.jsx#L7) |
| `NutTheoDoi` | [NutTheoDoi.jsx:6](src/components/NutTheoDoi.jsx#L6) |
| `MenuTuyChon` | [MenuTuyChon.jsx:8](src/components/MenuTuyChon.jsx#L8) |
| `TrangThanhVien` | [TrangThanhVien.jsx:9](src/components/TrangThanhVien.jsx#L9) |
| `TrangCaNhan` | [TrangCaNhan.jsx:19](src/components/TrangCaNhan.jsx#L19) |
| `ThanhDieuHuongDuoi` | [ThanhDieuHuongDuoi.jsx:10](src/components/ThanhDieuHuongDuoi.jsx#L10) |
| `LeftSidebar` | [LeftSidebar.jsx:7](src/components/LeftSidebar.jsx#L7) |
| `RightSidebar` | [RightSidebar.jsx:60](src/components/RightSidebar.jsx#L60) |
| `Footer` | [Footer.jsx:17](src/components/Footer.jsx#L17) |

**Custom hook** (hàm tự viết bắt đầu bằng `use`, bên trong có dùng hook của React):

| Hook | Làm gì | Dòng |
|---|---|---|
| `useLuuTru` | Giống `useState`, nhưng tự lưu vào localStorage, nên F5 không mất dữ liệu | [useLuuTru.js:10](src/tienIch/useLuuTru.js#L10) |
| `useDongHo` | Trả về giờ hiện tại, tự cập nhật mỗi phút | [useDongHo.js:8](src/tienIch/useDongHo.js#L8) |
| `useBamRaNgoai` | Bấm chuột ra ngoài một vùng thì gọi hàm đóng menu | [useBamRaNgoai.js:10](src/tienIch/useBamRaNgoai.js#L10) |

**Hàm tiện ích** (hàm thường, không liên quan React):

| Hàm | Làm gì | Dòng |
|---|---|---|
| `boDauTiengViet` | "Ngọc" → "ngoc" | [xuLyChuoi.js:10](src/tienIch/xuLyChuoi.js#L10) |
| `locBaiViet` | Lọc bài viết theo từ khóa | [xuLyChuoi.js:24](src/tienIch/xuLyChuoi.js#L24) |
| `layDanhSachNguoiDung` | Ghép danh sách thành viên với thống kê (số bài, lượt thích) tính từ bài viết | [xuLyChuoi.js:51](src/tienIch/xuLyChuoi.js#L51) |
| `timNguoiDung` | Tìm người dùng cho ô gợi ý | [xuLyChuoi.js:67](src/tienIch/xuLyChuoi.js#L67) |
| `sapXepBaiViet` | Sắp xếp mới nhất / nhiều thích / nhiều bình luận | [xuLyBaiViet.js:25](src/tienIch/xuLyBaiViet.js#L25) |
| `locTheoBoLoc` | Lọc Tất cả / Đã thích / Bài của tôi / Đã lưu / Đang theo dõi | [xuLyBaiViet.js:39](src/tienIch/xuLyBaiViet.js#L39) |
| `locTheoChuDe` | Lọc theo chủ đề (Học tập / Công nghệ / Chia sẻ) | [xuLyBaiViet.js:61](src/tienIch/xuLyBaiViet.js#L61) |
| `layCamXuc`, `moTaCamXuc` | Tìm biểu tượng cảm xúc; câu "Bạn và 3 người khác" | [camXuc.js:21](src/tienIch/camXuc.js#L21), [camXuc.js:26](src/tienIch/camXuc.js#L26) |
| `doiBinhLuan` | Sửa 1 bình luận ở bất kỳ tầng nào (đệ quy) | [binhLuan.js:11](src/tienIch/binhLuan.js#L11) |
| `demBinhLuan` | Đếm bình luận, tính cả câu trả lời | [binhLuan.js:23](src/tienIch/binhLuan.js#L23) |
| `thuNhoAnh`, `layDuongDanAnh` | Thu nhỏ ảnh tải lên; lấy đường dẫn ảnh | [anh.js:16](src/tienIch/anh.js#L16), [anh.js:7](src/tienIch/anh.js#L7) |
| `truocDay` | Tạo mốc thời gian "x giờ trước" cho dữ liệu mẫu | [thoiGian.js:13](src/tienIch/thoiGian.js#L13) |
| `thoiGianTuongDoi` | Đổi mốc thời gian thành "5 phút trước" | [thoiGian.js:18](src/tienIch/thoiGian.js#L18) |
| `thoiGianDayDu` | Ngày giờ đầy đủ (hiện khi rê chuột) | [thoiGian.js:31](src/tienIch/thoiGian.js#L31) |
| `layHashtag` | "Học #React và #props" → `["#react", "#props"]` | [hashtag.js:26](src/tienIch/hashtag.js#L26) |
| `demHashtag` | Đếm mỗi hashtag có trong bao nhiêu bài, lấy top 5 | [hashtag.js:33](src/tienIch/hashtag.js#L33) |

**Hàm xử lý sự kiện** (viết bên trong component):

| Hàm | Làm gì | Dòng |
|---|---|---|
| `handleLike` | Thích / bỏ thích | [App.jsx:156](src/App.jsx#L156) |
| `xuLyBinhLuan` | Thêm bình luận | [App.jsx:269](src/App.jsx#L269) |
| `xuLySuaBaiViet` | Lưu nội dung đã sửa | [App.jsx:316](src/App.jsx#L316) |
| `xuLyXoaBaiViet` | Xóa bài | [App.jsx:322](src/App.jsx#L322) |
| `khoiPhucDuLieuMau` | Về dữ liệu ban đầu | [App.jsx:326](src/App.jsx#L326) |
| `moBangTin` | Về trang chủ "/" và bỏ bộ lọc (Buổi 10, thay cho `chuyenManHinh`) | [App.jsx:263](src/App.jsx#L263) |
| `moTrangCaNhan` | Mở trang cá nhân | [App.jsx:333](src/App.jsx#L333) |
| `xuLyDoiTuKhoa` | Khi gõ tìm kiếm | [App.jsx:338](src/App.jsx#L338) |
| `xuLyDangBai` | Thêm bài viết mới vào đầu danh sách | [App.jsx:206](src/App.jsx#L206) |
| `handleAddPost` | Đăng bài ở trang "/create", thành công thì `navigate("/")` (Buổi 10, thay cho `moKhungDangBai`) | [App.jsx:247](src/App.jsx#L247) |
| `xuLyCamXuc` | Chọn / đổi / bỏ cảm xúc | [App.jsx:165](src/App.jsx#L165) |
| `xuLyLuuBai` | Lưu / bỏ lưu bài | [App.jsx:176](src/App.jsx#L176) |
| `xuLyTheoDoi` | Theo dõi / bỏ theo dõi | [App.jsx:183](src/App.jsx#L183) |
| `xuLyThichBinhLuan` | Thích / bỏ thích bình luận | [App.jsx:298](src/App.jsx#L298) |
| `moBaiDaLuu` | Menu "🔖 Đã lưu" | [App.jsx:357](src/App.jsx#L357) |
| `xuLyBamHashtag` | Bấm 1 hashtag: lọc bảng tin theo hashtag đó | [App.jsx:349](src/App.jsx#L349) |
| `xoaBoLoc` | Đưa chủ đề và nút lọc về "Tất cả" | [App.jsx:367](src/App.jsx#L367) |
| `xuLyNhap` | Gõ vào ô đăng bài, đồng thời xóa lỗi | [KhungDangBai.jsx:85](src/components/KhungDangBai.jsx#L85) |
| `xuLyGui` (Footer) | Gửi góp ý, có validation | [Footer.jsx:29](src/components/Footer.jsx#L29) |
| `batDauSua` / `luuChinhSua` / `xoaBaiViet` | Sửa, xóa trong thẻ bài viết | [PostCard.jsx:67](src/components/PostCard.jsx#L67) / [72](src/components/PostCard.jsx#L72) / [80](src/components/PostCard.jsx#L80) |
| `xuLyGui` | Gửi bình luận (ô nhập dùng chung) | [ONhapBinhLuan.jsx:14](src/components/ONhapBinhLuan.jsx#L14) |
| `xuLyDang`, `xuLyBanPhim` | Đăng bài (bấm nút hoặc Ctrl + Enter) | [KhungDangBai.jsx:42](src/components/KhungDangBai.jsx#L42), [KhungDangBai.jsx:91](src/components/KhungDangBai.jsx#L91) |
| `xuLyNhap`, `chonNguoiDung`, `xoaTuKhoa`, `xuLyBanPhim` | Ô tìm kiếm | [ThanhTimKiem.jsx:25-50](src/components/ThanhTimKiem.jsx#L25-L50) |
| `batTatMenu`, `chonMuc` | Mở/đóng menu header | [DauTrang.jsx:44-55](src/components/DauTrang.jsx#L44-L55) |

### 2.4. Mẹo nhận biết qua cách đặt tên

- Tên bắt đầu bằng **`set`** (`setPosts`, `setTuKhoaTimKiem`) → hàm cập nhật state do `useState` trả về, **của React**.
- Tên bắt đầu bằng **`use`** → hook. Nếu import từ `"react"` thì là của React; nếu import từ `./tienIch/` thì là **tự viết** (xem [App.jsx:26-27](src/App.jsx#L26-L27)).
- Tên bắt đầu bằng **`on...` hoặc `khi...`** (`onLike`, `khiDoiTuKhoa`) → **props dạng hàm (callback)** do cha truyền xuống.
- Tên bắt đầu bằng **`xuLy...`** hoặc **`handle...`** → **hàm xử lý sự kiện tự viết**.

> 💡 **Lưu ý:** một số tên cũ từ các buổi trước vẫn để tiếng Anh (`posts`, `handleLike`, `onLike`, `showFeed`) vì câu hỏi ôn tập buổi 5 trong `RightSidebar.jsx` đang trích dẫn đúng những tên này. Code viết mới đều đặt tên tiếng Việt.

---

## Phần 3. Các khái niệm React (giải thích bằng lời)

### 3.1. Component

Component là **một hàm JavaScript trả về giao diện (JSX)**. Mỗi component giống một miếng Lego: viết một lần, dùng nhiều chỗ. Ví dụ `PostCard` được dùng ở cả bảng tin ([DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38)) lẫn trang cá nhân ([TrangCaNhan.jsx:168](src/components/TrangCaNhan.jsx#L168)) mà không phải viết lại. Tên component **bắt buộc viết hoa chữ cái đầu**, để React phân biệt với thẻ HTML thường như `<div>`.

### 3.2. Props: dữ liệu cha truyền cho con

Props giống **tham số của hàm**:

- **Cha truyền:** [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38): `<PostCard key={post.id} post={post} tuKhoa={tuKhoa} ... />`
- **Con nhận:** [PostCard.jsx:25](src/components/PostCard.jsx#L25): `function PostCard({ post, tuKhoa = "", bayGio, onLike, ... })`

Có hai điều cần nhớ:

1. **Props là chỉ đọc.** Con không được sửa props. Muốn đổi thì phải nhờ cha.
2. **Props có thể là hàm.** Khi cha truyền một hàm xuống (gọi là **callback**), con có thể gọi hàm đó để "báo cáo" lên cha.

📍 *Theo dấu đường đi của `onLike`:*
1. [App.jsx:156](src/App.jsx#L156): `App` viết hàm `handleLike`.
2. [App.jsx:412](src/App.jsx#L412): gói vào `hanhDongBaiViet` với tên `onLike`.
3. [App.jsx:439](src/App.jsx#L439): rải vào `thamSoBangTin` → [HomePage.jsx:60](src/pages/HomePage.jsx#L60): `HomePage` truyền xuống `NewsFeed` (Buổi 10).
4. [NewsFeed.jsx:102](src/components/NewsFeed.jsx#L102) chuyển tiếp xuống `DanhSachBaiViet`, rồi [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38) chuyển tiếp xuống `PostCard`.
5. [PostCard.jsx:259](src/components/PostCard.jsx#L259): `PostCard` truyền `khiBamThich={() => onLike(post.id)}` cho nút cảm xúc; [NutCamXuc.jsx:42](src/components/NutCamXuc.jsx#L42): bấm nút thì gọi `khiBamThich()`, và hàm `handleLike` ở `App` chạy.

### 3.3. State: bộ nhớ của component

State là **dữ liệu có thể thay đổi theo thời gian**, và mỗi lần thay đổi thì giao diện tự cập nhật theo. Ta tạo state bằng `useState`, ví dụ [App.jsx:51](src/App.jsx#L51):

```js
const [tuKhoaTimKiem, setTuKhoaTimKiem] = useState("");
//      ↑ giá trị hiện tại   ↑ hàm để thay đổi      ↑ giá trị ban đầu
```

Tại sao không dùng biến thường (`let x = ...`)? Vì khi biến thường thay đổi, **React không biết** nên không vẽ lại giao diện. Chỉ khi gọi `setXxx(...)` React mới biết và render lại.

**Props khác State thế nào?** Props là dữ liệu **người khác đưa cho mình** (chỉ đọc). State là dữ liệu **của chính mình** (tự thay đổi được bằng hàm set).

### 3.4. Lifting State Up: đưa state lên cha chung ⭐

**Vấn đề:** hai component "anh em" cần dùng chung một dữ liệu, nhưng anh em không truyền props trực tiếp cho nhau được.

**Cách giải:** đưa state lên **component cha chung gần nhất**, rồi cha truyền xuống cho cả hai.

**Ví dụ trong dự án, chức năng tìm kiếm:**
- `ThanhTimKiem` (nằm trong `DauTrang`) là nơi **gõ** từ khóa.
- `NewsFeed` là nơi **hiển thị** kết quả lọc.
- Hai component này không phải cha con. Cha chung của chúng là `App`.
- ➜ Nên state `tuKhoaTimKiem` được đặt ở **`App`**.

📍 *Theo dấu đường đi:*
1. [App.jsx:51](src/App.jsx#L51): state đặt ở `App`.
2. [App.jsx:446-447](src/App.jsx#L446-L447): truyền giá trị và hàm `xuLyDoiTuKhoa` xuống `DauTrang`.
3. [DauTrang.jsx:86-91](src/components/DauTrang.jsx#L86-L91): `DauTrang` chuyển tiếp xuống `ThanhTimKiem`.
4. [ThanhTimKiem.jsx:60-61](src/components/ThanhTimKiem.jsx#L60-L61): ô nhập dùng `value={tuKhoa}` và `onChange={xuLyNhap}`.
5. [ThanhTimKiem.jsx:26](src/components/ThanhTimKiem.jsx#L26): khi gõ, gọi `khiDoiTuKhoa(...)` để báo ngược lên `App`.
6. [App.jsx:338-345](src/App.jsx#L338-L345): `App` cập nhật state.
7. [App.jsx:88](src/App.jsx#L88): `App` lọc lại bài viết → [App.jsx:428](src/App.jsx#L428) gói vào `thamSoBangTin` → [HomePage.jsx:60](src/pages/HomePage.jsx#L60) truyền kết quả xuống `NewsFeed`.

**Ví dụ thứ hai:** state `posts` ([App.jsx:38](src/App.jsx#L38)) nằm ở `App`, vì rất nhiều nơi cần đến nó: bảng tin, trang cá nhân, trang thành viên, thông báo, gợi ý tìm kiếm. Mọi thay đổi (thích, bình luận, sửa, xóa) đều đi qua các hàm ở [App.jsx:156-330](src/App.jsx#L156-L330).

### 3.5. Đặt state ở đâu? State chung và state cục bộ

Quy tắc: **đặt state ở chỗ thấp nhất mà mọi nơi cần nó đều với tới được.**

- Dữ liệu **nhiều nơi cần** → đặt ở cha chung `App` ([App.jsx:38-61](src/App.jsx#L38-L61)). Ví dụ: `posts`, `tuKhoaTimKiem`, `tenDangNhapDangXem`, `giaoDien`.
- Dữ liệu **chỉ một component cần** → để ngay trong component đó (state cục bộ):
  - [PostCard.jsx:42-44](src/components/PostCard.jsx#L42-L44): `dangSua`, `dangMoBinhLuan`. Mở bình luận ở bài này không ảnh hưởng bài khác.
  - [ONhapBinhLuan.jsx:11](src/components/ONhapBinhLuan.jsx#L11): `noiDung`, chữ đang gõ dở trong ô bình luận, chưa gửi.
  - [ThanhTimKiem.jsx:15](src/components/ThanhTimKiem.jsx#L15): `dangMoGoiY`. [MenuTuyChon.jsx:9](src/components/MenuTuyChon.jsx#L9): `dangMo`.
  - [KhungDangBai.jsx:24](src/components/KhungDangBai.jsx#L24): `noiDung`, chữ đang gõ trong khung đăng bài, chưa đăng.

Mỗi `PostCard` có **bộ state riêng của nó**, nên 7 bài viết là 7 bộ `dangSua` độc lập với nhau.

### 3.6. Controlled Input: ô nhập do React kiểm soát

Ô nhập được gọi là "controlled" khi giá trị của nó **lấy từ state**, và mỗi lần gõ thì **cập nhật state**. Ví dụ [ONhapBinhLuan.jsx:25-26](src/components/ONhapBinhLuan.jsx#L25-L26):

```jsx
value={noiDung}
onChange={(suKien) => setNoiDung(suKien.target.value)}
```

Nhờ vậy state luôn là "nguồn sự thật duy nhất": muốn xóa trắng ô nhập chỉ cần `setNoiDung("")` ([ONhapBinhLuan.jsx:18](src/components/ONhapBinhLuan.jsx#L18)).

Các ô nhập khác dùng cùng kiểu này:
- Ô tìm kiếm: [ThanhTimKiem.jsx:60-61](src/components/ThanhTimKiem.jsx#L60-L61)
- Ô sửa bài: [PostCard.jsx:170-171](src/components/PostCard.jsx#L170-L171)
- Ô chọn sắp xếp: [NewsFeed.jsx:54-55](src/components/NewsFeed.jsx#L54-L55)

### 3.7. Derived Data: dữ liệu dẫn xuất (tính ra, không cần lưu) ⭐

Xem [App.jsx:80-91](src/App.jsx#L80-L91):

```js
const baiVietSauTimKiem = locBaiViet(posts, tuKhoaTimKiem);
const baiVietSauLoc = locTheoBoLoc(baiVietSauTimKiem, boLoc, ...);
const baiVietHienThi = sapXepBaiViet(baiVietSauLoc, kieuSapXep);
```

Danh sách bài viết hiển thị **không phải là state**. Nó được **tính ra từ các state có sẵn** mỗi lần render.

**Tại sao không lưu thành state riêng?** Nếu lưu thì có hai bản dữ liệu, và phải tự giữ cho chúng khớp nhau. Lỡ quên là lỗi: ví dụ bấm Thích xong mà danh sách đã lọc vẫn hiện số like cũ. Tính trực tiếp thì luôn đúng.

> **Quy tắc:** cái gì tính được từ state hoặc props có sẵn thì **không cần** tạo state, và **không cần** `useEffect`.

Những chỗ khác cũng dùng kiểu này:
- `danhSachNguoiDung`: [App.jsx:80](src/App.jsx#L80)
- `danhSachThongBao`: [DauTrang.jsx:41](src/components/DauTrang.jsx#L41)
- `laBaiCuaToi`: [PostCard.jsx:50](src/components/PostCard.jsx#L50)
- `danhSachGoiY`: [ThanhTimKiem.jsx:22](src/components/ThanhTimKiem.jsx#L22)

### 3.8. Cập nhật state bất biến (immutable): không sửa trực tiếp

React so sánh **object cũ với object mới** để biết có gì thay đổi. Nếu sửa thẳng vào object cũ (`post.likes++`) thì object vẫn là object cũ, React tưởng không có gì đổi nên không vẽ lại.

Vì vậy luôn **tạo bản sao mới**:

| Việc cần làm | Cách viết | Dòng |
|---|---|---|
| Sửa 1 bài (thích) | `prev.map(post => post.id !== id ? post : doiCamXuc(post, toi, ...))` (doiCamXuc trả về bài MỚI) | [App.jsx:156-162](src/App.jsx#L156-L162), [camXuc.js:38-63](src/tienIch/camXuc.js#L38-L63) |
| Thêm bình luận | `{ ...post, binhLuan: [...post.binhLuan, binhLuanMoi] }` | [App.jsx:284](src/App.jsx#L284) |
| Sửa nội dung | `{ ...post, content: noiDungMoi, daChinhSua: true }` | [App.jsx:318](src/App.jsx#L318) |
| Xóa 1 bài | `prev.filter(post => post.id !== id)` | [App.jsx:323](src/App.jsx#L323) |
| Sắp xếp | `[...danhSach].sort(...)`, vì `sort()` sửa luôn mảng gốc nên phải sao chép trước | [xuLyBaiViet.js:26](src/tienIch/xuLyBaiViet.js#L26) |

Dấu `...` (spread) nghĩa là "chép hết các thuộc tính cũ sang, rồi ghi đè phần thay đổi".

**`setPosts(prev => ...)` là gì?** Đây là cách cập nhật dựa trên **giá trị mới nhất** của state (functional update). Nó an toàn khi giá trị mới phụ thuộc vào giá trị cũ.

### 3.9. Conditional Rendering: hiển thị có điều kiện

Có ba cách viết (Buổi 7 học đủ cả ba, xem thêm [Phần 7](#phần-7-buổi-7-conditional-rendering)):

- `if (...) return ...` **trước** `return` chính: trường hợp đặc biệt thì trả về sớm, không chạy phần dưới.
  - [DanhSachBaiViet.jsx:11-13](src/components/DanhSachBaiViet.jsx#L11-L13): chưa có bài nào thì return câu thông báo.

- `{dieuKien && <ThanhPhan />}`: đúng thì hiện, sai thì thôi.
  - [PostCard.jsx:164](src/components/PostCard.jsx#L164): `{laBaiCuaToi && <MenuTuyChon />}`, chỉ bài của mình mới có nút "⋯".
  - [PostCard.jsx:265](src/components/PostCard.jsx#L265): `{dangMoBinhLuan && <KhungBinhLuan />}`.
- `{dieuKien ? <A /> : <B />}`: chọn một trong hai.
  - [PostCard.jsx:167](src/components/PostCard.jsx#L167): đang sửa thì hiện ô sửa, không thì hiện nội dung bài.
  - [NutCamXuc.jsx:75](src/components/NutCamXuc.jsx#L75): đổi class nút Thích theo `daThich`.

Trước Buổi 10, chuyển màn hình cũng là conditional rendering theo state `manHinh`. Từ Buổi 10, việc chọn trang do `<Routes>` làm ([App.jsx:477-552](src/App.jsx#L477-L552)): URL khớp `path` của Route nào thì vẽ `element` của Route đó.

### 3.10. Danh sách và `key`

Dùng `map()` để biến mảng dữ liệu thành mảng giao diện. Mỗi phần tử cần một `key` **duy nhất và ổn định** (thường là `id`), để khi thêm, xóa hay sắp xếp, React biết thẻ nào ứng với dữ liệu nào. Ví dụ [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38): `key={post.id}`.

Khi đổi sắp xếp sang "Nhiều lượt thích", các `PostCard` đổi chỗ nhưng mỗi thẻ vẫn giữ đúng state riêng (đang mở bình luận...) nhờ `key={post.id}`. Nếu dùng chỉ số (index) làm key thì state sẽ bị gán nhầm sang bài khác.

Các chỗ khác có `key`: [KhungBinhLuan.jsx:36](src/components/KhungBinhLuan.jsx#L36), [ThanhTimKiem.jsx:87](src/components/ThanhTimKiem.jsx#L87), [TrangThanhVien.jsx:34](src/components/TrangThanhVien.jsx#L34).

### 3.11. `useEffect`: khi nào dùng, khi nào KHÔNG ⭐

`useEffect` dùng để **đồng bộ với thứ nằm ngoài React**. Cấu trúc gồm 3 phần:

```js
useEffect(() => {
  // 1. Setup: việc cần làm
  return () => { /* 2. Cleanup: dọn dẹp khi component biến mất hoặc trước khi chạy lại */ };
}, [/* 3. Mảng phụ thuộc: chạy lại khi những giá trị này đổi */]);
```

**Các chỗ dự án DÙNG `useEffect` (đúng chỗ):**

| Ở đâu | Đồng bộ với cái gì ngoài React |
|---|---|
| [App.jsx:119-121](src/App.jsx#L119-L121) | Tiêu đề tab trình duyệt (`document.title`) |
| [App.jsx:149-151](src/App.jsx#L149-L151) | Thuộc tính `data-giao-dien` trên thẻ `<html>` (để CSS đổi sáng/tối) |
| [useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30) | `localStorage`: state đổi thì ghi lại |
| [useDongHo.js:11-17](src/tienIch/useDongHo.js#L11-L17) | Hẹn giờ `setInterval`. Cleanup bằng `clearInterval` ở dòng 16 |
| [useBamRaNgoai.js:11-25](src/tienIch/useBamRaNgoai.js#L11-L25) | Sự kiện bấm chuột trên `document`. Cleanup bằng `removeEventListener` ở dòng 24 |
| [NewsFeed.jsx:25-28](src/components/NewsFeed.jsx#L25-L28) | In log setup/cleanup để quan sát mount/unmount (bài buổi 5) |

**Các chỗ dự án KHÔNG dùng `useEffect` (cũng là đúng):**
- **Lọc, sắp xếp bài viết** → tính trực tiếp khi render ([App.jsx:80-91](src/App.jsx#L80-L91)).
- **Bấm Thích, gửi bình luận, chuyển màn hình** → xử lý ngay trong hàm `onClick` / `onSubmit` ([App.jsx:156-345](src/App.jsx#L156-L345)).

**Tại sao phải có cleanup?** Nếu không gỡ hẹn giờ hay gỡ sự kiện khi component biến mất, chúng vẫn chạy ngầm mãi: tốn bộ nhớ và có thể gây lỗi.

### 3.12. `useRef`: móc vào thẻ HTML thật

Xem [ThanhTimKiem.jsx:18](src/components/ThanhTimKiem.jsx#L18): `const khungTimKiem = useRef(null)`, rồi gắn vào thẻ bằng `ref={khungTimKiem}`. Sau đó `khungTimKiem.current` chính là thẻ `<div>` thật trên trang.

Dự án dùng nó để kiểm tra "chỗ vừa bấm có nằm **bên trong** khung không" ([useBamRaNgoai.js:15](src/tienIch/useBamRaNgoai.js#L15): `phanTu.contains(suKien.target)`). Nếu không thì đóng menu.

Khác với state, thay đổi `ref.current` **không** làm giao diện vẽ lại.

**Ví dụ thứ hai: ref truyền qua props.** Trang Đăng bài tạo ref ở [CreatePostPage.jsx:15](src/pages/CreatePostPage.jsx#L15) rồi truyền xuống `KhungDangBai` với tên `thamChieuONhap` ([CreatePostPage.jsx:49](src/pages/CreatePostPage.jsx#L49)). `KhungDangBai` gắn nó vào ô nhập ở [KhungDangBai.jsx:107](src/components/KhungDangBai.jsx#L107). Nhờ vậy vừa mở trang `/create`, `useEffect` gọi được `oNhap.current.focus()` để đưa con trỏ chuột vào ô nhập ([CreatePostPage.jsx:18-20](src/pages/CreatePostPage.jsx#L18-L20)).

### 3.13. Custom Hook: tự đóng gói logic để dùng lại

Khi một đoạn logic có dùng hook (useState, useEffect...) được lặp lại ở nhiều nơi, ta gom nó thành **một hàm tên bắt đầu bằng `use`**. Ví dụ:

- `useBamRaNgoai` được dùng lại ở **3 chỗ**:
  - Ô gợi ý tìm kiếm: [ThanhTimKiem.jsx:19](src/components/ThanhTimKiem.jsx#L19)
  - Menu header: [DauTrang.jsx:38](src/components/DauTrang.jsx#L38)
  - Menu "⋯": [MenuTuyChon.jsx:13](src/components/MenuTuyChon.jsx#L13)
- `useLuuTru` được dùng **2 lần**: [App.jsx:38](src/App.jsx#L38) cho `posts` và [App.jsx:40](src/App.jsx#L40) cho `giaoDien` (chủ đề đang chọn), cùng nhiều chỗ khác của Buổi 9 (tài khoản, theo dõi, nhà).
- `useDongHo` được dùng ở [App.jsx:71](src/App.jsx#L71).

Tên bắt buộc bắt đầu bằng `use` để React (và ESLint) biết đây là hook, và kiểm tra luật của hook (chỉ gọi ở cấp cao nhất của component, không gọi trong `if` hay vòng lặp).

### 3.14. Lazy initializer: giá trị ban đầu tính một lần

Xem [useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20): `useState(() => { ...đọc localStorage... })`. Khi truyền **một hàm** vào `useState`, React chỉ chạy hàm đó **ở lần render đầu tiên**. Nhờ vậy không phải đọc localStorage lại mỗi lần render.

### 3.15. Rest / Spread props: gom và chuyển tiếp props

Có ba bước:

1. [App.jsx:411-424](src/App.jsx#L411-L424): `App` gom các props mà mọi `PostCard` đều cần vào một object `hanhDongBaiViet`.
2. [App.jsx:439](src/App.jsx#L439): rải ra bằng `...hanhDongBaiViet` (spread) vào object `thamSoBangTin`, rồi [HomePage.jsx:60](src/pages/HomePage.jsx#L60) rải tiếp `{...thamSoBangTin}` thành từng props riêng của `NewsFeed`.
3. [NewsFeed.jsx:23](src/components/NewsFeed.jsx#L23): `...hanhDongBaiViet` (rest), tức là "gom tất cả props còn lại vào một object". Sau đó [NewsFeed.jsx:102](src/components/NewsFeed.jsx#L102) chuyển tiếp xuống `DanhSachBaiViet`, và [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38) chuyển tiếp xuống `PostCard`.

Cách này giúp không phải viết lại 6 props ở mỗi tầng. `TrangCaNhan` cũng làm y như vậy ([TrangCaNhan.jsx:19](src/components/TrangCaNhan.jsx#L19), [TrangCaNhan.jsx:168](src/components/TrangCaNhan.jsx#L168)).

> Truyền props qua nhiều tầng như vậy gọi là **prop drilling**. Khi dự án lớn hơn có thể thay bằng **React Context**. Dự án này chưa cần.

---

## Phần 4. Từng chức năng chạy như thế nào

### 🔍 Tìm kiếm (phần 2)
1. Người dùng gõ vào ô → [ThanhTimKiem.jsx:25-28](src/components/ThanhTimKiem.jsx#L25-L28) gọi `khiDoiTuKhoa(chữ vừa gõ)`.
2. Hàm đó chính là `xuLyDoiTuKhoa` của `App` ([App.jsx:338-345](src/App.jsx#L338-L345)) → `setTuKhoaTimKiem(...)`, đồng thời chuyển về bảng tin và hiện bảng tin nếu đang ẩn.
3. `App` render lại → `locBaiViet(posts, tuKhoaTimKiem)` ([App.jsx:88](src/App.jsx#L88)) tính ra danh sách mới → truyền xuống `NewsFeed`.
4. `locBaiViet` ([xuLyChuoi.js:24-44](src/tienIch/xuLyChuoi.js#L24-L44)) gọi `boDauTiengViet` ([xuLyChuoi.js:10-18](src/tienIch/xuLyChuoi.js#L10-L18)) để tìm không cần gõ dấu. `normalize("NFD")` tách "ọ" thành "o" + dấu, rồi xóa phần dấu; "đ" đổi riêng thành "d".
5. Gõ bắt đầu bằng `@` thì chỉ tìm theo username ([xuLyChuoi.js:31-35](src/tienIch/xuLyChuoi.js#L31-L35)).
6. `ToSangTuKhoa` ([ToSangTuKhoa.jsx:8-42](src/components/ToSangTuKhoa.jsx#L8-L42)) tìm vị trí từ khóa trong bản không dấu, rồi bọc đúng đoạn đó của bản gốc trong thẻ `<mark>` (tô vàng) ở dòng 31.
7. Ô gợi ý hiện tối đa 5 người dùng ([xuLyChuoi.js:67](src/tienIch/xuLyChuoi.js#L67)). Bấm vào một người → [ThanhTimKiem.jsx:30-34](src/components/ThanhTimKiem.jsx#L30-L34) mở trang cá nhân người đó.

### 📌 Header (phần 1)
- Thanh công cụ dùng CSS `position: sticky; top: 0` ([index.css:756-757](src/index.css#L756-L757)) nên dính trên cùng khi cuộn.
- Thông báo và menu tài khoản dùng **một state** `menuDangMo` ([DauTrang.jsx:34](src/components/DauTrang.jsx#L34)) nhận giá trị `null`, `"thongBao"` hoặc `"taiKhoan"`, thay vì hai biến true/false. Nhờ vậy chắc chắn chỉ một menu mở tại một thời điểm. Hàm bật/tắt ở [DauTrang.jsx:44-49](src/components/DauTrang.jsx#L44-L49).
- Bấm ra ngoài thì đóng menu nhờ `useBamRaNgoai` ([DauTrang.jsx:38](src/components/DauTrang.jsx#L38)).

### 👍 Thích dạng bật / tắt
Từ Buổi 9, bài viết lưu `camXucCua` (tài khoản nào chọn cảm xúc gì, [posts.js:30](src/data/posts.js#L30)). `App` tự tính ra `daThich` cho tài khoản đang đăng nhập ([taiKhoan.js:10-19](src/tienIch/taiKhoan.js#L10-L19)). Hàm `handleLike` ([App.jsx:156-162](src/App.jsx#L156-L162)) xem mình đã thích chưa: rồi thì bỏ (`null`), chưa thì thêm cảm xúc `"thich"`; hàm `doiCamXuc` ([camXuc.js:38-63](src/tienIch/camXuc.js#L38-L63)) trừ hoặc cộng 1 like. Nút đổi chữ và đổi màu dựa vào `daThich` ([NutCamXuc.jsx:73-92](src/components/NutCamXuc.jsx#L73-L92)). Rê chuột vào nút thì chọn được cảm xúc khác, xem [Phần 8](#phần-8-chức-năng-mạng-xã-hội-cảm-xúc-ảnh-lưu-bài-theo-dõi-trả-lời-bình-luận).

### 💬 Bình luận
1. Bấm "💬 Bình luận" để mở hoặc đóng ([PostCard.jsx:238](src/components/PostCard.jsx#L238)).
2. Gõ chữ: ô nhập là component riêng `ONhapBinhLuan`, giữ chữ đang gõ trong state `noiDung` ([ONhapBinhLuan.jsx:11](src/components/ONhapBinhLuan.jsx#L11)).
3. Khi gửi, `preventDefault()` chặn form tải lại trang ([ONhapBinhLuan.jsx:15](src/components/ONhapBinhLuan.jsx#L15)), rồi gọi `khiGui(...)` ([ONhapBinhLuan.jsx:17](src/components/ONhapBinhLuan.jsx#L17)).
4. Callback đi ngược lên:
   - [KhungBinhLuan.jsx:58](src/components/KhungBinhLuan.jsx#L58): `KhungBinhLuan` nhận chữ, gọi tiếp `khiGuiBinhLuan(noiDung, null)` (`null` = bình luận mới, không phải trả lời).
   - [PostCard.jsx:269](src/components/PostCard.jsx#L269): `PostCard` gắn thêm `post.id`.
   - [App.jsx:269-295](src/App.jsx#L269-L295): `App.xuLyBinhLuan` tạo bình luận mới và thêm vào mảng `binhLuan` (bản sao mới).

### ✏️ Sửa / 🗑️ Xóa bài của mình
- Kiểm tra bài của mình: [PostCard.jsx:50](src/components/PostCard.jsx#L50). Chỉ khi đúng mới hiện nút "⋯" ([PostCard.jsx:164](src/components/PostCard.jsx#L164)).
- **Sửa:**
  1. [PostCard.jsx:67-70](src/components/PostCard.jsx#L67-L70): bật chế độ sửa.
  2. [PostCard.jsx:167-186](src/components/PostCard.jsx#L167-L186): hiện ô sửa.
  3. [PostCard.jsx:72-78](src/components/PostCard.jsx#L72-L78): lưu, gọi `onSua`.
  4. [App.jsx:316-320](src/App.jsx#L316-L320): `App` cập nhật nội dung và gắn `daChinhSua: true`, nên bài hiện chữ "Đã chỉnh sửa" ([PostCard.jsx:154](src/components/PostCard.jsx#L154)).
- **Xóa:** [PostCard.jsx:80-84](src/components/PostCard.jsx#L80-L84) hỏi `window.confirm` trước, rồi gọi `onXoa(id)` → [App.jsx:322-324](src/App.jsx#L322-L324) dùng `filter` bỏ bài đó.

### 🕒 Thời gian "5 phút trước"
- Mỗi bài lưu `thoiGianDang` dạng số mili giây ([posts.js:165](src/data/posts.js#L165)).
- `thoiGianTuongDoi` ([thoiGian.js:18-28](src/tienIch/thoiGian.js#L18-L28)) lấy giờ hiện tại trừ đi giờ đăng → "Vừa xong", "x phút trước", "x giờ trước", "Hôm qua"...
- `useDongHo` ([useDongHo.js:8-20](src/tienIch/useDongHo.js#L8-L20)) cập nhật `bayGio` mỗi 60 giây → `App` render lại → chữ tự đổi mà không cần F5.
- Hiển thị ở [PostCard.jsx:121-123](src/components/PostCard.jsx#L121-L123). Rê chuột vào để xem ngày giờ đầy đủ (thuộc tính `title`).

### ✏️ Đăng bài viết
1. **Gõ nội dung:** `KhungDangBai` giữ chữ đang gõ trong state cục bộ `noiDung` ([KhungDangBai.jsx:24](src/components/KhungDangBai.jsx#L24)). Ô nhập là controlled input ([KhungDangBai.jsx:108-109](src/components/KhungDangBai.jsx#L108-L109)). Có bộ đếm ký tự tối đa 500 ký tự.
2. **Validation (ô trống thì báo lỗi):** `coTheDang` là dữ liệu dẫn xuất ([KhungDangBai.jsx:38](src/components/KhungDangBai.jsx#L38)). Bấm Đăng khi ô trống thì [KhungDangBai.jsx:46-49](src/components/KhungDangBai.jsx#L46-L49) gọi `setLoi("⚠️ Vui lòng nhập nội dung hoặc chọn ảnh.")` rồi `return` (dừng, không đăng). Dòng lỗi chỉ hiện khi có lỗi: `{loi && <p>...}` ([KhungDangBai.jsx:148](src/components/KhungDangBai.jsx#L148)). Gõ lại thì `xuLyNhap` xóa lỗi ([KhungDangBai.jsx:85-88](src/components/KhungDangBai.jsx#L85-L88)).
3. **Bấm "📤 Đăng bài" hoặc Ctrl + Enter:** `xuLyDang` ([KhungDangBai.jsx:42-59](src/components/KhungDangBai.jsx#L42-L59)) chặn form tải lại trang, gọi callback `khiDangBai(noiDung, chuDe, anh, viTri)` báo lên App (kèm chủ đề chọn ở [KhungDangBai.jsx:180-189](src/components/KhungDangBai.jsx#L180-L189)), rồi xóa trắng ô nhập.
4. **App tạo bài viết mới** trong `xuLyDangBai` ([App.jsx:206-243](src/App.jsx#L206-L243)):
   - Lấy tên, tên đăng nhập, ảnh từ `nguoiDungHienTai` (tài khoản **đang đăng nhập**, Buổi 9 đổi được).
   - `id` và `thoiGianDang` dùng `Date.now()` (số mili giây hiện tại, không bao giờ trùng).
   - `likes: 0`, `demCamXuc: {}`, `camXucCua: {}`, `nguoiLuu: []`, `binhLuan: []`, và `viTri` nếu có ghim vị trí (Buổi 9).
5. **Thêm vào đầu danh sách** bằng mảng mới: `setPosts(prev => [baiVietMoi, ...prev])` ([App.jsx:234](src/App.jsx#L234)). Đây là cập nhật bất biến: không dùng `push` vì `push` sửa mảng cũ.
6. **Bỏ tìm kiếm và bộ lọc** ([App.jsx:237-241](src/App.jsx#L237-L241)) để chắc chắn thấy ngay bài vừa đăng ở đầu bảng tin.
7. Bài mới **tự lưu vào localStorage** (nhờ `useLuuTru`), có nút "⋯" để sửa/xóa vì là bài của mình, và thời gian hiện "Vừa xong".

**Nút "✏️ Đăng bài" ở menu trái** ([LeftSidebar.jsx:68](src/components/LeftSidebar.jsx#L68)) từ Buổi 10 là `NavLink to="/create"`: bấm là sang trang Đăng bài riêng, và trang này tự đưa con trỏ vào ô nhập bằng `useRef` + `useEffect` ([CreatePostPage.jsx:18-20](src/pages/CreatePostPage.jsx#L18-L20)).

### #️⃣ Hashtag: luồng đi từ A đến Z

**Chức năng:** trong bài viết có `#react` thì chữ đó tự thành màu xanh và bấm được. Bấm vào thì bảng tin chỉ còn các bài có `#react`. Bên phải có ô "🔥 Hashtag nổi bật" xếp hạng 5 hashtag có nhiều bài nhất, và bấm vào đó cũng lọc như vậy.

**Ý tưởng chính:** bấm hashtag **coi như gõ "#react" vào ô tìm kiếm**. Vì vậy mình **tái sử dụng** toàn bộ chức năng tìm kiếm đã có, không phải viết thêm bộ lọc mới.

#### Bản đồ file: hashtag nằm ở đâu, file nào chứa gì

| Thứ tự | File | Chứa gì | Dòng |
|---|---|---|---|
| 1. Dữ liệu | `data/posts.js` | Hashtag chỉ là **chữ** trong `content`, không có trường riêng | [posts.js:26](src/data/posts.js#L26), [65](src/data/posts.js#L65), [96](src/data/posts.js#L96), [110](src/data/posts.js#L110), [134](src/data/posts.js#L134), [150](src/data/posts.js#L150), [167](src/data/posts.js#L167) |
| 2. Công cụ (hàm thuần) | `tienIch/hashtag.js` | Regex nhận ra hashtag, `layHashtag`, `demHashtag` | [hashtag.js:16-49](src/tienIch/hashtag.js#L16-L49) |
| 3. Nơi giữ state + hàm xử lý | `App.jsx` | Import `demHashtag`, tính `hashtagNoiBat`, hàm `xuLyBamHashtag`, truyền props | [App.jsx:24](src/App.jsx#L24), [92](src/App.jsx#L92), [334-340](src/App.jsx#L334-L340), [405](src/App.jsx#L405), [537-539](src/App.jsx#L537-L539) |
| 4. Trạm trung chuyển | `NewsFeed.jsx`, `DanhSachBaiViet.jsx` | Không xử lý gì, chỉ chuyển `onBamHashtag` xuống bằng `...hanhDongBaiViet` | [NewsFeed.jsx:23](src/components/NewsFeed.jsx#L23), [102](src/components/NewsFeed.jsx#L102), [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38) |
| 5. Thẻ bài viết | `PostCard.jsx` | Nhận `onBamHashtag`, đưa tiếp cho `NoiDungBaiViet` | [PostCard.jsx:25](src/components/PostCard.jsx#L25), [188-192](src/components/PostCard.jsx#L188-L192) |
| 6. Biến chữ thành nút | `NoiDungBaiViet.jsx` | `split` tách hashtag, vẽ `<button>`, `onClick` gọi callback | [NoiDungBaiViet.jsx:14-31](src/components/NoiDungBaiViet.jsx#L14-L31) |
| 7. Ô xếp hạng | `RightSidebar.jsx` | Vẽ top 5, tô màu cái đang chọn, bấm thì gọi callback | [RightSidebar.jsx:107-134](src/components/RightSidebar.jsx#L107-L134) |
| 8. Lọc bài (dùng lại) | `tienIch/xuLyChuoi.js` | `locBaiViet` tìm "#react" trong `content`, không viết riêng cho hashtag | [xuLyChuoi.js:42](src/tienIch/xuLyChuoi.js#L42) |
| 9. Gợi ý cho người dùng | `KhungDangBai.jsx` | Dòng chữ "Gõ #chủđề để gắn hashtag" | [KhungDangBai.jsx:190](src/components/KhungDangBai.jsx#L190) |
| 10. Màu sắc | `index.css` | `.hashtag`, `.muc-hashtag`, `.dang-chon`, `.thu-hang` | [index.css:1703-1786](src/index.css#L1703-L1786) |

#### Sơ đồ cây component (ai truyền gì cho ai)

```
App  (giữ state: posts, tuKhoaTimKiem, boLoc  — dòng 23, 29, 31)
 │   (tự tính: hashtagNoiBat = demHashtag(posts) — dòng 51)
 │   (hàm: xuLyBamHashtag — dòng 160)
 │
 ├── NewsFeed            nhận {...hanhDongBaiViet} (có onBamHashtag)   App.jsx:244
 │    └── DanhSachBaiViet   chuyển tiếp {...hanhDongBaiViet}            NewsFeed.jsx:102
 │         └── PostCard     nhận onBamHashtag                          PostCard.jsx:17
 │              └── NoiDungBaiViet   nhận khiBamHashtag={onBamHashtag} PostCard.jsx:166
 │                   └── <button className="hashtag" onClick=...>      NoiDungBaiViet.jsx:20-28
 │
 ├── TrangCaNhan         cũng nhận {...hanhDongBaiViet}                App.jsx:260
 │    └── PostCard → NoiDungBaiViet  (giống trên)
 │
 └── RightSidebar        nhận hashtagNoiBat, tuKhoaTimKiem, khiBamHashtag   App.jsx:264-268
      └── <button className="muc-hashtag" onClick=...>                RightSidebar.jsx:86-97
```

Mũi tên đi **xuống** là **props** (dữ liệu và hàm). Khi bấm, dữ liệu đi **ngược lên** bằng cách con **gọi hàm** mà cha đã truyền.

#### Bước 1: Dữ liệu (chỗ hashtag được viết ra)
Hashtag chỉ là chữ nằm trong `content` của bài viết, ví dụ [posts.js:26](src/data/posts.js#L26): `"Hôm nay bắt đầu học React! #react #hocreact"`. **Không cần thêm trường mới** vào object bài viết. Bài đăng mới cũng vậy: gõ `#chủđề` vào ô đăng bài là xong (gợi ý ở [KhungDangBai.jsx:190](src/components/KhungDangBai.jsx#L190)).

#### Bước 2: Nhận ra hashtag trong chữ (hàm thuần, không phải React)
- [hashtag.js:16](src/tienIch/hashtag.js#L16) `MAU_HASHTAG = /#[\p{L}\p{M}\p{N}_]+/gu`: regex nghĩa là "dấu `#`, sau đó là 1 hoặc nhiều chữ cái / số / gạch dưới". `\p{L}` hiểu cả chữ có dấu như "giáng".
- [hashtag.js:22](src/tienIch/hashtag.js#L22) `TACH_HASHTAG`: cùng mẫu nhưng có ngoặc `( )`. Nhờ ngoặc mà `split()` **giữ lại** hashtag trong kết quả.
- [hashtag.js:26-29](src/tienIch/hashtag.js#L26-L29) `layHashtag`: `match` lấy hết hashtag (không có thì `match` trả `null`, nên `?? []` đổi thành mảng rỗng), rồi `map` đổi chữ thường.

#### Bước 3: Vẽ hashtag thành nút bấm (component `NoiDungBaiViet`)
- [PostCard.jsx:188-192](src/components/PostCard.jsx#L188-L192): `PostCard` không tự vẽ nội dung nữa mà giao cho con `NoiDungBaiViet`, truyền 3 props: `noiDung`, `tuKhoa` (để tô vàng), và **hàm** `khiBamHashtag={onBamHashtag}`.
- [NoiDungBaiViet.jsx:14](src/components/NoiDungBaiViet.jsx#L14): `noiDung.split(TACH_HASHTAG)` cắt `"Học #react vui"` thành `["Học ", "#react", " vui"]`. **Vị trí lẻ (1, 3, 5…) luôn là hashtag.**
- [NoiDungBaiViet.jsx:18-31](src/components/NoiDungBaiViet.jsx#L18-L31): `map` qua từng đoạn. Đoạn lẻ (`viTri % 2 === 1`) thì vẽ `<button className="hashtag">`, đoạn chẵn thì vẽ chữ thường. Đây là **conditional rendering** (toán tử `? :`) bên trong **`map` + `key`**.

#### Bước 4: Bấm hashtag trong bài viết → con báo lên cha (callback đi ngược lên)
1. [NoiDungBaiViet.jsx:24](src/components/NoiDungBaiViet.jsx#L24): `onClick={() => khiBamHashtag(doan.toLowerCase())}`. Con **gọi hàm của cha**, gửi kèm dữ liệu `"#react"`.
2. `khiBamHashtag` chính là `onBamHashtag` mà `PostCard` nhận ([PostCard.jsx:25](src/components/PostCard.jsx#L25)) và chuyển tiếp xuống ([PostCard.jsx:191](src/components/PostCard.jsx#L191)).
3. `onBamHashtag` lại chính là `xuLyBamHashtag` của App, được gói trong object `hanhDongBaiViet` ([App.jsx:420](src/App.jsx#L420)), rồi đi qua `NewsFeed` bằng **rest/spread props** ([App.jsx:439](src/App.jsx#L439) → [HomePage.jsx:60](src/pages/HomePage.jsx#L60) → [NewsFeed.jsx:23](src/components/NewsFeed.jsx#L23) → [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38)).
4. Kết quả: bấm ở tận cháu chắt `NoiDungBaiViet` nhưng **hàm chạy là của `App`**. Đây là cách **con đưa dữ liệu lại cho cha**.

> 💡 Một hàm đi qua 5 tầng và đổi 2 lần tên: `xuLyBamHashtag` (App) → `onBamHashtag` (NewsFeed, DanhSachBaiViet, PostCard) → `khiBamHashtag` (NoiDungBaiViet). Tên prop do **người nhận** tự đặt, còn **giá trị bên trong vẫn là cùng một hàm**.

#### Bước 5: App xử lý (state đổi ở cha)
[App.jsx:349-354](src/App.jsx#L349-L354):
```js
function xuLyBamHashtag(hashtag) {
  xuLyDoiTuKhoa(hashtag);   // dòng 161: tái sử dụng hàm tìm kiếm có sẵn
  setBoLoc("tatCa");         // dòng 162: bỏ bộ lọc "Đã thích"/"Bài của tôi" để không sót bài
  setChuDeDangChon(TAT_CA_CHU_DE); // dòng 163: bỏ lọc chủ đề (Buổi 7)
  window.scrollTo({ top: 0, behavior: "smooth" }); // dòng 164: cuộn lên đầu trang
}
```
`xuLyDoiTuKhoa` ([App.jsx:338-345](src/App.jsx#L338-L345)) làm 3 việc: `setTuKhoaTimKiem("#react")`, `setShowFeed(true)` (bảng tin đang ẩn thì hiện lại), đang ở trang khác thì `navigate("/")` về trang chủ (Buổi 10; trước đây là `setManHinh(...)`).

#### Bước 6: State đổi → React vẽ lại → mọi nơi tự cập nhật (**Lifting State Up**)
Chỉ **một** state `tuKhoaTimKiem` ([App.jsx:51](src/App.jsx#L51)) đổi, nhưng 4 chỗ cùng đổi theo vì đều nhận nó qua props:
| Chỗ | Nhận `tuKhoaTimKiem` thế nào | Thấy gì |
|---|---|---|
| Ô tìm kiếm trên header | [App.jsx:446](src/App.jsx#L446) | Ô hiện chữ `#react` |
| Danh sách bài | `locBaiViet(posts, tuKhoaTimKiem)` [App.jsx:88](src/App.jsx#L88), lọc theo nội dung ở [xuLyChuoi.js:38-43](src/tienIch/xuLyChuoi.js#L38-L43) | Chỉ còn 3/7 bài |
| Chữ trong bài | `tuKhoa: tuKhoaTimKiem` [App.jsx:429](src/App.jsx#L429) | `#react` được tô vàng |
| Ô Hashtag nổi bật | [App.jsx:557](src/App.jsx#L557) → so sánh ở [RightSidebar.jsx:120](src/components/RightSidebar.jsx#L120) | Dòng `#react` đổi sang màu xanh (`dang-chon`) |

Đây chính là lý do state phải đặt ở `App`: `ThanhTimKiem`, `NewsFeed`, `RightSidebar` là **anh em**, không phải cha con, nên state phải nằm ở **cha chung** là `App`.

#### Bước 7: Ô "🔥 Hashtag nổi bật" (dữ liệu dẫn xuất)
- [App.jsx:92](src/App.jsx#L92): `const hashtagNoiBat = demHashtag(posts);`. **Không phải state**: nó được tính lại mỗi lần render từ `posts`. Vì vậy đăng bài mới có `#react` thì số đếm tự tăng, xóa bài thì tự giảm, không cần `useEffect` hay `setHashtag...` gì cả.
- [hashtag.js:33-49](src/tienIch/hashtag.js#L33-L49) `demHashtag` làm 4 bước:
  1. Dòng 36-43: đi qua từng bài, lấy hashtag của bài, `new Set(...)` để **bỏ trùng** (1 bài ghi `#react` 2 lần vẫn tính 1 bài), rồi cộng vào `bangDem`, ví dụ `{ "#react": 3, "#props": 2 }`.
  2. Dòng 45-46: `Object.entries` đổi object thành mảng `[["#react", 3], ...]`, `map` đổi thành `{ hashtag, soBai }`.
  3. Dòng 47: `sort` theo số bài giảm dần; bằng nhau thì xếp theo ABC (`localeCompare`).
  4. Dòng 48: `slice(0, 5)` lấy 5 cái đầu.
- [App.jsx:554-562](src/App.jsx#L554-L562): App truyền xuống `RightSidebar` 3 props: dữ liệu `hashtagNoiBat`, dữ liệu `tuKhoaTimKiem`, hàm `khiBamHashtag={xuLyBamHashtag}`.
- [RightSidebar.jsx:111-133](src/components/RightSidebar.jsx#L111-L133): chưa có hashtag thì hiện câu nhắc (conditional rendering), có thì `map` ra danh sách. [RightSidebar.jsx:124](src/components/RightSidebar.jsx#L124): `onClick={() => khiBamHashtag(muc.hashtag)}` gọi **đúng hàm** `xuLyBamHashtag` như ở bước 4. **Hai nút khác nhau, cùng một hàm xử lý.**

#### Bảng tóm tắt kỹ thuật từng bước
| Việc | Kỹ thuật | Dòng |
|---|---|---|
| Hashtag nằm trong nội dung, không thêm trường | Dữ liệu tối thiểu | [posts.js:26](src/data/posts.js#L26) |
| Tìm hashtag trong chữ | Regex + `match` / `split` (JavaScript) | [hashtag.js:16-29](src/tienIch/hashtag.js#L16-L29) |
| Đếm top hashtag | Dữ liệu dẫn xuất, hàm thuần | [App.jsx:92](src/App.jsx#L92), [hashtag.js:33-49](src/tienIch/hashtag.js#L33-L49) |
| App đưa hàm xuống con | Props (callback) + rest/spread | [App.jsx:420](src/App.jsx#L420), [App.jsx:558](src/App.jsx#L558) |
| Con bấm → báo lên App | Gọi callback, kèm dữ liệu `"#react"` | [NoiDungBaiViet.jsx:24](src/components/NoiDungBaiViet.jsx#L24), [RightSidebar.jsx:124](src/components/RightSidebar.jsx#L124) |
| App đổi state | `useState` / hàm `set...` | [App.jsx:349-354](src/App.jsx#L349-L354) |
| Nhiều anh em cùng thấy thay đổi | **Lifting State Up** | [App.jsx:51](src/App.jsx#L51) |
| Tô màu hashtag đang chọn | So sánh props → đổi `className` | [RightSidebar.jsx:119-123](src/components/RightSidebar.jsx#L119-L123) |
| Màu sắc | CSS | [index.css:1703-1786](src/index.css#L1703-L1786) |

### 👥 Trang Thành viên và 👤 Trang cá nhân
- Trước Buổi 10, dự án dùng **một state** `manHinh` để chuyển màn hình. **Từ Buổi 10 dùng React Router** (xem [Phần 12](#phần-12-buổi-10-react-router-và-spa-chương-7)), mỗi màn hình có URL riêng:
  - `/`: bảng tin
  - `/thanh-vien`: danh sách thành viên
  - `/trang-ca-nhan`: trang cá nhân của một người (tên người đang xem nằm ở state `tenDangNhapDangXem`, [App.jsx:65](src/App.jsx#L65))
- `<Routes>` hiện đúng trang theo URL ([App.jsx:477-552](src/App.jsx#L477-L552)). Bấm tên một người ở bất kỳ đâu đều gọi `moTrangCaNhan(...)` ([App.jsx:333-336](src/App.jsx#L333-L336)).
- **Danh sách thành viên có file riêng:** [thanhVien.js:8](src/data/thanhVien.js#L8) khai báo 7 thành viên (tên, tên đăng nhập, ảnh, lời giới thiệu). Thành viên **không phụ thuộc vào bài viết**, nên xóa hết bài thì người đó vẫn còn trong danh sách.
- **Thống kê là dữ liệu dẫn xuất:** `layDanhSachNguoiDung(danhSachThanhVien, posts)` ([xuLyChuoi.js:51-64](src/tienIch/xuLyChuoi.js#L51-L64)) đi qua từng thành viên, dùng `filter` lấy bài của người đó, rồi đếm số bài và dùng `reduce` cộng tổng lượt thích. Được gọi ở [App.jsx:80](src/App.jsx#L80).
- `TrangCaNhan` **tái sử dụng** `PostCard` ([TrangCaNhan.jsx:168](src/components/TrangCaNhan.jsx#L168)), nên ở trang cá nhân vẫn thích, bình luận, sửa, xóa được như ở bảng tin.

### 💾 Lưu dữ liệu (localStorage)
- [App.jsx:38](src/App.jsx#L38): `useLuuTru("letters-social:bai-viet-v2", initialPosts)` (Buổi 9 đổi tên khóa thành `-v2` vì cấu trúc bài viết đổi, tránh đọc nhầm dữ liệu kiểu cũ) thay cho `useState(initialPosts)`.
- **Lần đầu tải trang:** [useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20) đọc localStorage. Có dữ liệu thì dùng, không có thì dùng dữ liệu mẫu.
- **Mỗi lần `posts` đổi:** [useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30) ghi lại bằng `JSON.stringify` (localStorage chỉ lưu được chuỗi).
- Nút **"🔄 Khôi phục dữ liệu mẫu"** gọi [App.jsx:326-330](src/App.jsx#L326-L330).
- **Xem bằng F12:** tab **Application** → **Local storage** → chọn địa chỉ trang → xem 2 dòng `letters-social:bai-viet` và `letters-social:che-do-toi`.

### 🗂️ Lọc và sắp xếp
- State `boLoc` và `kieuSapXep` nằm ở `App` ([App.jsx:52-53](src/App.jsx#L52-L53)).
- **Vì sao để ở `App` mà không để trong `NewsFeed`?** Vì nút "Ẩn bảng tin" làm `NewsFeed` bị **unmount** (gỡ khỏi trang), và state bên trong nó sẽ mất theo. Để ở `App` thì ẩn rồi hiện lại vẫn giữ lựa chọn cũ (liên hệ câu 4 buổi 5).
- Thứ tự xử lý: tìm kiếm → chủ đề → lọc → sắp xếp ([App.jsx:88-91](src/App.jsx#L88-L91)). Hàm sắp xếp ở [xuLyBaiViet.js:25-36](src/tienIch/xuLyBaiViet.js#L25-L36), hàm lọc ở [xuLyBaiViet.js:39-54](src/tienIch/xuLyBaiViet.js#L39-L54).

### 🎨 Giao diện theo chủ đề: Giáng Sinh 🎄 / Tết 🧧 / Tối 🌙
- **Dữ liệu chủ đề** nằm riêng ở [giaoDien.js:8-37](src/data/giaoDien.js#L8-L37): mảng `CAC_GIAO_DIEN`, mỗi chủ đề là 1 object (`ma`, `bieuTuong`, `ten`, `nhanDauTrang`, `kyHieuRoi`, `kyHieuThe`, `loiChuc`). Muốn thêm chủ đề mới chỉ cần thêm 1 object, **không phải sửa component**.
- `layGiaoDien(ma)` ([giaoDien.js:42](src/data/giaoDien.js#L42)) tìm chủ đề theo mã, không thấy thì trả chủ đề đầu (an toàn khi localStorage có giá trị lạ). `giaoDienKeTiep(ma)` ([giaoDien.js:47](src/data/giaoDien.js#L47)) trả chủ đề kế tiếp, dùng `% length` để quay vòng noel → tet → toi → noel.
- State `giaoDien` ([App.jsx:40](src/App.jsx#L40), lưu localStorage nên F5 vẫn giữ) → **dữ liệu suy ra** `thongTinGiaoDien` ([App.jsx:84](src/App.jsx#L84)) → `useEffect` gắn `data-giao-dien="noel" | "tet" | "toi"` lên thẻ `<html>` ([App.jsx:149-151](src/App.jsx#L149-L151)).
- Đổi chủ đề có 2 cách: bấm nút tròn trên header (quay vòng, [DauTrang.jsx:97](src/components/DauTrang.jsx#L97)) hoặc chọn trong menu tài khoản (mục "Giao diện", [DauTrang.jsx:166-172](src/components/DauTrang.jsx#L166-L172)). Trên điện thoại là nút cuối của thanh dưới ([ThanhDieuHuongDuoi.jsx:49](src/components/ThanhDieuHuongDuoi.jsx#L49)).
- Chủ đề đổi luôn **nội dung**, không chỉ màu: ký hiệu rơi ❄ hoặc 🌸🌼 ([App.jsx:584](src/App.jsx#L584)), góc bài viết ([App.jsx:422](src/App.jsx#L422)), lời chúc ở footer ([App.jsx:566](src/App.jsx#L566)), banner Tết có đèn lồng ở sidebar phải ([RightSidebar.jsx:73](src/components/RightSidebar.jsx#L73)).
- CSS dùng **biến CSS**: màu gốc ở [index.css:9-15](src/index.css#L9-L15), chế độ tối ở [index.css:1493](src/index.css#L1493), Tết (đỏ + vàng) ở [index.css:2711](src/index.css#L2711). Mỗi chủ đề chỉ đổi giá trị các biến, chỗ nào dùng biến tự đổi màu theo.
- **Năm 2027 là năm Đinh Mùi (con Dê 🐐)**, mùng 1 Tết là Thứ Bảy 06/02/2027, có trong danh sách sự kiện ([RightSidebar.jsx:55](src/components/RightSidebar.jsx#L55)).

### 📱 Responsive cho điện thoại
Phần này **chỉ dùng CSS** ([index.css:1408-1486](src/index.css#L1408-L1486)), không cần JavaScript:
- Ẩn hai sidebar và menu trên header.
- Hiện `ThanhDieuHuongDuoi` cố định ở đáy màn hình (`position: fixed; bottom: 0`).
- Chừa khoảng trống phía dưới để thanh này không che nội dung.

Component thanh dưới ở [ThanhDieuHuongDuoi.jsx:10](src/components/ThanhDieuHuongDuoi.jsx#L10): danh sách nút là một mảng, và các nút được tạo bằng `map()`.

---

## Phần 5. Câu hỏi vấn đáp thường gặp và cách trả lời

**❓ Props và State khác nhau thế nào?**
Props là dữ liệu cha truyền cho con, con chỉ được đọc ([PostCard.jsx:25](src/components/PostCard.jsx#L25)). State là dữ liệu riêng của component, thay đổi bằng hàm `set...` và mỗi lần đổi thì giao diện vẽ lại ([PostCard.jsx:42](src/components/PostCard.jsx#L42)).

**❓ Lifting State Up là gì? Cho ví dụ trong dự án.**
Là đưa state lên component cha chung khi nhiều component con cần dùng chung. Ví dụ: `tuKhoaTimKiem` đặt ở `App` ([App.jsx:51](src/App.jsx#L51)) vì `ThanhTimKiem` cần để nhập còn `NewsFeed` cần để hiển thị kết quả, mà hai component này không phải cha con với nhau.

**❓ Con muốn thay đổi dữ liệu của cha thì làm sao?**
Cha truyền xuống một hàm (callback) qua props. Con gọi hàm đó, kèm dữ liệu cần thiết. Ví dụ `PostCard` gọi `onLike(post.id)` ([PostCard.jsx:259](src/components/PostCard.jsx#L259)), thực chất là chạy `handleLike` của `App` ([App.jsx:156](src/App.jsx#L156)).

**❓ Tại sao danh sách bài viết đã lọc không phải là state?**
Vì nó tính được từ `posts` và `tuKhoaTimKiem` ([App.jsx:80-91](src/App.jsx#L80-L91)). Lưu thêm state thì phải tự đồng bộ hai bản dữ liệu, rất dễ sai lệch. Tính trực tiếp khi render thì luôn đúng.

**❓ Tại sao phải viết `{ ...post, likes: ... }` mà không sửa thẳng `post.likes++`?**
Vì React so sánh tham chiếu: object cũ bị sửa vẫn là object cũ, React không nhận ra thay đổi nên không render lại. Phải tạo object mới ([camXuc.js:43](src/tienIch/camXuc.js#L43) sao chép `demCamXuc` trước khi sửa, [camXuc.js:56-62](src/tienIch/camXuc.js#L56-L62) trả về object mới).

**❓ Tại sao phải `[...danhSach].sort()` mà không `danhSach.sort()`?**
Vì `sort()` sửa luôn mảng gốc, mà mảng gốc là state. Không được sửa state trực tiếp, nên phải sao chép trước ([xuLyBaiViet.js:26](src/tienIch/xuLyBaiViet.js#L26)).

**❓ `useEffect` dùng khi nào? Chỗ nào trong dự án không cần `useEffect`?**
Dùng để đồng bộ với thứ ngoài React: tiêu đề tab ([App.jsx:119](src/App.jsx#L119)), localStorage ([useLuuTru.js:24](src/tienIch/useLuuTru.js#L24)), hẹn giờ ([useDongHo.js:11](src/tienIch/useDongHo.js#L11)), sự kiện trên `document` ([useBamRaNgoai.js:11](src/tienIch/useBamRaNgoai.js#L11)). Không cần cho việc tính toán dữ liệu (lọc, sắp xếp) hay xử lý click; những việc đó làm trong lúc render hoặc trong event handler.

**❓ Cleanup trong `useEffect` để làm gì? Cho ví dụ.**
Để dọn dẹp khi component bị gỡ, tránh chạy ngầm và rò rỉ bộ nhớ. Ví dụ `clearInterval` ([useDongHo.js:16](src/tienIch/useDongHo.js#L16)), `removeEventListener` ([useBamRaNgoai.js:24](src/tienIch/useBamRaNgoai.js#L24)).

**❓ Custom hook là gì? Dự án có những hook nào?**
Là hàm tự viết, tên bắt đầu bằng `use`, bên trong dùng các hook của React, để đóng gói logic dùng lại nhiều nơi. Dự án có `useLuuTru` ([useLuuTru.js:10](src/tienIch/useLuuTru.js#L10)), `useDongHo` ([useDongHo.js:8](src/tienIch/useDongHo.js#L8)), `useBamRaNgoai` ([useBamRaNgoai.js:10](src/tienIch/useBamRaNgoai.js#L10)).

**❓ `useRef` khác `useState` thế nào?**
Cả hai đều giữ giá trị giữa các lần render. Nhưng đổi state thì giao diện vẽ lại, còn đổi ref thì không. Dự án dùng ref để nắm thẻ HTML thật ([ThanhTimKiem.jsx:18](src/components/ThanhTimKiem.jsx#L18)), nhằm kiểm tra có bấm ra ngoài menu hay không.

**❓ Tại sao cần `key` khi dùng `map()`?**
Để React nhận ra phần tử nào là phần tử nào khi danh sách thay đổi (thêm, xóa, sắp xếp lại), nhờ đó giữ đúng state cho từng thẻ ([DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38)). Key nên là `id` duy nhất, không nên dùng index.

**❓ Chuyển trang không dùng react-router thì làm thế nào?**
Trước Buổi 10: dùng một state `manHinh` ở `App` để ghi nhớ đang xem màn hình nào, rồi dùng conditional rendering để hiện component tương ứng. Nhược điểm là không có đường dẫn URL riêng cho từng trang, nên không bấm nút Back của trình duyệt được. **Từ Buổi 10 đã chuyển sang React Router** ([App.jsx:477-552](src/App.jsx#L477-L552)), nên đã có URL riêng và Back / Forward chạy đúng.

**❓ Tại sao F5 không mất dữ liệu?**
Vì `useLuuTru` lưu `posts` vào localStorage mỗi khi nó thay đổi ([useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30)), và lần tải trang sau thì đọc lại từ localStorage làm giá trị ban đầu ([useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20)).

**❓ Vì sao xóa hết bài viết mà người đó vẫn còn trong danh sách thành viên?**
Vì danh sách thành viên nằm ở file riêng [thanhVien.js:8](src/data/thanhVien.js#L8), không tính ra từ bài viết. Chỉ có phần thống kê (số bài, lượt thích) là tính từ bài viết ([xuLyChuoi.js:51-64](src/tienIch/xuLyChuoi.js#L51-L64)), nên xóa hết bài thì người đó vẫn còn, chỉ là 0 bài viết.

**❓ Đăng bài chạy thế nào?**
`KhungDangBai` giữ chữ đang gõ trong state cục bộ. Khi bấm Đăng, nó gọi callback `khiDangBai` báo lên `App`. `App` tạo object bài viết mới rồi gọi `setPosts(prev => [baiVietMoi, ...prev])` để thêm vào đầu danh sách bằng một mảng mới ([App.jsx:206-243](src/App.jsx#L206-L243)).

**❓ Sao không dùng `posts.push(baiVietMoi)`?**
Vì `push` sửa trực tiếp mảng cũ (state), React không nhận ra thay đổi. Phải tạo mảng mới bằng spread `[baiVietMoi, ...prev]`.

**❓ Controlled input là gì?**
Là ô nhập có `value` lấy từ state và `onChange` cập nhật state ([ONhapBinhLuan.jsx:25-26](src/components/ONhapBinhLuan.jsx#L25-L26)). Nhờ đó React kiểm soát hoàn toàn nội dung ô nhập, ví dụ muốn xóa trắng chỉ cần set state về chuỗi rỗng.

**❓ Bấm hashtag thì chạy thế nào? Dùng kỹ thuật gì?**
Nút hashtag nằm trong `NoiDungBaiViet`, là cháu của `App`. `App` truyền hàm `xuLyBamHashtag` xuống qua props (đổi tên thành `onBamHashtag` rồi `khiBamHashtag`). Khi bấm, con gọi `khiBamHashtag("#react")` ([NoiDungBaiViet.jsx:24](src/components/NoiDungBaiViet.jsx#L24)), tức là chạy hàm của `App` ([App.jsx:349-354](src/App.jsx#L349-L354)). Hàm này đổi state `tuKhoaTimKiem`, nên bảng tin, ô tìm kiếm và ô Hashtag nổi bật cùng cập nhật. Kỹ thuật: **props truyền hàm xuống, callback báo lên, Lifting State Up**.

**❓ Sao không tạo state riêng cho hashtag đang chọn?**
Vì bấm hashtag về bản chất là tìm kiếm theo chữ `#react`. Dùng lại `tuKhoaTimKiem` thì có sẵn ô tìm kiếm hiện chữ, nút ✕ để bỏ lọc, tô vàng, đếm "Tìm thấy 3/7". Thêm state mới thì phải viết lại tất cả những thứ đó (cách làm nếu thầy yêu cầu: [Bài 9 ở Phần 6](#bài-9-dùng-state-riêng-hashtagdangchon-không-đụng-vào-ô-tìm-kiếm)).

**❓ `hashtagNoiBat` có phải state không? Sao không dùng `useEffect` để đếm?**
Không. Nó là dữ liệu dẫn xuất, tính từ `posts` mỗi lần render ([App.jsx:92](src/App.jsx#L92)). `posts` đổi thì nó tự đúng. Dùng `useState` + `useEffect` để đếm là thừa: vừa render 2 lần, vừa có lúc dữ liệu lệch nhau.

**❓ `new Set()` ở [hashtag.js:38](src/tienIch/hashtag.js#L38) để làm gì?**
`Set` là tập hợp không chứa phần tử trùng. Một bài ghi `#react #react` thì chỉ tính 1 bài. Bỏ `new Set` thì sẽ thành đếm **số lần xuất hiện** chứ không phải **số bài**.

**❓ Sao `split` lại cho ra hashtag ở vị trí lẻ?**
Vì regex có ngoặc `( )` ([hashtag.js:22](src/tienIch/hashtag.js#L22)), `split` sẽ chèn phần khớp vào giữa các đoạn: `[chữ, hashtag, chữ, hashtag, chữ]`. Chữ luôn ở vị trí chẵn (kể cả chuỗi rỗng `""` nếu bài bắt đầu bằng hashtag), hashtag luôn ở vị trí lẻ.

---

## Phần 6. Thầy bảo "xóa dòng này, code trường hợp khác"

### 6.1. Cách làm chung (4 câu hỏi tự hỏi trước khi sửa)

Khi thầy chỉ vào một dòng và bảo sửa, đừng sửa ngay. Hãy trả lời 4 câu này, mỗi câu tương ứng một chỗ trong code:

1. **Dữ liệu nằm ở đâu?** Tìm `useState` / `useLuuTru`. Gần như mọi dữ liệu dùng chung đều nằm ở [App.jsx:38-61](src/App.jsx#L38-L61). Dữ liệu riêng một thẻ thì nằm trong component đó (ví dụ [PostCard.jsx:42-44](src/components/PostCard.jsx#L42-L44)).
2. **Ai đổi dữ liệu đó?** Tìm hàm có gọi `set...`. Ví dụ đổi lượt thích là `handleLike` ([App.jsx:156-162](src/App.jsx#L156-L162)). Muốn đổi **cách xử lý** thì sửa ở đây.
3. **Dữ liệu được tính thêm gì?** Tìm phần dữ liệu dẫn xuất ([App.jsx:80-92](src/App.jsx#L80-L92)) và các hàm trong `tienIch/`. Muốn đổi **cách lọc / đếm / sắp xếp** thì sửa ở đây.
4. **Ai hiển thị, ai bấm?** Theo props từ `App` xuống con (`<NewsFeed ...>`, `<RightSidebar ...>`). Muốn đổi **giao diện** hoặc **nút bấm** thì sửa ở component con. Nếu con cần thêm dữ liệu hay hàm mới thì phải **thêm prop ở cả 2 đầu**: chỗ cha truyền và chỗ con nhận (trong `function Con({ ... })`).

> 🧭 **Mẹo nhớ:** sửa **giao diện** → sửa ở con. Sửa **dữ liệu / cách xử lý** → sửa ở `App` hoặc `tienIch`. Con cần thứ cha có → **thêm prop**. Con cần báo cho cha → **truyền hàm xuống, con gọi hàm**.

### 6.2. Bài tập về hashtag (có lời giải)

#### Bài 1: Chỉ hiện top 3 thay vì top 5
- **Sửa ở:** [App.jsx:92](src/App.jsx#L92). Hàm `demHashtag` đã có tham số thứ hai `soLuongToiDa` ([hashtag.js:33](src/tienIch/hashtag.js#L33)), nên chỉ cần truyền thêm số.
```js
const hashtagNoiBat = demHashtag(posts, 3);
```

#### Bài 2: Đếm số LẦN xuất hiện, không phải số BÀI
- **Sửa ở:** [hashtag.js:38](src/tienIch/hashtag.js#L38): bỏ `new Set(...)`, vì `Set` là thứ bỏ trùng.
```js
const hashtagCuaBai = layHashtag(baiViet.content); // không bỏ trùng nữa
```
- Đổi chữ hiển thị ở [RightSidebar.jsx:128](src/components/RightSidebar.jsx#L128): `{muc.soBai} lần` (cho đẹp thì đổi tên `soBai` thành `soLan` ở cả [hashtag.js:46-47](src/tienIch/hashtag.js#L46-L47) và RightSidebar).

#### Bài 3: Bấm lại hashtag đang chọn thì bỏ lọc (bật / tắt)
- **Sửa ở:** [App.jsx:349-354](src/App.jsx#L349-L354). Thêm `if` ở đầu hàm: hashtag bấm vào trùng với từ khóa đang tìm thì xóa từ khóa.
```js
function xuLyBamHashtag(hashtag) {
  if (tuKhoaTimKiem.trim().toLowerCase() === hashtag) {
    xuLyDoiTuKhoa(""); // đang chọn rồi -> bỏ chọn
    return;            // dừng, không chạy các dòng bên dưới
  }
  xuLyDoiTuKhoa(hashtag);
  setBoLoc("tatCa");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
```
- Vì sao làm được ở `App`? Vì `App` đang giữ `tuKhoaTimKiem`, nên nó biết hashtag nào đang được chọn. Con **không cần sửa gì**.

#### Bài 4: Bấm hashtag không cuộn lên đầu trang nữa
- **Xóa** [App.jsx:353](src/App.jsx#L353) (`window.scrollTo(...)`). Xong.

#### Bài 5: Bấm hashtag nhưng giữ nguyên bộ lọc "Đã thích" / "Bài của tôi"
- **Xóa** [App.jsx:351](src/App.jsx#L351) (`setBoLoc("tatCa")`).
- Giải thích kết quả: vì thứ tự xử lý là tìm kiếm → chủ đề → lọc → sắp xếp ([App.jsx:88-91](src/App.jsx#L88-L91)), nên đang ở "Đã thích" mà bấm `#react` thì chỉ thấy **những bài vừa có #react vừa đã thích**.

#### Bài 6: Bắt buộc bài viết phải có ít nhất 1 hashtag mới cho đăng
- **Sửa ở:** [KhungDangBai.jsx:38](src/components/KhungDangBai.jsx#L38) (dữ liệu dẫn xuất `coTheDang`). Hàm `xuLyDang` kiểm tra biến này ở [KhungDangBai.jsx:46](src/components/KhungDangBai.jsx#L46), nên **chỉ sửa 1 dòng** là không đăng được nữa. Nhớ đổi câu báo lỗi ở [KhungDangBai.jsx:47](src/components/KhungDangBai.jsx#L47) cho đúng.
```js
// dòng 1-3: thêm import
import { layHashtag } from "../tienIch/hashtag";

// dòng 22: đổi điều kiện
const coTheDang = noiDungGon !== "" && layHashtag(noiDungGon).length > 0;
```
- Đổi câu gợi ý ở [KhungDangBai.jsx:190](src/components/KhungDangBai.jsx#L190) thành "Bài viết cần ít nhất 1 #hashtag".

#### Bài 7: Mỗi bài tối đa 3 hashtag
- Cũng sửa [KhungDangBai.jsx:38](src/components/KhungDangBai.jsx#L38) (nhớ thêm import như bài 6):
```js
const soHashtag = layHashtag(noiDungGon).length;
const coTheDang = noiDungGon !== "" && soHashtag <= 3;
```

#### Bài 8: Hashtag trong bài chỉ tô màu, KHÔNG bấm được
- **Sửa ở:** [NoiDungBaiViet.jsx:20-28](src/components/NoiDungBaiViet.jsx#L20-L28): đổi `<button>` thành `<span>` và bỏ `onClick`.
```jsx
<span key={viTri} className="hashtag">
  <ToSangTuKhoa vanBan={doan} tuKhoa={tuKhoa} />
</span>
```
- Ô Hashtag nổi bật bên phải vẫn bấm được, vì nó gọi hàm qua đường khác ([App.jsx:558](src/App.jsx#L558)).
- Muốn dọn sạch: xóa prop `khiBamHashtag` ở [NoiDungBaiViet.jsx:11](src/components/NoiDungBaiViet.jsx#L11) và [PostCard.jsx:191](src/components/PostCard.jsx#L191). Đây là ví dụ "**thêm prop thì sửa 2 đầu, xóa prop cũng xóa 2 đầu**".

#### Bài 9: Dùng state riêng `hashtagDangChon`, không đụng vào ô tìm kiếm
Đây là bài khó nhất, vì phải **thêm state mới** và **thêm prop mới**. Làm theo đúng 4 câu hỏi ở 6.1:
1. **Dữ liệu ở đâu?** Thêm state ở `App`, gần [App.jsx:51](src/App.jsx#L51):
   ```js
   const [hashtagDangChon, setHashtagDangChon] = useState("");
   ```
2. **Dữ liệu tính thêm gì?** Thêm một bước lọc vào giữa tìm kiếm và bộ lọc ([App.jsx:88-90](src/App.jsx#L88-L90)). Nhớ import `layHashtag` ở [App.jsx:24](src/App.jsx#L24):
   ```js
   const baiVietSauTimKiem = locBaiViet(baiVietTheoTaiKhoan, tuKhoaTimKiem);
   const baiVietSauHashtag = hashtagDangChon === ""
     ? baiVietSauTimKiem
     : baiVietSauTimKiem.filter(bv => layHashtag(bv.content).includes(hashtagDangChon));
   const baiVietSauChuDe = locTheoChuDe(baiVietSauHashtag, chuDeDangChon);
   const baiVietSauLoc = locTheoBoLoc(baiVietSauChuDe, boLoc, toi, dangTheoDoi);
   ```
3. **Ai đổi dữ liệu?** Viết lại [App.jsx:349-354](src/App.jsx#L349-L354):
   ```js
   function xuLyBamHashtag(hashtag) {
     setHashtagDangChon(cu => (cu === hashtag ? "" : hashtag)); // bấm lại thì bỏ chọn
     setManHinh({ loai: "bangTin" });
     setShowFeed(true);
   }
   ```
4. **Ai hiển thị?** Ô bên phải phải biết hashtag nào đang chọn. Đổi prop ở [App.jsx:557](src/App.jsx#L557) thành `hashtagDangChon={hashtagDangChon}`, rồi ở `RightSidebar` đổi tên prop nhận ([RightSidebar.jsx:60](src/components/RightSidebar.jsx#L60)) và đổi điều kiện ở [RightSidebar.jsx:120](src/components/RightSidebar.jsx#L120) thành `hashtagDangChon === muc.hashtag`.

#### Bài 10: Chuyển ô "Hashtag nổi bật" từ cột phải sang đầu bảng tin
- `App` vẫn giữ dữ liệu và hàm, **chỉ đổi người nhận props**: bỏ 3 props ở [App.jsx:556-558](src/App.jsx#L556-L558), thêm chúng vào object `thamSoBangTin` của `NewsFeed` ([App.jsx:427-440](src/App.jsx#L427-L440)).
- Cắt khối `<section className="panel hashtag-card">` ([RightSidebar.jsx:107-134](src/components/RightSidebar.jsx#L107-L134)) dán vào `NewsFeed`, rồi thêm 3 prop đó vào danh sách nhận ở [NewsFeed.jsx:11-24](src/components/NewsFeed.jsx#L11-L24) (đặt **trước** `...hanhDongBaiViet`).
- Ý nghĩa: state đặt ở cha chung `App` nên muốn hiện ở đâu cũng được, chỉ cần truyền props tới đó.

### 6.3. Bài tập về các chức năng khác (cùng cách nghĩ)

| Thầy yêu cầu | Sửa dòng nào | Code mới |
|---|---|---|
| Bài mới đăng nằm **cuối** danh sách | [App.jsx:234](src/App.jsx#L234) | `setPosts(prev => [...prev, baiVietMoi]);` |
| Đăng bài xong **giữ nguyên** từ khóa tìm kiếm | Xóa [App.jsx:237](src/App.jsx#L237) | (xóa dòng `setTuKhoaTimKiem("")`) |
| Nút Thích chỉ thích được, **không bỏ thích** | [App.jsx:160](src/App.jsx#L160) | thêm `if (daThich) return post;` ngay trước dòng `return doiCamXuc(...)` (đã thích thì giữ nguyên bài) |
| Thích tăng **2** lượt thay vì 1 | [camXuc.js:48](src/tienIch/camXuc.js#L48), [camXuc.js:53](src/tienIch/camXuc.js#L53) | đổi `likes -= 1` → `likes -= 2`, `likes += 1` → `likes += 2` |
| Bình luận mới hiện **trên cùng** | [App.jsx:284](src/App.jsx#L284) | `binhLuan: [binhLuanMoi, ...post.binhLuan]` |
| Xóa bài **không hỏi** xác nhận | [PostCard.jsx:80-84](src/components/PostCard.jsx#L80-L84) | bỏ `window.confirm(...)`, gọi thẳng `onXoa(post.id)` |
| Tìm kiếm **chỉ theo nội dung**, không theo tên | [xuLyChuoi.js:40-41](src/tienIch/xuLyChuoi.js#L40-L41) | xóa 2 dòng `author` và `username` (và dấu `\|\|` thừa) |
| Bài viết tối đa **200** ký tự | [KhungDangBai.jsx:8](src/components/KhungDangBai.jsx#L8) | `const SO_KY_TU_TOI_DA = 200;` |
| Thêm bộ lọc "Có hashtag" | [xuLyBaiViet.js:39-54](src/tienIch/xuLyBaiViet.js#L39-L54) + nút trong NewsFeed | thêm `if (boLoc === "coHashtag") return danhSach.filter(bv => layHashtag(bv.content).length > 0);` |

> ✅ **Cách trình bày khi vấn đáp:** "Dữ liệu này nằm ở state … trong `App` dòng …. Hàm đổi nó là … dòng …. Em sửa dòng … thành …. Vì `App` truyền xuống con qua props nên con tự cập nhật, không phải sửa con." Nói đủ 4 ý này là thầy thấy mình hiểu luồng dữ liệu.

---

## Phần 7. Buổi 7: Conditional Rendering

### 7.1. Đối chiếu bài của thầy với dự án

Thầy có ghi: *"Nếu tên hàm/đường dẫn thực tế khác, giữ nguyên logic cũ và điều chỉnh tên tương ứng"*. Dự án mình đặt tên tiếng Việt, nên đây là bảng đổi tên:

| Tên trong bài của thầy | Tên trong dự án | Ở đâu |
|---|---|---|
| `CreatePostForm`, `onAddPost`, `handleAddPost` | `KhungDangBai`, `khiDangBai`, `xuLyDangBai` | [KhungDangBai.jsx:23](src/components/KhungDangBai.jsx#L23), [App.jsx:206](src/App.jsx#L206) |
| `showForm`, `setShowForm` | `hienKhungDangBai` (Buổi 10 đã bỏ: form chuyển sang trang `/create`) | [HomePage.jsx:33-35](src/pages/HomePage.jsx#L33-L35) |
| `expanded`, `isLongPost` | `moRong`, `laBaiDai` | [PostCard.jsx:45](src/components/PostCard.jsx#L45), [PostCard.jsx:59](src/components/PostCard.jsx#L59) |
| `post.topic`, `selectedTopic` | `post.chuDe`, `chuDeDangChon` | [posts.js:27](src/data/posts.js#L27), [App.jsx:55](src/App.jsx#L55) |
| `filteredPosts` | `baiVietHienThi` (qua 4 bước lọc) | [App.jsx:88-91](src/App.jsx#L88-L91) |
| `post.liked` | `post.daThich` (tính theo tài khoản) | [taiKhoan.js:14](src/tienIch/taiKhoan.js#L14) |
| `likedOnly` (checkbox) | `boLoc === "daThich"` (nút "❤️ Đã thích") | [xuLyBaiViet.js:40-41](src/tienIch/xuLyBaiViet.js#L40-L41) |

| Yêu cầu | Trước buổi 7 | Đã làm thêm |
|---|---|---|
| Bài 1: bảng tin trống (if) | Có thông báo, nhưng viết bằng `&&` | Tách component `DanhSachBaiViet` dùng **if trước return** |
| Bài 2: ẩn/hiện form | Khung đăng bài luôn hiện | State `hienKhungDangBai` + nút `? :` + `&&` |
| Validation | Nút Đăng bị khóa, không có câu báo lỗi | Bấm Đăng khi trống thì hiện "⚠️ Vui lòng nhập nội dung hoặc chọn ảnh." |
| Bài 3: xem thêm / thu gọn | Chưa có | State `moRong` trong PostCard |
| Bài 4: lọc chủ đề | Bài viết chưa có chủ đề | Thêm `chuDe` cho bài, ô chọn chủ đề khi lọc và khi đăng |
| Bài 5A, 5B: thích bật/tắt | **Đã có từ trước** | Giữ nguyên |
| Bài 5C: lọc đã thích | **Đã có** (nút "❤️ Đã thích") | Nay kết hợp được với chủ đề |
| Nâng cao: Xóa bộ lọc, bộ đếm X/Y | Chưa có | Có nút (chỉ hiện khi đang lọc) + "Đang hiển thị X / Y bài viết" |
| Góp ý ở Footer (Buổi 6) | Chưa có | Form góp ý có validation |

> 💡 **Vì sao lọc "đã thích" là nút chứ không phải checkbox?** Dự án đã có thanh nút lọc "Tất cả / ❤️ Đã thích / ✍️ Bài của tôi" từ trước. Nút "Đã thích" làm đúng việc checkbox `likedOnly` của thầy: chỉ giữ bài có `daThich === true`, và **kết hợp (AND)** với lọc chủ đề. Thêm checkbox nữa thì có hai nút làm cùng một việc.

### 7.2. Bài 1: Bảng tin trống, dùng `if` trước `return`

**File:** [DanhSachBaiViet.jsx](src/components/DanhSachBaiViet.jsx#L9) (component mới, được `NewsFeed` gọi ở [NewsFeed.jsx:97-103](src/components/NewsFeed.jsx#L97-L103)).

- [DanhSachBaiViet.jsx:11-13](src/components/DanhSachBaiViet.jsx#L11-L13): `if (tongSoBaiViet === 0) return <p className="empty-feed">Chưa có bài viết nào...</p>`. Cả trang không có bài nào thì **return sớm**, hàm dừng luôn.
- [DanhSachBaiViet.jsx:16-32](src/components/DanhSachBaiViet.jsx#L16-L32): `if` thứ hai. Có bài nhưng tìm kiếm / bộ lọc không còn bài nào khớp thì báo "Không có bài viết nào phù hợp...".
- [DanhSachBaiViet.jsx:35-40](src/components/DanhSachBaiViet.jsx#L35-L40): qua được 2 `if` thì mới tới `return` chính, `map` ra từng `PostCard`.

**Vì sao tách ra component riêng mà không đặt `if` thẳng trong `NewsFeed`?** `NewsFeed` còn chứa thanh lọc. Nếu `NewsFeed` return sớm thì thanh lọc biến mất theo, và người dùng **không bấm "Xóa bộ lọc" được nữa** để thoát khỏi danh sách trống.

**Cách thử:** F12 → Application → Local storage → sửa `letters-social:bai-viet` thành `[]` → F5. Hoặc xóa hết bài của mình. Sau đó bấm "🔄 Khôi phục dữ liệu mẫu" để lấy lại.

### 7.3. Bài 2: Ẩn/hiện khung đăng bài (`&&` và `? :`)

> ⚠️ **Buổi 10 đã thay bài này:** form đăng bài chuyển sang trang riêng `/create`, nên bảng tin chỉ còn `<Link to="/create">` ([HomePage.jsx:33-35](src/pages/HomePage.jsx#L33-L35)). Code Buổi 7 vẫn xem được trong lịch sử Git (commit `c5fd6a0`). Ý tưởng `&&` / `? :` vẫn y hệt, ví dụ nút Ẩn / Hiện bảng tin ngay bên dưới.

- **State (Buổi 7):** `const [hienKhungDangBai, setHienKhungDangBai] = useState(false)`, mặc định ẩn.
- **Nút (Buổi 7):** bấm thì `setHienKhungDangBai(dangHien => !dangHien)`: đang `true` thành `false` và ngược lại (functional update). Hiện nay nút Ẩn / Hiện bảng tin làm y hệt: `setShowFeed(prev => !prev)` ([App.jsx:483](src/App.jsx#L483)).
- **`? :` chọn chữ trên nút:** Buổi 7 là `{hienKhungDangBai ? "✕ Đóng biểu mẫu" : "✏️ Tạo bài viết"}`; hiện nay xem [HomePage.jsx:27](src/pages/HomePage.jsx#L27) `{showFeed ? "◉ Ẩn bảng tin" : "◉ Hiện bảng tin"}`. Lúc nào cũng có chữ, chỉ là chữ nào.
- **`&&` quyết định có vẽ hay không:** Buổi 7 là `{hienKhungDangBai && <KhungDangBai ... />}`; hiện nay xem [HomePage.jsx:60](src/pages/HomePage.jsx#L60) `{showFeed && <NewsFeed ... />}`. `false` thì React **không vẽ gì cả** (component bị unmount).
- **Chức năng cũ vẫn chạy:** callback đăng bài vẫn là `xuLyDangBai`; Buổi 10 bọc thêm `handleAddPost` ([App.jsx:247-251](src/App.jsx#L247-L251)) để đăng xong thì `navigate("/")`.

**Validation khi đăng** (yêu cầu "Form rỗng báo lỗi"):
- State lỗi: [KhungDangBai.jsx:26](src/components/KhungDangBai.jsx#L26) `const [loi, setLoi] = useState("")`.
- Kiểm tra: [KhungDangBai.jsx:46-49](src/components/KhungDangBai.jsx#L46-L49). Ô trống thì `setLoi(...)` và `return` (không đăng).
- Hiện lỗi: [KhungDangBai.jsx:148](src/components/KhungDangBai.jsx#L148) `{loi && <p className="loi-form">{loi}</p>}`. Chuỗi rỗng `""` là falsy nên không hiện gì.
- Gõ lại thì hết lỗi: [KhungDangBai.jsx:85-88](src/components/KhungDangBai.jsx#L85-L88).

> ⚠️ **Lưu ý:** state `noiDung` và `loi` nằm trong `KhungDangBai`. Đóng biểu mẫu thì component bị unmount, nên **chữ đang gõ dở bị mất**. Muốn giữ lại thì phải đưa `noiDung` lên `App` (lifting state up), giống lý do `boLoc` nằm ở `App`.

### 7.4. Bài 3: Xem thêm / Thu gọn

- [PostCard.jsx:15](src/components/PostCard.jsx#L15): hằng số `SO_KY_TU_RUT_GON = 120`.
- [PostCard.jsx:45](src/components/PostCard.jsx#L45): state cục bộ `moRong`. Mỗi bài có `moRong` riêng, mở bài này không ảnh hưởng bài khác. Vì chỉ thẻ đó cần, nên để trong `PostCard`, không cần đưa lên `App`.
- [PostCard.jsx:59-64](src/components/PostCard.jsx#L59-L64): dữ liệu dẫn xuất.
  - `laBaiDai = post.content.length > 120`.
  - `hienDayDu = moRong || !laBaiDai || dangTimKiem`: hiện đủ khi đã bấm Xem thêm, **hoặc** bài ngắn, **hoặc** đang tìm kiếm.
  - `noiDungHienThi = hienDayDu ? post.content : post.content.slice(0, 120) + "..."` (`? :`).
- [PostCard.jsx:188-192](src/components/PostCard.jsx#L188-L192): truyền `noiDungHienThi` (thay cho `post.content`) xuống `NoiDungBaiViet`, nên hashtag vẫn bấm được.
- [PostCard.jsx:194-198](src/components/PostCard.jsx#L194-L198): `{laBaiDai && !dangTimKiem && <button>...}`: chỉ bài dài mới có nút (`&&`); chữ trên nút `{moRong ? "Thu gọn" : "Xem thêm"}` (`? :`).
- **Khác bài của thầy ở chỗ `dangTimKiem`:** đang tìm kiếm thì luôn hiện đủ. Nếu không, tìm `#lettersocial` (hashtag nằm cuối bài dài) sẽ ra 1 bài nhưng chữ khớp lại bị `...` che mất.
- **Bài mẫu dài:** bài số 5 ([posts.js:133-134](src/data/posts.js#L133-L134)) có hơn 120 ký tự để thử.

### 7.5. Bài 4: Lọc theo chủ đề

1. **Dữ liệu:** mỗi bài có thêm `chuDe`, ví dụ [posts.js:27](src/data/posts.js#L27) `chuDe: "Học tập"`. Danh sách chủ đề ở [xuLyBaiViet.js:57-58](src/tienIch/xuLyBaiViet.js#L57-L58).
2. **Hàm lọc:** [xuLyBaiViet.js:61-65](src/tienIch/xuLyBaiViet.js#L61-L65) `locTheoChuDe`, giống y code của thầy: `chuDeDangChon === "Tất cả" || baiViet.chuDe === chuDeDangChon`.
3. **State ở App:** [App.jsx:55](src/App.jsx#L55) `chuDeDangChon`. Đặt ở `App` vì `App` là nơi tính danh sách bài để hiển thị.
4. **Dữ liệu dẫn xuất:** [App.jsx:89](src/App.jsx#L89) `baiVietSauChuDe = locTheoChuDe(baiVietSauTimKiem, chuDeDangChon)`. Thứ tự lọc: tìm kiếm → chủ đề → nút lọc → sắp xếp ([App.jsx:88-91](src/App.jsx#L88-L91)). Thầy dặn *"không dán trùng hai khai báo filteredPosts"*: mỗi bước lọc mình đặt **một tên khác nhau**.
5. **Ô chọn (controlled input):** [NewsFeed.jsx:69-79](src/components/NewsFeed.jsx#L69-L79). `value={chuDeDangChon}` lấy từ props, `onChange` gọi `khiDoiChuDe(...)` báo lên `App`. `App` truyền xuống ở [App.jsx:469-542](src/App.jsx#L469-L542): `khiDoiChuDe={setChuDeDangChon}` (truyền thẳng hàm `set` làm callback).
6. **Bài mới có chủ đề:** chọn ở [KhungDangBai.jsx:180-189](src/components/KhungDangBai.jsx#L180-L189), gửi lên App qua `khiDangBai(noiDungGon, chuDe, anh, viTri)` ([KhungDangBai.jsx:51](src/components/KhungDangBai.jsx#L51)), App lưu vào bài ở [App.jsx:225](src/App.jsx#L225).
7. **Hiện nhãn chủ đề trên bài:** [PostCard.jsx:147-152](src/components/PostCard.jsx#L147-L152) `{post.chuDe && (...)}`. Bài cũ trong localStorage chưa có `chuDe` thì không hiện, nên không bị lỗi `undefined`.
8. Chọn chủ đề không có bài nào thì thấy thông báo rỗng của Bài 1, đúng như thầy yêu cầu.

### 7.6. Bài 5: Thích bật/tắt và lọc bài đã thích (đã có từ trước)

- **5A:** [App.jsx:156-162](src/App.jsx#L156-L162) `handleLike` đã là bật/tắt: đang thích thì truyền `null` (bỏ), chưa thì truyền `"thich"` ([dòng 160](src/App.jsx#L160)); `doiCamXuc` trừ hoặc cộng 1 `likes` ([camXuc.js:45-54](src/tienIch/camXuc.js#L45-L54)). Giống code của thầy, chỉ khác tên `liked` → `daThich` (và từ Buổi 9 tính theo tài khoản).
- **5B:** nút Thích nay nằm trong component `NutCamXuc`: [NutCamXuc.jsx:91](src/components/NutCamXuc.jsx#L91) `{daThich ? "😆 Haha" (cảm xúc đã chọn) : "👍 Thích"}`, và đổi màu bằng `className` ở [NutCamXuc.jsx:75](src/components/NutCamXuc.jsx#L75). Số lượt thích hiện riêng ở [PostCard.jsx:229](src/components/PostCard.jsx#L229).
- **5C:** nút "❤️ Đã thích" ([xuLyBaiViet.js:16](src/tienIch/xuLyBaiViet.js#L16)) → `locTheoBoLoc` giữ bài `daThich` ([xuLyBaiViet.js:40-41](src/tienIch/xuLyBaiViet.js#L40-L41)). Kết hợp với chủ đề: chọn "Công nghệ" + "Đã thích" thì chỉ còn bài **vừa** Công nghệ **vừa** đã thích.

### 7.7. Bài tập nâng cao

- **Nút Xóa bộ lọc:** hàm [App.jsx:367-370](src/App.jsx#L367-L370) `xoaBoLoc` đưa `chuDeDangChon` về "Tất cả" và `boLoc` về "tatCa" (tương ứng `likedOnly = false` của thầy).
- **Chỉ hiện khi có bộ lọc đang bật:** [NewsFeed.jsx:32](src/components/NewsFeed.jsx#L32) `dangBatBoLoc = chuDeDangChon !== "Tất cả" || boLoc !== "tatCa"` (dữ liệu dẫn xuất), rồi [NewsFeed.jsx:82-86](src/components/NewsFeed.jsx#L82-L86) `{dangBatBoLoc && <button>✕ Xóa bộ lọc</button>}`.
- **Bộ đếm:** [NewsFeed.jsx:90-94](src/components/NewsFeed.jsx#L90-L94). Đang tìm kiếm thì "🔍 Tìm thấy X / Y", không thì "Đang hiển thị X / Y bài viết" (`? :`). X là `posts.length` (đã lọc), Y là `tongSoBaiViet` (tất cả).

### 7.8. Góp ý ở Footer (Buổi 6)

Dự án chưa có phần này nên mình bổ sung ở [Footer.jsx](src/components/Footer.jsx#L17). *(Nếu bài Buổi 6 của thầy có yêu cầu khác thì bạn đối chiếu lại nhé.)*
- 3 state cục bộ: [Footer.jsx:25-27](src/components/Footer.jsx#L25-L27) `gopY` (chữ đang gõ), `loi` (câu báo lỗi), `soLanGop` (đã gửi mấy lần).
- Validation từng trường hợp: [Footer.jsx:34-41](src/components/Footer.jsx#L34-L41). Rỗng → "Vui lòng nhập góp ý"; ít hơn 10 ký tự → "cần ít nhất 10 ký tự". Mỗi trường hợp sai đều `return` để dừng.
- Hiển thị: [Footer.jsx:140-149](src/components/Footer.jsx#L140-L149). Có lỗi thì hiện lỗi (`&&`); đã gửi và không lỗi thì hiện lời cảm ơn (`&&` với 2 điều kiện).

### 7.9. Trả lời câu hỏi củng cố của thầy

**❓ Khi nào nên dùng `if` trước `return` thay vì toán tử ba ngôi?**
Khi trường hợp đặc biệt làm **cả giao diện khác hẳn**, không cần vẽ phần còn lại. Ví dụ bảng tin trống thì chỉ cần một câu thông báo, không cần `map` ([DanhSachBaiViet.jsx:11-13](src/components/DanhSachBaiViet.jsx#L11-L13)). Viết `if` cho từng trường hợp thì dễ đọc hơn so với lồng nhiều `? :` vào nhau. Còn `? :` hợp với chỗ **nhỏ bên trong JSX** cần chọn một trong hai, ví dụ chữ trên nút ([HomePage.jsx:27](src/pages/HomePage.jsx#L27)). Lưu ý: bên trong `{ }` của JSX **không viết `if` được**, vì `if` là câu lệnh, không phải biểu thức; `? :` và `&&` là biểu thức nên viết được.

**❓ Tại sao `showForm && <CreatePostForm />` lại ẩn được Form?**
Toán tử `&&` trong JavaScript: vế trái **sai** thì trả về luôn vế trái (`false`) và không xét vế phải; vế trái **đúng** thì trả về vế phải. Vậy `showFeed` là `false` thì biểu thức ra `false`, mà React **không vẽ gì** với `false`, `null`, `undefined`. `true` thì ra `<NewsFeed />` và React vẽ nó ([HomePage.jsx:60](src/pages/HomePage.jsx#L60)). Bảng tin không phải bị "ẩn bằng CSS" mà **bị gỡ khỏi trang** (unmount), nên state bên trong nó cũng mất. Cẩn thận: nếu vế trái là số `0` thì React vẽ ra số 0, nên viết `posts.length > 0 && ...` chứ không viết `posts.length && ...`.

**❓ Tại sao lọc bài đã thích cần trạng thái `liked` ở App?**
Vì việc lọc diễn ra ở `App` ([App.jsx:90](src/App.jsx#L90)) trên **toàn bộ danh sách** `posts`. Nếu `daThich` là state riêng trong từng `PostCard` thì `App` không biết bài nào đã thích, nên không lọc được. Hơn nữa, `PostCard` bị lọc mất thì bị unmount, và state bên trong nó cũng mất theo. Vì vậy `daThich` phải là một thuộc tính của từng bài trong state `posts` ở `App`, và được đổi bằng `handleLike` ([App.jsx:156-162](src/App.jsx#L156-L162)). Đây là **Lifting State Up**.

**❓ Khi reload trình duyệt, dữ liệu mới đăng còn không? Vì sao?**
**Trong dự án này: còn.** Bình thường state chỉ nằm trong bộ nhớ của trang, F5 là chạy lại từ đầu với `useState(initialPosts)` nên mất hết. Nhưng dự án dùng custom hook `useLuuTru` ([App.jsx:38](src/App.jsx#L38)): mỗi lần `posts` đổi thì ghi vào localStorage ([useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30)), và lần tải trang sau thì đọc lại làm giá trị ban đầu ([useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20)). Ngược lại, các state không lưu như `hienKhungDangBai`, `chuDeDangChon`, `moRong` sẽ **về mặc định** sau F5. Góp ý ở Footer cũng không lưu.

### 7.10. Thầy bảo sửa: bài tập Buổi 7

| Thầy yêu cầu | Sửa dòng nào | Code mới |
|---|---|---|
| Mở trang là bảng tin đang ẩn | [App.jsx:48](src/App.jsx#L48) | `useState(false)` |
| Đăng xong tự đóng form | trong `xuLyDangBai`, sau [App.jsx:234](src/App.jsx#L234) | thêm `setHienKhungDangBai(false);` |
| Rút gọn ở 50 ký tự | [PostCard.jsx:15](src/components/PostCard.jsx#L15) | `const SO_KY_TU_RUT_GON = 50;` |
| Bỏ ngoại lệ "đang tìm kiếm" (đúng như bài thầy) | [PostCard.jsx:61](src/components/PostCard.jsx#L61), [PostCard.jsx:194](src/components/PostCard.jsx#L194) | `hienDayDu = moRong \|\| !laBaiDai`; `{laBaiDai && (` |
| Thêm chủ đề "Giải trí" | [xuLyBaiViet.js:58](src/tienIch/xuLyBaiViet.js#L58) | thêm `"Giải trí"` vào mảng: cả ô lọc lẫn ô đăng bài tự có (vì đều `map` từ mảng này) |
| Dùng checkbox "Chỉ xem bài đã thích" như bài thầy | thêm state ở [App.jsx:55](src/App.jsx#L55), lọc ở [App.jsx:90](src/App.jsx#L90) | `const [chiXemDaThich, setChiXemDaThich] = useState(false);` rồi `.filter(bv => !chiXemDaThich \|\| bv.daThich)`; truyền `checked` + `onChange={e => setChiXemDaThich(e.target.checked)}` xuống NewsFeed |
| Thông báo bảng tin trống viết bằng `? :` thay vì `if` | [NewsFeed.jsx:97-103](src/components/NewsFeed.jsx#L97-L103) | `{posts.length === 0 ? <p className="empty-feed">...</p> : posts.map(...)}` |
| Validation: bài phải có ít nhất 10 ký tự | sau [KhungDangBai.jsx:49](src/components/KhungDangBai.jsx#L49) | `if (noiDungGon.length < 10) { setLoi("⚠️ Bài viết cần ít nhất 10 ký tự."); return; }` |

---

## Phần 8. Chức năng mạng xã hội: cảm xúc, ảnh, lưu bài, theo dõi, trả lời bình luận

### 8.0. Bản đồ: dữ liệu nằm ở đâu, file nào làm gì

| Chức năng | Dữ liệu lưu ở đâu | Hàm đổi dữ liệu (App) | Component hiển thị / bấm | Hàm tiện ích |
|---|---|---|---|---|
| 😆 Cảm xúc | Trong mỗi bài: `likes`, `daThich`, `camXuc` | `handleLike` [App.jsx:156](src/App.jsx#L156), `xuLyCamXuc` [App.jsx:165](src/App.jsx#L165) | `NutCamXuc` [NutCamXuc.jsx:11](src/components/NutCamXuc.jsx#L11) | [camXuc.js](src/tienIch/camXuc.js#L11) |
| 🖼️ Ảnh | Trong mỗi bài: `anh` (tên tệp hoặc chuỗi data URL) | `xuLyDangBai` [App.jsx:206](src/App.jsx#L206) | `KhungDangBai` (chọn), `PostCard` (hiện), `XemAnhLon` (phóng to) | [anh.js](src/tienIch/anh.js#L7) |
| 🔖 Lưu bài | Trong mỗi bài: `daLuu` | `xuLyLuuBai` [App.jsx:176](src/App.jsx#L176) | Nút trong `PostCard` [PostCard.jsx:245-253](src/components/PostCard.jsx#L245-L253), menu `LeftSidebar` | `locTheoBoLoc` [xuLyBaiViet.js:46-48](src/tienIch/xuLyBaiViet.js#L46-L48) |
| 👥 Theo dõi | **State riêng** ở App: mảng `dangTheoDoi` [App.jsx:44](src/App.jsx#L44) | `xuLyTheoDoi` [App.jsx:183](src/App.jsx#L183) | `NutTheoDoi` trong `TrangThanhVien`, `TrangCaNhan` | `locTheoBoLoc` [xuLyBaiViet.js:49-52](src/tienIch/xuLyBaiViet.js#L49-L52) |
| 💬 Trả lời, thích bình luận | Trong mỗi bình luận: `luotThich`, `daThich`, `traLoi` (mảng) | `xuLyBinhLuan` [App.jsx:269](src/App.jsx#L269), `xuLyThichBinhLuan` [App.jsx:298](src/App.jsx#L298) | `KhungBinhLuan` → `BinhLuan` → `ONhapBinhLuan` | [binhLuan.js](src/tienIch/binhLuan.js#L11) |

**Vì sao "đã lưu" nằm trong bài, còn "đang theo dõi" là state riêng?** "Đã lưu" là thông tin **của một bài**, nên gắn vào bài: từ Buổi 9 là mảng `nguoiLuu` (những ai đã lưu). "Đang theo dõi" là thông tin **về người**, không thuộc bài nào; một người có thể chưa có bài viết nào. Vì vậy nó là state riêng `theoDoiCua`, mỗi tài khoản một mảng, ví dụ `{ hoangngoc: ["minhanh", "quocbao"] }`, cũng được lưu localStorage bằng `useLuuTru` ([App.jsx:44](src/App.jsx#L44)).

Mẫu dữ liệu mới trong [posts.js](src/data/posts.js#L7):
```js
{
  id: 1, content: "...", likes: 4,
  demCamXuc: { thich: 2, haha: 2 },       // đếm theo từng loại (Buổi 9)
  camXucCua: { hoangngoc: "haha" },       // ai chọn gì -> App tính ra daThich, camXuc
  nguoiLuu: ["hoangngoc"],                // ai đã lưu  -> App tính ra daLuu
  anh: "christmas-header.jpg",            // hoặc "data:image/jpeg;base64,..."
  binhLuan: [
    { id: 101, noiDung: "Cố lên nha!", luotThich: 2, nguoiThich: [],   // -> App tính ra daThich
      traLoi: [ { id: 102, noiDung: "@quocbao Cảm ơn Bảo nha!", luotThich: 1, traLoi: [] } ] }
  ]
}
```
Các trường mới đều **không bắt buộc**: bài cũ trong localStorage không có thì code tự coi như `false` / `0` / `[]` (dùng `??`, `?.`), nên không bị lỗi.

### 8.1. 😆 Bày tỏ cảm xúc

**Danh sách cảm xúc** là một mảng hằng số ([camXuc.js:11-18](src/tienIch/camXuc.js#L11-L18)): mỗi cảm xúc có `loai`, `bieuTuong`, `nhan`. Thêm cảm xúc mới chỉ cần thêm 1 dòng vào mảng, vì thanh cảm xúc được tạo bằng `map`.

**Luồng đi khi chọn 😆:**
1. Rê chuột vào nút Thích: `onMouseEnter` ([NutCamXuc.jsx:52](src/components/NutCamXuc.jsx#L52)) hẹn giờ 0,4 giây rồi `setMoThanh(true)` (hàm `henDoi`, [NutCamXuc.jsx:26-29](src/components/NutCamXuc.jsx#L26-L29)). Rời chuột thì hẹn 0,3 giây rồi đóng ([dòng 53](src/components/NutCamXuc.jsx#L53)). Có hẹn giờ để rê chuột từ nút lên thanh không bị tắt giữa chừng.
2. Điện thoại không có "rê chuột": `onTouchStart` ([NutCamXuc.jsx:79-88](src/components/NutCamXuc.jsx#L79-L88)) **nhấn giữ** 0,45 giây thì mở thanh. Ref `vuaNhanGiu` để bỏ qua cú click khi nhả tay ([dòng 37-43](src/components/NutCamXuc.jsx#L37-L43)).
3. Thanh chỉ hiện khi `moThanh` đúng: `{moThanh && ...}` ([NutCamXuc.jsx:55](src/components/NutCamXuc.jsx#L55)), các nút tạo bằng `CAC_CAM_XUC.map` ([dòng 57](src/components/NutCamXuc.jsx#L57)).
4. Bấm 😆 → `chonCamXuc("haha")` → `khiChonCamXuc("haha")` ([NutCamXuc.jsx:32](src/components/NutCamXuc.jsx#L32)) **báo lên cha**.
5. `PostCard` đã truyền `khiChonCamXuc={(loai) => onCamXuc(post.id, loai)}` ([PostCard.jsx:256-261](src/components/PostCard.jsx#L256-L261)): gắn thêm `post.id` rồi báo tiếp lên `App`.
6. `App.xuLyCamXuc` ([App.jsx:165-173](src/App.jsx#L165-L173)) lấy cảm xúc cũ của mình (`loaiCu`), chọn lại đúng loại đó thì truyền `null`, khác thì truyền loại mới ([dòng 171](src/App.jsx#L171)). Hàm `doiCamXuc` lo **3 trường hợp**:
   - Chọn lại đúng cảm xúc đang có → bỏ cảm xúc, `likes - 1` ([camXuc.js:45-49](src/tienIch/camXuc.js#L45-L49)).
   - Đang có cảm xúc khác → loại cũ −1, loại mới +1, tổng `likes` giữ nguyên ([camXuc.js:45-54](src/tienIch/camXuc.js#L45-L54)).
   - Chưa có → thêm cảm xúc, `likes + 1` ([camXuc.js:50-54](src/tienIch/camXuc.js#L50-L54)).
7. `posts` đổi → React vẽ lại → nút hiện "😆 Haha" ([NutCamXuc.jsx:91](src/components/NutCamXuc.jsx#L91)), dòng tóm tắt hiện "😆 Bạn và 3 người khác" ([PostCard.jsx:231](src/components/PostCard.jsx#L231), câu chữ do `moTaCamXuc` ở [camXuc.js:26-32](src/tienIch/camXuc.js#L26-L32) tạo ra).

**Bấm thẳng nút Thích** (không chọn cảm xúc) vẫn chạy `handleLike` ([App.jsx:156-162](src/App.jsx#L156-L162)): `doiCamXuc(post, toi, daThich ? null : "thich")` ([dòng 160](src/App.jsx#L160)). Vì vậy câu hỏi buổi 5 và bài 5 buổi 7 vẫn đúng.

**Kỹ thuật dùng:**
| Kỹ thuật | Ở đâu |
|---|---|
| `useState` cục bộ (thanh mở hay đóng: chỉ nút này cần biết) | [NutCamXuc.jsx:12](src/components/NutCamXuc.jsx#L12) |
| `useRef` giữ mã hẹn giờ (đổi không cần vẽ lại) | [NutCamXuc.jsx:15-18](src/components/NutCamXuc.jsx#L15-L18) |
| Tái sử dụng custom hook `useBamRaNgoai`: bấm ra ngoài thì đóng thanh | [NutCamXuc.jsx:21](src/components/NutCamXuc.jsx#L21) |
| `useEffect` cleanup: gỡ component thì hủy hẹn giờ | [NutCamXuc.jsx:24](src/components/NutCamXuc.jsx#L24) |
| Callback báo lên cha: `khiBamThich`, `khiChonCamXuc` | [NutCamXuc.jsx:32](src/components/NutCamXuc.jsx#L32), [dòng 42](src/components/NutCamXuc.jsx#L42) |
| Cập nhật bất biến có điều kiện (3 nhánh `if`) | [App.jsx:165-173](src/App.jsx#L165-L173) |
| Thuộc tính `data-cam-xuc` để CSS tô màu theo cảm xúc | [NutCamXuc.jsx:76](src/components/NutCamXuc.jsx#L76) |

### 8.2. 🖼️ Đăng ảnh kèm bài viết

**Luồng đi:**
1. Thẻ `<input type="file" accept="image/*">` thật bị ẩn ([KhungDangBai.jsx:155-161](src/components/KhungDangBai.jsx#L155-L161)). Nút "🖼️ Ảnh" đẹp hơn bấm hộ nó qua **ref**: `oChonTep.current.click()` ([KhungDangBai.jsx:165](src/components/KhungDangBai.jsx#L165)). Ref khai báo ở [dòng 34](src/components/KhungDangBai.jsx#L34).
2. Chọn tệp xong → `xuLyChonAnh` ([KhungDangBai.jsx:63-83](src/components/KhungDangBai.jsx#L63-L83)):
   - Không phải ảnh thì báo lỗi rồi `return`.
   - `await thuNhoAnh(tepAnh)` ([dòng 75](src/components/KhungDangBai.jsx#L75)): **chờ** thu nhỏ xong rồi `setAnh(chuoiAnh)`. Trong lúc chờ, `dangXuLyAnh = true` làm nút hiện "⏳ Đang xử lý...".
3. `thuNhoAnh` ([anh.js:16-45](src/tienIch/anh.js#L16-L45)) làm 3 bước: `FileReader` đọc tệp → `Image` tải ảnh → vẽ lại lên `canvas` với cạnh dài nhất 900px → xuất JPEG. Ảnh 2400×1600 nặng vài MB còn khoảng 10–100 KB. **Lý do:** localStorage chỉ chứa được khoảng 5 MB cho cả trang.
4. Có ảnh thì hiện xem trước + nút ✕ bỏ ảnh: `{anh && ...}` ([KhungDangBai.jsx:119-126](src/components/KhungDangBai.jsx#L119-L126)).
5. Validation mới: **có chữ HOẶC có ảnh** là đăng được ([KhungDangBai.jsx:38](src/components/KhungDangBai.jsx#L38)).
6. Đăng → `khiDangBai(noiDungGon, chuDe, anh, viTri)` ([dòng 51](src/components/KhungDangBai.jsx#L51)) → `App.xuLyDangBai` lưu vào bài: `anh,` ([App.jsx:226](src/App.jsx#L226)).
7. `PostCard` hiện ảnh nếu có: `{post.anh && ...}` ([PostCard.jsx:220-224](src/components/PostCard.jsx#L220-L224)). `layDuongDanAnh` ([anh.js:7-9](src/tienIch/anh.js#L7-L9)) phân biệt ảnh mẫu (tên tệp) và ảnh tải lên (chuỗi `data:`).
8. Bấm ảnh → `setXemAnhLon(true)` → `{xemAnhLon && <XemAnhLon />}` ([PostCard.jsx:225](src/components/PostCard.jsx#L225)). `XemAnhLon` ([XemAnhLon.jsx:7-27](src/components/XemAnhLon.jsx#L7-L27)) phủ tối màn hình:
   - `useEffect` lắng nghe phím **Esc** trên cả trang, có cleanup ([dòng 9-15](src/components/XemAnhLon.jsx#L9-L15)).
   - Bấm vùng tối thì đóng; bấm vào ảnh thì **không** đóng nhờ `stopPropagation()` ([dòng 23](src/components/XemAnhLon.jsx#L23)): chặn sự kiện click lan ra thẻ cha.

### 8.3. 🔖 Lưu bài viết

1. Nút ở [PostCard.jsx:245-253](src/components/PostCard.jsx#L245-L253): chữ đổi theo `post.daLuu` (`? :`), bấm thì `onLuuBai(post.id)`.
2. `App.xuLyLuuBai` ([App.jsx:176-180](src/App.jsx#L176-L180)): `{ ...post, daLuu: !post.daLuu }`, cùng kiểu bật/tắt như `handleLike`.
3. Xem bài đã lưu, 2 cách:
   - Nút lọc "🔖 Đã lưu" (thêm 1 dòng vào mảng [xuLyBaiViet.js:18](src/tienIch/xuLyBaiViet.js#L18), lọc ở [xuLyBaiViet.js:46-48](src/tienIch/xuLyBaiViet.js#L46-L48)).
   - Menu trái "🔖 Đã lưu" ([LeftSidebar.jsx:76-81](src/components/LeftSidebar.jsx#L76-L81)) gọi `moBaiDaLuu` ([App.jsx:357-364](src/App.jsx#L357-L364)): về bảng tin, bỏ tìm kiếm và chủ đề, rồi `setBoLoc("daLuu")`.
4. Menu trái biết đang ở mục "Đã lưu" nhờ `boLoc` App truyền xuống ([App.jsx:462](src/App.jsx#L462)): `dangXemBaiDaLuu` là dữ liệu dẫn xuất ([LeftSidebar.jsx:20](src/components/LeftSidebar.jsx#L20)).

### 8.4. 👥 Theo dõi thành viên

1. **State:** `dangTheoDoi` ở App, lưu localStorage ([App.jsx:44](src/App.jsx#L44)).
2. **Đổi state:** `xuLyTheoDoi` ([App.jsx:183-188](src/App.jsx#L183-L188)). Đang có trong mảng thì `filter` bỏ ra; chưa có thì `[...prev, tenDangNhap]` thêm vào **mảng mới**.
3. **Nút dùng lại ở 2 nơi:** `NutTheoDoi` ([NutTheoDoi.jsx:6-18](src/components/NutTheoDoi.jsx#L6-L18)) **không có state**, chỉ nhận `dangTheoDoi` (true/false) và `khiBam` qua props.
   - Trang Thành viên: [TrangThanhVien.jsx:54-68](src/components/TrangThanhVien.jsx#L54-L68). `dangTheoDoi.includes(...)` trả về true/false. Không hiện nút ở thẻ của chính mình.
   - Trang cá nhân: [TrangCaNhan.jsx:92-94](src/components/TrangCaNhan.jsx#L92-L94). Trang của mình thì thay bằng ô thống kê "Đang theo dõi" ([dòng 109-114](src/components/TrangCaNhan.jsx#L109-L114)).
4. **Truyền xuống:** [App.jsx:525-526](src/App.jsx#L525-L526) (Thành viên), [App.jsx:540-541](src/App.jsx#L540-L541) (Trang cá nhân).
5. **Lọc bảng tin "👥 Đang theo dõi":** `locTheoBoLoc` nhận thêm tham số `dangTheoDoi` ([xuLyBaiViet.js:39](src/tienIch/xuLyBaiViet.js#L39)), giữ bài có `username` nằm trong mảng ([dòng 49-52](src/tienIch/xuLyBaiViet.js#L49-L52)). App truyền vào ở [App.jsx:90](src/App.jsx#L90).
6. **Lưu ý HTML:** thẻ thành viên là một `<button>`, mà HTML **không cho đặt button trong button**. Vì vậy nút Theo dõi nằm cạnh (anh em) chứ không nằm trong, rồi CSS đặt nó đè lên đáy thẻ.

**Đây là Lifting State Up:** `TrangThanhVien`, `TrangCaNhan` và `NewsFeed` (bộ lọc) đều cần `dangTheoDoi`, nên state phải nằm ở cha chung `App`. Theo dõi ở trang Thành viên thì vào bảng tin lọc thấy ngay.

### 8.5. 💬 Trả lời và thích bình luận

**Cây component:**
```
PostCard
 └── KhungBinhLuan        state: dangTraLoi (đang trả lời ai)        KhungBinhLuan.jsx:14
      ├── BinhLuan (gốc)                                              BinhLuan.jsx:10
      │    ├── BinhLuan (trả lời, laTraLoi)  ← component tự gọi lại chính nó
      │    └── ONhapBinhLuan (ô trả lời, chỉ hiện khi đang trả lời)  KhungBinhLuan.jsx:44-53
      └── ONhapBinhLuan (ô bình luận mới)                             KhungBinhLuan.jsx:58
```

**Trả lời một bình luận:**
1. Bấm "Trả lời" ([BinhLuan.jsx:40](src/components/BinhLuan.jsx#L40)) → `khiBamTraLoi(binhLuan)` báo lên `KhungBinhLuan`.
2. `KhungBinhLuan` ghi nhớ `setDangTraLoi({ idCha, tenDangNhap })` ([KhungBinhLuan.jsx:18-20](src/components/KhungBinhLuan.jsx#L18-L20)). Trả lời một câu trả lời thì vẫn gắn vào **bình luận gốc** (chỉ lồng 1 tầng, giống Facebook), nhờ truyền `binhLuan.id` của gốc ở [dòng 40](src/components/KhungBinhLuan.jsx#L40).
3. Đúng bình luận đang trả lời thì hiện ô nhập ngay bên dưới: `{dangTraLoi?.idCha === binhLuan.id && <ONhapBinhLuan .../>}` ([KhungBinhLuan.jsx:44-53](src/components/KhungBinhLuan.jsx#L44-L53)). Ô điền sẵn `"@minhanh "` và tự đưa con trỏ vào.
   - Ô nhận `chuBanDau` bằng **lazy initializer** `useState(() => chuBanDau)` ([ONhapBinhLuan.jsx:11](src/components/ONhapBinhLuan.jsx#L11)).
   - `key={dangTraLoi.tenDangNhap}` ([dòng 46](src/components/KhungBinhLuan.jsx#L46)): đổi người được trả lời thì **key đổi**, React tạo ô mới với chữ @ mới (mẹo dùng key để reset state).
4. Gửi → `guiTraLoi` → `khiGuiBinhLuan(noiDung, idCha)` ([KhungBinhLuan.jsx:22-25](src/components/KhungBinhLuan.jsx#L22-L25)) → `PostCard` gắn `post.id` ([PostCard.jsx:269](src/components/PostCard.jsx#L269)) → `App.xuLyBinhLuan(idBaiViet, noiDung, idBinhLuanCha)` ([App.jsx:269-295](src/App.jsx#L269-L295)):
   - `idBinhLuanCha === null` → bình luận mới, thêm vào cuối mảng ([dòng 274-276](src/App.jsx#L274-L276)).
   - Có id cha → dùng `doiBinhLuan` tìm bình luận cha, tạo **mảng `traLoi` mới** có thêm câu trả lời ([dòng 278-284](src/App.jsx#L278-L284)).

**Thích bình luận:** nút "Thích" ([BinhLuan.jsx:32-38](src/components/BinhLuan.jsx#L32-L38)) → `khiThich(binhLuan.id)` → [PostCard.jsx:270](src/components/PostCard.jsx#L270) → `App.xuLyThichBinhLuan` ([App.jsx:298-314](src/App.jsx#L298-L314)) đảo `daThich`, cộng/trừ `luotThich`. Có lượt thích thì hiện huy hiệu "❤️ 2" ([BinhLuan.jsx:26](src/components/BinhLuan.jsx#L26)).

**Hàm đệ quy `doiBinhLuan`** ([binhLuan.js:11-21](src/tienIch/binhLuan.js#L11-L21)): bình luận cần sửa có thể nằm ở ngoài cùng **hoặc** trong `traLoi` của bình luận khác. Hàm `map` qua từng bình luận: đúng id thì thay bằng `hamDoi(cu)`; có `traLoi` thì **tự gọi lại chính nó** cho mảng `traLoi`; còn lại giữ nguyên. Kết quả luôn là **mảng mới** (bất biến). Nhờ vậy cả thích bình luận gốc lẫn thích câu trả lời đều dùng chung một hàm.

**Đếm bình luận** tính cả câu trả lời: `demBinhLuan` dùng `reduce` ([binhLuan.js:23-28](src/tienIch/binhLuan.js#L23-L28)), được dùng ở [PostCard.jsx:51](src/components/PostCard.jsx#L51), sắp xếp [xuLyBaiViet.js:32](src/tienIch/xuLyBaiViet.js#L32), trang cá nhân [TrangCaNhan.jsx:68](src/components/TrangCaNhan.jsx#L68).

**Component tự gọi lại chính nó:** `BinhLuan` vẽ các câu trả lời bằng chính `<BinhLuan laTraLoi />` ([BinhLuan.jsx:46-60](src/components/BinhLuan.jsx#L46-L60)). Có điều kiện `!laTraLoi` để câu trả lời không vẽ tiếp tầng nữa. `children` ([dòng 62](src/components/BinhLuan.jsx#L62)) là chỗ `KhungBinhLuan` nhét ô trả lời vào.

### 8.6. Câu hỏi vấn đáp về các chức năng mới

**❓ Cảm xúc của mình lưu ở đâu? Sao không làm state trong NutCamXuc?**
Lưu trong bài viết (`camXuc`, `daThich`, `likes`) thuộc state `posts` ở `App`. Nếu để trong `NutCamXuc` thì F5 mất, lọc "Đã thích" ở `App` không biết, và sắp xếp "nhiều lượt thích" cũng sai. `NutCamXuc` chỉ giữ thứ riêng của nó: thanh đang mở hay đóng ([NutCamXuc.jsx:12](src/components/NutCamXuc.jsx#L12)).

**❓ `useRef` trong NutCamXuc để làm gì, sao không dùng `useState`?**
Để nhớ mã hẹn giờ của `setTimeout` ([NutCamXuc.jsx:15](src/components/NutCamXuc.jsx#L15)), vì hủy hẹn giờ thì cần mã này. Đổi giá trị này **không cần vẽ lại giao diện**, nên dùng ref. Dùng state thì mỗi lần hẹn giờ lại vẽ lại vô ích.

**❓ Vì sao phải thu nhỏ ảnh trước khi lưu?**
Vì ảnh được lưu thành chuỗi trong localStorage, mà localStorage chỉ khoảng 5 MB. Một ảnh điện thoại vài MB thì lưu 1–2 tấm là đầy, và `useLuuTru` sẽ không lưu được nữa. Thu nhỏ còn khoảng 100 KB thì lưu được vài chục tấm.

**❓ `async` / `await` ở `xuLyChonAnh` là gì?**
Đọc tệp và vẽ ảnh tốn thời gian, trình duyệt làm việc này **bất đồng bộ** (không chờ). `thuNhoAnh` trả về một **Promise** (lời hứa sẽ có kết quả). `await` nghĩa là "chờ lời hứa xong rồi mới chạy dòng tiếp" ([KhungDangBai.jsx:75](src/components/KhungDangBai.jsx#L75)). Hàm có `await` phải khai báo `async`. `try / catch` bắt lỗi khi ảnh hỏng.

**❓ `stopPropagation()` làm gì?**
Sự kiện click "nổi bọt" từ thẻ con lên thẻ cha. Bấm vào ảnh thì lớp phủ (thẻ cha) cũng nhận click và đóng lại. `stopPropagation()` chặn sự kiện lan lên, nên bấm ảnh không đóng ([XemAnhLon.jsx:23](src/components/XemAnhLon.jsx#L23)).

**❓ Hàm đệ quy là gì? Cho ví dụ trong dự án.**
Là hàm tự gọi lại chính nó. `doiBinhLuan` ([binhLuan.js:16](src/tienIch/binhLuan.js#L16)) gọi lại chính nó để tìm trong mảng `traLoi`. Component `BinhLuan` cũng vẽ lại chính nó cho các câu trả lời ([BinhLuan.jsx:49](src/components/BinhLuan.jsx#L49)). Luôn cần **điều kiện dừng**: hết `traLoi` thì không gọi nữa.

**❓ Theo dõi: sao lại là mảng tên đăng nhập mà không phải true/false trong mỗi thành viên?**
Danh sách thành viên ở `thanhVien.js` là dữ liệu cố định, không phải state. Lưu riêng mảng `dangTheoDoi` thì gọn, dễ lưu localStorage, và kiểm tra bằng `includes`. Nó là state ở `App` vì 3 nơi cùng cần (Lifting State Up).

### 8.7. Thầy bảo sửa: bài tập các chức năng mới

| Thầy yêu cầu | Sửa dòng nào | Code mới |
|---|---|---|
| Thêm cảm xúc 🥰 "Thương thương" | sau [camXuc.js:17](src/tienIch/camXuc.js#L17) | thêm `{ loai: "thuongThuong", bieuTuong: "🥰", nhan: "Thương thương" },`: thanh cảm xúc tự có thêm nút (vì `map`) |
| Thanh cảm xúc mở nhanh hơn | [NutCamXuc.jsx:52](src/components/NutCamXuc.jsx#L52) | `henDoi(true, 400)` → `henDoi(true, 150)` |
| Đổi cảm xúc thì **không** cho, phải bỏ rồi chọn lại | trong `xuLyCamXuc`, trước [App.jsx:171](src/App.jsx#L171) | thêm `if (loaiCu && loaiCu !== loai) return post;` (đang có cảm xúc khác thì giữ nguyên) |
| Ảnh nhỏ hơn nữa (cạnh dài 600px) | [KhungDangBai.jsx:75](src/components/KhungDangBai.jsx#L75) | `await thuNhoAnh(tepAnh, 600)` |
| Bắt buộc có chữ, ảnh chỉ là thêm | [KhungDangBai.jsx:38](src/components/KhungDangBai.jsx#L38) | `const coTheDang = noiDungGon !== "";` |
| Bấm ảnh **không** phóng to | xóa [PostCard.jsx:225](src/components/PostCard.jsx#L225) và `onClick` ở [PostCard.jsx:221](src/components/PostCard.jsx#L221) | |
| Lưu bài xong tự chuyển sang mục Đã lưu | trong `xuLyLuuBai` [App.jsx:176-180](src/App.jsx#L176-L180) | thêm `setBoLoc("daLuu");` |
| Theo dõi tối đa 3 người | đầu hàm `xuLyTheoDoi`, trước [App.jsx:184](src/App.jsx#L184) | `if (!dangTheoDoi.includes(tenDangNhap) && dangTheoDoi.length >= 3) { alert("Chỉ theo dõi tối đa 3 người"); return; }` |
| Cho trả lời lồng nhiều tầng | [BinhLuan.jsx:46](src/components/BinhLuan.jsx#L46) và [KhungBinhLuan.jsx:40](src/components/KhungBinhLuan.jsx#L40) | bỏ `!laTraLoi &&`; trả lời gắn vào chính bình luận được bấm: `batDauTraLoi(blDuocBam, blDuocBam.id)` (phải đưa ô trả lời vào trong `BinhLuan`) |
| Bình luận chỉ đếm bình luận gốc | [binhLuan.js:25](src/tienIch/binhLuan.js#L25) | `(tong, binhLuan) => tong + 1` (hoặc `return baiViet.binhLuan.length`) |

---

## Phần 9. Buổi 8: React kết nối REST API (Chương 6, mục 2.1)

### 9.1. Đối chiếu bài của thầy với dự án

Bài của thầy đưa một `App.jsx` mẫu để **tham chiếu**, và ghi: *"Nếu tên component/hàm của lớp khác, đối chiếu và giữ logic tương ứng"*. Dự án mình đã có nhiều chức năng hơn bản mẫu (cảm xúc, bình luận, hashtag, lưu bài...). Nếu chép đè cả file thì sẽ **mất hết** những chức năng đó. Vì vậy mình **ghép đúng logic của thầy** vào `App.jsx` đang có.

| Tên trong bài của thầy | Tên trong dự án | Ở đâu |
|---|---|---|
| `src/services/postService.js`, `getPosts`, `sendPost` | **giữ nguyên tên** | [postService.js:58](src/services/postService.js#L58), [postService.js:67](src/services/postService.js#L67) |
| `loading`, `error` | `dangTaiApi`, `loiTaiApi` | [App.jsx:57-58](src/App.jsx#L57-L58) |
| `sending`, `sendError` | `dangGuiBai`, `loiGuiBai` | [App.jsx:60-61](src/App.jsx#L60-L61) |
| `controller` (AbortController) | `boHuy` | [App.jsx:125](src/App.jsx#L125) |
| `loadPosts` | `taiBaiViet` | [App.jsx:126](src/App.jsx#L126) |
| `handleAddPost`, `onAddPost`, `CreatePostForm` | `xuLyDangBai`, `khiDangBai`, `KhungDangBai` | [App.jsx:206](src/App.jsx#L206), [KhungDangBai.jsx:23](src/components/KhungDangBai.jsx#L23) |
| `topic`, `liked`, `comments` | `chuDe`, `daThich`, `binhLuan` | [postService.js:36-41](src/services/postService.js#L36-L41) |
| `setPosts(current => [...current, ...apiPosts])` | `setPosts(cu => ghepBaiApi(cu, baiApi))` (nối vào sau **và** bỏ bài trùng id) | [App.jsx:132](src/App.jsx#L132), [postService.js:84-88](src/services/postService.js#L84-L88) |

| Yêu cầu | Đã làm |
|---|---|
| Bài 1: lớp dịch vụ API | File mới [postService.js](src/services/postService.js#L1): `getPosts` (GET), `sendPost` (POST JSON), hàm ánh xạ |
| Bài 2: GET khi mở app, Loading / Error | `useEffect` ở [App.jsx:124-141](src/App.jsx#L124-L141), giao diện ở [HomePage.jsx:39-58](src/pages/HomePage.jsx#L39-L58) |
| Bài 2: POST khi đăng bài, Đang gửi / Lỗi gửi | `xuLyDangBai` là `async` ([App.jsx:206-243](src/App.jsx#L206-L243)), giao diện ở [CreatePostPage.jsx:44-45](src/pages/CreatePostPage.jsx#L44-L45) |
| Bài 3: form `await onAddPost(...)` | [KhungDangBai.jsx:42-59](src/components/KhungDangBai.jsx#L42-L59) |
| Bài 4: kiểm thử | Đã chạy cả 9 tình huống, đều đúng (xem 9.6) |
| Nâng cao A, B, C | Đều đã làm (xem 9.7) |

### 9.2. Bài 1: Lớp dịch vụ `postService.js`

**Vì sao tách ra file riêng?** Component chỉ lo **giao diện**. Việc "nói chuyện với server" (địa chỉ API, cách gửi, cách đọc kết quả) gom hết vào một chỗ. Sau này đổi sang API thật chỉ cần sửa file này, component giữ nguyên.

Đọc từng đoạn:

1. **Địa chỉ API** ([postService.js:13](src/services/postService.js#L13)) và số bài lấy về ([postService.js:14](src/services/postService.js#L14)).
2. **`getPosts(signal)`** ([postService.js:58-64](src/services/postService.js#L58-L64)):
   - `fetch(...)` gửi request **GET** (mặc định của `fetch` là GET). `?_limit=5` bảo server chỉ trả 5 bài.
   - `await` = chờ server trả lời rồi mới chạy dòng tiếp theo.
   - `if (!response.ok) throw ...` ([dòng 61](src/services/postService.js#L61)): server trả lỗi 404/500 thì **tự ném lỗi**, vì `fetch` không tự làm việc này.
   - `response.json()` ([dòng 62](src/services/postService.js#L62)): đổi chuỗi JSON thành mảng object JavaScript.
   - `data.map(anhXaBaiViet)` ([dòng 63](src/services/postService.js#L63)): đổi từng bài sang đúng cấu trúc `PostCard` cần.
3. **Hàm ánh xạ `anhXaBaiViet`** ([postService.js:27-43](src/services/postService.js#L27-L43)):

   | API trả về | Dự án cần | Cách đổi |
   |---|---|---|
   | `id: 1` | `id: "api-1"` | thêm tiền tố để **không trùng** id số của bài cục bộ ([dòng 29](src/services/postService.js#L29)) |
   | `userId: 1` | `author`, `username`, `avatar` | tự tạo "Thành viên 1", "thanhvien1", avatar-1.png ([dòng 30-32](src/services/postService.js#L30-L32)) |
   | (không có) | `thoiGianDang` | lùi về 3 ngày trước để bài API nằm **sau** bài mẫu ([dòng 34](src/services/postService.js#L34)) |
   | `body` | `content` | đổi tên trường ([dòng 35](src/services/postService.js#L35)) |
   | (không có) | `chuDe`, `likes`, `daThich`, `binhLuan` | điền giá trị mặc định ([dòng 36-41](src/services/postService.js#L36-L41)) |

4. **`sendPost(post)`** ([postService.js:67-80](src/services/postService.js#L67-L80)):
   - `method: "POST"` ([dòng 69](src/services/postService.js#L69)): gửi dữ liệu **lên** server.
   - `headers: { "Content-Type": "application/json" }` ([dòng 70](src/services/postService.js#L70)): báo server "phần thân tôi gửi là JSON".
   - `body: JSON.stringify({...})` ([dòng 71-76](src/services/postService.js#L71-L76)): đổi object thành **chuỗi JSON**, vì qua mạng chỉ gửi được chữ. Chỉ gửi `title`, `body`, `userId` (các trường JSONPlaceholder chấp nhận).
   - Server trả lại dữ liệu vừa gửi kèm `id: 101` ([dòng 79](src/services/postService.js#L79)).
5. **`goiApi`** ([postService.js:48-55](src/services/postService.js#L48-L55)): `fetch` chỉ ném lỗi khi **không kết nối được** (mất mạng, sai tên miền), với câu tiếng Anh "Failed to fetch". Hàm này đổi sang câu tiếng Việt. Lỗi `AbortError` (do mình chủ động hủy) thì ném lại nguyên vẹn để `App` nhận ra.

> 💡 **Hai loại lỗi khác nhau:** sai **tên miền** hoặc mất mạng → `fetch` ném lỗi → "Không kết nối được tới API". Sai **đường dẫn** (vd. `/postsss`) → server vẫn trả lời nhưng là 404 → `response.ok` là `false` → "Không tải được bài viết". Thầy có thể hỏi điểm này.

### 9.3. Bài 2: GET bằng `useEffect` (chạy khi mở app)

Luồng chạy ([App.jsx:124-141](src/App.jsx#L124-L141)):

1. `App` hiện lên lần đầu → React chạy effect (mảng phụ thuộc `[setPosts]` không bao giờ đổi, nên effect **chỉ chạy 1 lần**).
2. Tạo `boHuy = new AbortController()` ([dòng 125](src/App.jsx#L125)): cái "công tắc" để hủy request.
3. `setDangTaiApi(true)`, `setLoiTaiApi("")` → giao diện hiện "⏳ Đang tải bài viết từ API..." ([HomePage.jsx:39-40](src/pages/HomePage.jsx#L39-L40)).
4. `await getPosts(boHuy.signal)` ([dòng 130](src/App.jsx#L130)): chờ server.
5. **Thành công:** `setPosts(cu => ghepBaiApi(cu, baiApi))` ([dòng 132](src/App.jsx#L132)): **nối thêm** vào danh sách cũ, không thay thế. Đây là **functional update**: lấy `cu` (danh sách mới nhất) để tính danh sách mới.
6. **Thất bại:** `catch` → `setLoiTaiApi(loi.message)` ([dòng 134](src/App.jsx#L134)) → hiện "⚠️ ... Đang dùng dữ liệu mẫu." ([HomePage.jsx:56-58](src/pages/HomePage.jsx#L56-L58)). Bài mẫu vẫn còn nguyên vì mình chưa hề xóa chúng.
7. `finally` ([dòng 135-136](src/App.jsx#L135-L136)): **dù thành công hay lỗi** cũng tắt Loading.
8. **Cleanup** `return () => boHuy.abort()` ([dòng 140](src/App.jsx#L140)): nếu `App` bị gỡ trước khi server trả lời thì hủy request, để không gọi `setState` vào một component đã mất.

> ⚠️ **Vì sao tab Network thấy 2 lần GET?** Ở chế độ phát triển (`npm run dev`), `StrictMode` ([main.jsx:11](src/main.jsx#L11)) cố ý chạy effect → cleanup → effect lại một lần để phát hiện lỗi. Lần đầu bị `abort()` nên bị bỏ qua (`AbortError`, không báo lỗi). Bản build (GitHub Pages) chỉ GET 1 lần. Nhờ `ghepBaiApi` bỏ bài trùng id, dù có chạy 2 lần cũng không bị nhân đôi bài.

**Vì sao không viết `setPosts(baiApi)`?** Vì như vậy sẽ **thay hết** danh sách bằng 5 bài API: mất 7 bài mẫu, mất bài mình đã đăng, mất lượt thích và bình luận.

### 9.4. Bài 2: POST khi bấm Đăng bài

Luồng chạy từ con lên cha:

1. Bấm "📤 Đăng bài" → `xuLyDang` trong `KhungDangBai` ([KhungDangBai.jsx:42](src/components/KhungDangBai.jsx#L42)).
2. Validation Buổi 6 vẫn chạy trước: ô trống thì báo lỗi và dừng ([KhungDangBai.jsx:46-49](src/components/KhungDangBai.jsx#L46-L49)).
3. `await khiDangBai(noiDungGon, chuDe, anh, viTri)` ([KhungDangBai.jsx:51](src/components/KhungDangBai.jsx#L51)): gọi callback của cha **và chờ** kết quả.
4. Trong `App`, `xuLyDangBai` ([App.jsx:206](src/App.jsx#L206)):
   - `setDangGuiBai(true)` → hiện "⏳ Đang gửi bài viết lên API..." ([CreatePostPage.jsx:44](src/pages/CreatePostPage.jsx#L44)), nút đổi thành "⏳ Đang gửi..." và bị khóa ([KhungDangBai.jsx:191-192](src/components/KhungDangBai.jsx#L191-L192), qua prop `dangGui` ở [CreatePostPage.jsx:50](src/pages/CreatePostPage.jsx#L50)).
   - `await sendPost(...)` ([App.jsx:210](src/App.jsx#L210)).
   - **Lỗi:** `catch` → ghi câu lỗi, `return false` ([App.jsx:211-213](src/App.jsx#L211-L213)).
   - **Thành công:** tạo `baiVietMoi`, thêm vào **đầu** danh sách ([App.jsx:218-234](src/App.jsx#L218-L234)), bỏ bộ lọc ([App.jsx:236-241](src/App.jsx#L236-L241)), `return true` ([App.jsx:242](src/App.jsx#L242)). Buổi 10: trang `/create` nhận `true` thì `navigate("/")` về bảng tin ([App.jsx:249](src/App.jsx#L249)).
5. Về lại form: `if (thanhCong)` thì mới xóa trắng chữ và ảnh ([KhungDangBai.jsx:54-59](src/components/KhungDangBai.jsx#L54-L59)).

**Kỹ thuật dùng:** callback từ con lên cha (Props), Lifting State Up (`dangGuiBai` ở `App`, truyền xuống `KhungDangBai` qua prop `dangGui`), `async`/`await`, `try`/`catch`/`finally`, conditional rendering bằng `&&` và `? :`.

### 9.5. Bài 3: Form `await` callback

Trước Buổi 8, form gọi `khiDangBai(...)` rồi **xóa trắng ngay**. Giờ hàm submit được khai báo `async` ([KhungDangBai.jsx:42](src/components/KhungDangBai.jsx#L42)) để dùng được `await` ([dòng 51](src/components/KhungDangBai.jsx#L51)). Có thêm `if (dangGui) return;` ([dòng 44](src/components/KhungDangBai.jsx#L44)) để bấm liên tục cũng không gửi trùng 2 bài.

### 9.6. Bài 4: Kết quả kiểm thử

| Thao tác | Kết quả |
|---|---|
| Mở ứng dụng | ✅ Hiện "Đang tải...", sau đó 7 bài mẫu + 5 bài API, "🌐 5 bài từ API · 💾 7 bài cục bộ" |
| Chặn mạng / đổi `API_URL` sai | ✅ Hiện "⚠️ Không kết nối được tới API... Đang dùng dữ liệu mẫu.", 7 bài mẫu vẫn còn |
| Tạo bài hợp lệ | ✅ Request POST gửi đi với thân `{"title":"Học tập","body":"...","userId":1}`, bài mới ở đầu danh sách |
| Tạo bài rỗng | ✅ "⚠️ Vui lòng nhập nội dung hoặc chọn ảnh." |
| Like hai lần | ✅ Tăng rồi giảm, chỉ bài được bấm |
| Lọc chủ đề / bài đã thích | ✅ Chạy (bài API thuộc chủ đề "Công nghệ") |
| Xem thêm / Thu gọn | ✅ Bài dài vẫn có nút (bài API cũng dài nên có nút) |
| Ẩn/hiện bảng tin, Form | ✅ Vẫn chạy |
| Footer góp ý | ✅ Vẫn chạy |

**Tự kiểm tra bằng DevTools (F12):** mở tab **Network**, lọc `jsonplaceholder`, tải lại trang sẽ thấy request GET. Đăng bài sẽ thấy request POST, bấm vào → tab **Payload** xem JSON đã gửi, tab **Response** xem `id: 101`. Muốn thử lỗi: ô **No throttling** → chọn **Offline**, rồi bấm "🔄 Tải lại từ API" hoặc đăng bài.

### 9.7. Bài tập nâng cao

**A. Nút "🔄 Tải lại từ API" có Loading riêng, không trùng id**
- State riêng `dangTaiLai` ([App.jsx:59](src/App.jsx#L59)), không dùng chung `dangTaiApi`.
- Hàm `taiLaiTuApi` ([App.jsx:191-202](src/App.jsx#L191-L202)) gọi khi **bấm nút**, nên viết trong hàm xử lý sự kiện, không dùng `useEffect`.
- Nút đổi chữ "⏳ Đang tải lại..." và bị khóa khi đang tải ([HomePage.jsx:47-54](src/pages/HomePage.jsx#L47-L54)).
- **Chống trùng:** `ghepBaiApi` ([postService.js:84-88](src/services/postService.js#L84-L88)) gom id đã có vào một `Set`, rồi `filter` chỉ giữ bài API **chưa có**. Bấm 10 lần vẫn chỉ có 5 bài API. F5 cũng không trùng, vì bài API đã lưu trong localStorage có cùng id.

**B. POST lỗi thì giữ nguyên nội dung form**
- `xuLyDangBai` trả `false` khi lỗi ([App.jsx:213](src/App.jsx#L213)), `true` khi thành công ([App.jsx:242](src/App.jsx#L242)).
- Form chỉ xóa khi `thanhCong` ([KhungDangBai.jsx:54-59](src/components/KhungDangBai.jsx#L54-L59)). Lỗi thì chữ và ảnh còn nguyên, có câu "Nội dung vẫn còn trong form, bấm Đăng bài để thử lại."

**C. Đếm bài API và bài cục bộ**
- Dữ liệu dẫn xuất ([App.jsx:94-95](src/App.jsx#L94-L95)): `posts.filter(laBaiTuApi).length`, không cần state mới. `laBaiTuApi` kiểm tra id có bắt đầu bằng `"api-"` không ([postService.js:20-22](src/services/postService.js#L20-L22)).
- Conditional rendering ([HomePage.jsx:39-46](src/pages/HomePage.jsx#L39-L46)): đang tải thì hiện Loading, xong thì hiện bộ đếm (`? :`). Chưa có bài API thì ghi "Chưa có bài từ API" thay vì "0 bài từ API" (`? :` lồng bên trong).

### 9.8. Trả lời câu hỏi cuối buổi

**❓ Tại sao `useEffect` được dùng cho GET, mà POST nên chạy khi người dùng submit Form?**
GET ở đây là việc **đồng bộ với bên ngoài** mỗi khi component hiện lên: mở app là phải có dữ liệu, không cần ai bấm gì. Đó đúng là việc của `useEffect`. Còn POST là **phản ứng với một hành động** của người dùng (bấm Đăng bài), nên đặt trong hàm xử lý sự kiện. Nếu đặt POST trong `useEffect` thì mỗi lần render có thể gửi lại, gây gửi trùng, và rất khó biết "khi nào thì nên gửi".

**❓ Vì sao cần kiểm tra `response.ok`?**
Vì `fetch` chỉ báo lỗi (ném lỗi) khi **không kết nối được**. Nếu server trả lời nhưng là lỗi (404 không tìm thấy, 500 lỗi server), `fetch` vẫn coi là "thành công". `response.ok` là `true` khi mã trạng thái từ 200 đến 299. Không kiểm tra thì app sẽ đọc trang lỗi như thể là dữ liệu và chạy sai ([postService.js:61](src/services/postService.js#L61), [postService.js:78](src/services/postService.js#L78)).

**❓ Tại sao phải ánh xạ dữ liệu JSONPlaceholder trước khi đưa vào PostCard?**
Vì API trả `{ id, userId, title, body }`, còn `PostCard` đọc `post.author`, `post.content`, `post.likes`, `post.binhLuan`... Không ánh xạ thì `PostCard` hiện trống, và lỗi khi gọi `post.binhLuan.length` (vì `undefined`). Ánh xạ ở một chỗ ([postService.js:27-43](src/services/postService.js#L27-L43)) giúp **không phải sửa PostCard**. Thêm tiền tố `"api-"` vào id để không trùng với bài cục bộ.

**❓ POST thành công có đồng nghĩa dữ liệu được lưu vĩnh viễn không?**
**Không.** JSONPlaceholder là API **giả lập**: nó trả về phản hồi giống thật (`id: 101`) nhưng **không lưu gì**. Gọi GET lại sẽ không thấy bài mình gửi. Muốn lưu thật phải có Backend và Database, mà Buổi 8 không làm phần đó.

**❓ Khi reload trang, bài vừa POST còn hay mất?**
- **Trên server:** mất (thật ra chưa bao giờ được lưu, như câu trên).
- **Trong app của mình:** **vẫn còn**, vì dự án đã lưu `posts` vào **localStorage** từ trước bằng `useLuuTru` ([App.jsx:38](src/App.jsx#L38)). Dữ liệu này chỉ nằm trong trình duyệt của máy mình: mở bằng máy khác hoặc xóa dữ liệu trình duyệt thì sẽ không thấy. Bản mẫu của thầy không có localStorage nên reload là mất.

### 9.9. Câu hỏi vấn đáp thêm

**❓ `async` / `await` là gì?**
Gọi API mất thời gian, nên `fetch` trả về một **Promise** (lời hứa sẽ có kết quả sau). Hàm có chữ `async` thì bên trong được dùng `await`, nghĩa là "chờ lời hứa xong rồi mới chạy dòng dưới". Trong lúc chờ, trình duyệt vẫn chạy bình thường (không bị đơ).

**❓ `try` / `catch` / `finally` để làm gì?**
`try` chứa đoạn có thể lỗi. Lỗi thì nhảy vào `catch` để xử lý (hiện câu báo lỗi). `finally` luôn chạy dù thành công hay lỗi, nên đặt việc tắt Loading ở đó ([App.jsx:136](src/App.jsx#L136), [App.jsx:215](src/App.jsx#L215)).

**❓ `JSON.stringify` và `response.json()` khác nhau sao?**
Ngược chiều nhau. `JSON.stringify` đổi **object → chuỗi** để gửi đi ([postService.js:71](src/services/postService.js#L71)). `response.json()` đổi **chuỗi → object** khi nhận về ([postService.js:62](src/services/postService.js#L62)).

**❓ AbortController là gì? Bỏ đi có sao không?**
Là công cụ để **hủy** một request đang chờ. Truyền `signal` vào `fetch`, khi gọi `abort()` thì `fetch` dừng và ném `AbortError`. Bỏ đi thì app vẫn chạy, nhưng nếu component bị gỡ trước khi server trả lời thì vẫn gọi `setState`, và ở StrictMode sẽ có 2 request cùng ghi vào state.

**❓ Vì sao bài mới thêm vào đầu (`[baiVietMoi, ...prev]`), còn bài API nối vào sau (`[...cu, ...baiMoi]`)?**
Bài mình vừa đăng phải thấy ngay ở trên cùng. Bài API là dữ liệu bổ sung, thầy yêu cầu giữ bài mẫu ở trước. Thứ tự hiển thị cuối cùng vẫn do `sapXepBaiViet` quyết định (theo `thoiGianDang`), nên bài API được đặt mốc 3 ngày trước để nằm sau bài mẫu.

### 9.10. Thầy bảo sửa: bài tập Buổi 8

| Thầy yêu cầu | Sửa dòng nào | Code mới |
|---|---|---|
| Lấy 10 bài thay vì 5 | [postService.js:14](src/services/postService.js#L14) | `const SO_BAI_LAY_VE = 10;` |
| Bài API thuộc chủ đề "Chia sẻ" | [postService.js:36](src/services/postService.js#L36) | `chuDe: "Chia sẻ",` |
| Dùng tiêu đề (`title`) làm nội dung | [postService.js:35](src/services/postService.js#L35) | `content: item.title,` |
| Nội dung = tiêu đề + thân bài | [postService.js:35](src/services/postService.js#L35) | `` content: `${item.title}. ${item.body}`, `` |
| Thử lỗi kết nối | [postService.js:13](src/services/postService.js#L13) | đổi thành `"https://sai-ten-mien.typicode.com/posts"` → "Không kết nối được tới API" |
| Thử lỗi 404 (`response.ok` sai) | [postService.js:13](src/services/postService.js#L13) | đổi thành `".../postsss"` → "Không tải được bài viết" |
| Bài API lên **đầu** danh sách | [postService.js:87](src/services/postService.js#L87) và [postService.js:34](src/services/postService.js#L34) | `return [...baiMoi, ...danhSachHienTai];` và `thoiGianDang: Date.now(),` (vì bảng tin xếp theo thời gian) |
| Gửi thêm tên tác giả trong POST | trong [postService.js:71-76](src/services/postService.js#L71-L76) | thêm `author: "Hoàng Ngọc",` vào object trong `JSON.stringify` |
| Hiện id server trả về sau khi đăng | [App.jsx:210](src/App.jsx#L210) | `const ketQua = await sendPost(...); alert("Server trả id: " + ketQua.id);` (`ketQua` khai báo bằng `let` ngoài `try` nếu cần dùng ở dưới) |
| Đăng xong ở lại trang Đăng bài (không về bảng tin) | xóa [App.jsx:249](src/App.jsx#L249) | (xóa dòng `if (thanhCong) navigate("/");`) |
| POST lỗi thì **xóa** form luôn (làm ngược bài B) | [KhungDangBai.jsx:54-59](src/components/KhungDangBai.jsx#L54-L59) | bỏ `if (thanhCong)`, luôn gọi `setNoiDung("")` và `setAnh(null)` |
| POST lỗi vẫn thêm bài vào bảng tin | [App.jsx:212-213](src/App.jsx#L212-L213) | xóa `return false;` (giữ dòng báo lỗi) → code chạy tiếp xuống phần thêm bài |
| Ẩn bộ đếm bài API / cục bộ | thay cả khối [HomePage.jsx:39-46](src/pages/HomePage.jsx#L39-L46) | `{dangTaiApi && <p className="trang-thai-api">⏳ Đang tải bài viết từ API...</p>}` (bỏ nhánh `: ( ... )`) |
| Không tự GET khi mở app, chỉ tải khi bấm nút | xóa effect [App.jsx:124-141](src/App.jsx#L124-L141) | đổi `useState(true)` ở [App.jsx:57](src/App.jsx#L57) thành `useState(false)` |

---

## Phần 10. Buổi 9: Bản đồ Mapbox, tài khoản, thống kê (Chương 6, mục 2.2)

Phần này gộp **2 loại yêu cầu**:
- **Yêu cầu của thầy (Buổi 9):** Letters Social Mini 4.0 → 4.1, tích hợp Mapbox. Có 5 nhiệm vụ: hiển thị bản đồ, hiện/ẩn bản đồ, chọn vị trí, hiển thị tọa độ, tìm kiếm địa điểm. Nâng cao: gắn vị trí vào bài đăng.
- **Yêu cầu thêm của lớp mình:** sidebar phải có các tài khoản đăng nhập được; sidebar trái thống kê bài nhiều 👍 / ❤️ và thống kê chủ đề; bản đồ nằm ở footer; đăng bài ghim được tọa độ (vd đi chơi Noel thì đăng ảnh kèm chỗ đi); mỗi tài khoản có ghim nhà.

Phạm vi đúng như thầy dặn: **không** đổi API, **không** Database, **không** Router / Firebase. Đăng nhập là giả lập (bấm là vào, không mật khẩu), dữ liệu vẫn lưu localStorage.

### 10.1. Đối chiếu bài của thầy với dự án

| Tên trong bài của thầy | Tên trong dự án | Ở đâu |
|---|---|---|
| `npm install mapbox-gl @mapbox/mapbox-gl-geocoder` | đã cài, có trong `package.json` | [package.json](package.json#L1) |
| `.env.local`: `VITE_MAPBOX_TOKEN=pk...` | đọc bằng `import.meta.env.VITE_MAPBOX_TOKEN` | [banDoService.js:9](src/services/banDoService.js#L9) |
| `src/components/MapView.jsx` | **giữ nguyên tên** | [MapView.jsx:24](src/components/MapView.jsx#L24) |
| `import * as mapboxgl from 'mapbox-gl/esm'` + CSS | giữ nguyên | [MapView.jsx:2-5](src/components/MapView.jsx#L2-L5) |
| `const HCM = [106.7009, 10.7769]` | `TRUNG_TAM_HCM` | [banDoService.js:15](src/services/banDoService.js#L15) |
| `useRef` container, `new mapboxgl.Map({...})` | `containerRef`, `mapRef` | [MapView.jsx:33-34](src/components/MapView.jsx#L33-L34), [MapView.jsx:54-60](src/components/MapView.jsx#L54-L60) |
| cleanup `map.remove()` | giữ nguyên | [MapView.jsx:98-103](src/components/MapView.jsx#L98-L103) |
| `new mapboxgl.Marker({ color: "#e63946" })` | giữ nguyên | [MapView.jsx:65](src/components/MapView.jsx#L65) |
| `map.on("click", e => { const { lng, lat } = e.lngLat; marker.setLngLat([lng, lat]) ... })` | giữ nguyên | [MapView.jsx:70-74](src/components/MapView.jsx#L70-L74) |
| `<MapView onLocationChange={setSelectedLocation} />` | **giữ nguyên tên** `setSelectedLocation` | [App.jsx:68](src/App.jsx#L68), [App.jsx:570](src/App.jsx#L570) → [Footer.jsx:76](src/components/Footer.jsx#L76) |
| Geocoder tìm "Chợ Bến Thành" | `MapboxGeocoder`, ưu tiên gần TP.HCM | [MapView.jsx:78-95](src/components/MapView.jsx#L78-L95) |

| Nhiệm vụ | Đã làm | Ở đâu |
|---|---|---|
| 1. Hiển thị bản đồ | Bản đồ streets-v12, tâm TP.HCM, zoom 11, có nút + / − | [MapView.jsx:50-62](src/components/MapView.jsx#L50-L62) |
| 2. Hiện / Ẩn bản đồ | Nút ở footer, `hienBanDo && <MapView/>` | [Footer.jsx:61-68](src/components/Footer.jsx#L61-L68), [Footer.jsx:72](src/components/Footer.jsx#L72), state [App.jsx:67](src/App.jsx#L67) |
| 3. Chọn vị trí | Bấm vào bản đồ → Marker đỏ chạy tới | [MapView.jsx:70-74](src/components/MapView.jsx#L70-L74) |
| 4. Hiển thị tọa độ | `📍 Tọa độ chọn: [106.7210, 10.7907] · tên chỗ đó` | [Footer.jsx:84-96](src/components/Footer.jsx#L84-L96), [banDoService.js:34-36](src/services/banDoService.js#L34-L36) |
| 5. Tìm kiếm địa điểm | Ô tìm kiếm Geocoder trên bản đồ | [MapView.jsx:78-95](src/components/MapView.jsx#L78-L95) |
| Nâng cao: gắn vị trí vào bài đăng | Nút "📍 Vị trí" trong khung đăng bài, bài hiện "📍 tại ..." | [KhungDangBai.jsx:139-145](src/components/KhungDangBai.jsx#L139-L145), [App.jsx:227](src/App.jsx#L227), [PostCard.jsx:202-217](src/components/PostCard.jsx#L202-L217) |

| Yêu cầu thêm của lớp | Đã làm | Ở đâu |
|---|---|---|
| Sidebar phải: tài khoản đăng nhập được, vào trang thành viên để đăng bài | Panel "🔐 Tài khoản" | [DanhSachTaiKhoan.jsx:8-43](src/components/DanhSachTaiKhoan.jsx#L8-L43), [App.jsx:374-378](src/App.jsx#L374-L378) |
| Sidebar trái: thống kê bài nhiều 👍 và ❤️, thống kê chủ đề | Panel "📊 Thống kê" | [BangThongKe.jsx:17-86](src/components/BangThongKe.jsx#L17-L86), [thongKe.js](src/tienIch/thongKe.js#L1) |
| Mapbox ở footer | Bản đồ chung có ghim nhà + bài viết | [Footer.jsx:54-111](src/components/Footer.jsx#L54-L111), [App.jsx:97-116](src/App.jsx#L97-L116) |
| Đăng bài ghim tọa độ | (như nâng cao ở trên) | |
| Mỗi tài khoản có ghim nhà | Thẻ "🏠 Nhà của ..." trên trang cá nhân, đổi được | [thanhVien.js:14](src/data/thanhVien.js#L14), [TrangCaNhan.jsx:118-151](src/components/TrangCaNhan.jsx#L118-L151) |

### 10.2. MapView: vì sao cần `useRef` và `useEffect`?

Mapbox GL **không phải thư viện React**. Nó là JavaScript thuần, tự vẽ bản đồ (bằng WebGL) vào **một thẻ `<div>` có sẵn**. React thì chỉ quản lý giao diện qua JSX. Vì vậy phải "bắc cầu":

1. **`useRef` lấy thẻ `<div>`:** `containerRef` ([MapView.jsx:33](src/components/MapView.jsx#L33)) được gắn vào `<div ref={containerRef}>` ([MapView.jsx:150](src/components/MapView.jsx#L150)). Sau khi React vẽ xong, `containerRef.current` chính là thẻ `<div>` thật trên trang.
2. **`useEffect` tạo bản đồ SAU khi `<div>` đã có:** [MapView.jsx:50-104](src/components/MapView.jsx#L50-L104). Nếu tạo bản đồ ngay trong thân hàm component thì lúc đó `<div>` chưa tồn tại, và mỗi lần render lại tạo thêm 1 bản đồ mới.
3. **Giữ đối tượng bản đồ trong `useRef`, không phải `useState`:** `mapRef`, `markerRef` ([MapView.jsx:34-35](src/components/MapView.jsx#L34-L35)). Đổi `ref.current` **không** làm component render lại, và đối tượng Map không phải thứ cần hiện ra bằng JSX.
4. **Cleanup `map.remove()`:** [MapView.jsx:98-103](src/components/MapView.jsx#L98-L103). Khi bấm "Ẩn bản đồ", `MapView` bị gỡ (unmount). Không gỡ bản đồ thì WebGL, sự kiện, bộ nhớ vẫn còn → càng bật tắt càng nặng (rò rỉ bộ nhớ).

**Vòng đời (lifecycle) khi bấm Hiện / Ẩn ở footer:**
- Bấm "🗺️ Hiện bản đồ" → `hienBanDo = true` → `{hienBanDo && <MapView/>}` ([Footer.jsx:72](src/components/Footer.jsx#L72)) → MapView **mount** → effect chạy → `new mapboxgl.Map(...)`.
- Bấm "✕ Ẩn bản đồ" → `hienBanDo = false` → MapView **unmount** → cleanup chạy → `map.remove()`.
- Hiện lại → tạo **bản đồ mới**. Vị trí đã chọn không mất vì nó nằm ở state của `App` ([App.jsx:68](src/App.jsx#L68)), không nằm trong MapView.

**Mảng phụ thuộc `[chiXem, coTimKiem]`** ([MapView.jsx:104](src/components/MapView.jsx#L104)): bản đồ chỉ tạo lại khi đổi chế độ (chỉ xem / có tìm kiếm), không tạo lại mỗi lần cha render.

**Vì sao có `goiLaiRef`?** ([MapView.jsx:44-47](src/components/MapView.jsx#L44-L47)) Sự kiện `click` chỉ đăng ký **1 lần** lúc tạo bản đồ. Nếu dùng thẳng `onLocationChange` thì sự kiện nhớ mãi hàm của lần render đầu (hàm "cũ"). Lưu hàm mới nhất vào ref thì lúc bấm luôn gọi đúng hàm hiện tại, mà không phải xóa bản đồ đi tạo lại.

**3 effect trong MapView, mỗi cái 1 việc:**
| Effect | Việc | Chạy lại khi |
|---|---|---|
| [MapView.jsx:50-104](src/components/MapView.jsx#L50-L104) | Tạo bản đồ, Marker đỏ, sự kiện click, Geocoder; cleanup `map.remove()` | `chiXem`, `coTimKiem` đổi |
| [MapView.jsx:108-118](src/components/MapView.jsx#L108-L118) | Đưa Marker đỏ tới `viTri` (cha đổi vị trí, hoặc xóa vị trí thì gỡ Marker) | `viTri` đổi |
| [MapView.jsx:123-135](src/components/MapView.jsx#L123-L135) | Vẽ các ghim nhà / bài viết, có popup | dữ liệu `cacDiem` đổi (so bằng chuỗi JSON ở [MapView.jsx:122](src/components/MapView.jsx#L122)) |

### 10.3. Luồng chọn vị trí (đúng sơ đồ trong slide)

**Map Click → Get Coords → Move Marker → Callback → React State → Update UI**

1. **Map Click:** người dùng bấm vào bản đồ, Mapbox gọi hàm ở [MapView.jsx:70](src/components/MapView.jsx#L70).
2. **Get Coords:** `const { lng, lat } = event.lngLat;` ([MapView.jsx:71](src/components/MapView.jsx#L71)).
3. **Move Marker:** `marker.setLngLat([lng, lat]).addTo(map)` ([MapView.jsx:72](src/components/MapView.jsx#L72)).
4. **Callback:** `goiLaiRef.current?.({ ten: null, lng, lat })` ([MapView.jsx:73](src/components/MapView.jsx#L73)) = gọi `onLocationChange` của cha. Ở footer, cha truyền `onLocationChange={khiDoiViTri}` ([Footer.jsx:76](src/components/Footer.jsx#L76)) và `khiDoiViTri` chính là `setSelectedLocation` của App ([App.jsx:570](src/App.jsx#L570)).
5. **React State:** `setSelectedLocation` là hàm `chonViTri` của custom hook `useChonViTri` ([useChonViTri.js:16-32](src/tienIch/useChonViTri.js#L16-L32)): `setViTri` ngay để hiện tọa độ, rồi gọi `layTenDiaDiem` (fetch, giống Buổi 8) để lấy **tên** chỗ đó ([banDoService.js:23-31](src/services/banDoService.js#L23-L31)).
6. **Update UI:** state đổi → App render lại → Footer hiện `📍 Tọa độ chọn: [lng, lat] · tên` ([Footer.jsx:84-96](src/components/Footer.jsx#L84-L96)).

> **Lưu ý thứ tự `[lng, lat]`:** Mapbox luôn dùng **[kinh độ, vĩ độ]**, ngược với Google Maps (vĩ độ trước). TP.HCM là `[106.7009, 10.7769]`: 106 là kinh độ, 10 là vĩ độ.

**Tìm kiếm (Geocoder)** đi gần giống: gõ "Chợ Bến Thành" → chọn kết quả → sự kiện `result` ([MapView.jsx:90-94](src/components/MapView.jsx#L90-L94)) lấy `event.result.center` (cũng là `[lng, lat]`), dời Marker, rồi gọi callback **kèm tên** `place_name`, nên `useChonViTri` không cần fetch tên nữa ([useChonViTri.js:18](src/tienIch/useChonViTri.js#L18)).

**Vì sao `useChonViTri` có đoạn so sánh tọa độ** ([useChonViTri.js:27-31](src/tienIch/useChonViTri.js#L27-L31))? Fetch tên mất một lúc. Nếu trong lúc chờ người dùng bấm sang chỗ khác, tên trả về **muộn** của chỗ cũ không được ghi đè lên chỗ mới.

**Một hook, dùng 3 nơi:** bản đồ footer ([App.jsx:68](src/App.jsx#L68)), khung đăng bài ([KhungDangBai.jsx:30](src/components/KhungDangBai.jsx#L30)), đổi nhà ([TrangCaNhan.jsx:35](src/components/TrangCaNhan.jsx#L35)). Mỗi chỗ gọi hook thì có **state riêng**, không dính nhau.

### 10.4. Token Mapbox và bảo mật

- Token đặt trong file **`.env.local`** cạnh `package.json`: `VITE_MAPBOX_TOKEN=pk.xxxxx`. File mẫu: [.env.example](.env.example#L1).
- Vite chỉ đưa vào code các biến bắt đầu bằng **`VITE_`**, đọc bằng `import.meta.env.VITE_MAPBOX_TOKEN` ([banDoService.js:9](src/services/banDoService.js#L9)). Sửa `.env.local` thì phải chạy lại `npm run dev`.
- **Không dùng secret token (`sk.`) ở Front-end.** Code chỉ chấp nhận token bắt đầu bằng `pk.` ([banDoService.js:12](src/services/banDoService.js#L12)).
- **Không đưa `.env.local` lên GitHub:** `.gitignore` đã có dòng `*.local` ([.gitignore:13](.gitignore#L13)).
- Nhưng public token **vẫn nằm trong file JS** chạy ở trình duyệt (ai mở DevTools cũng thấy). Vì vậy trên trang Mapbox phải **giới hạn URL** (chỉ cho tên miền của mình dùng) và **theo dõi mức sử dụng**.
- **Chưa có token** thì `MapView` không tạo bản đồ mà hiện khung hướng dẫn (conditional rendering, [MapView.jsx:138-148](src/components/MapView.jsx#L138-L148)), app vẫn chạy bình thường.

### 10.5. Gắn vị trí vào bài đăng (nâng cao)

1. Trong khung đăng bài bấm **"📍 Vị trí"** → `setMoBanDo` bật/tắt ([KhungDangBai.jsx:171-178](src/components/KhungDangBai.jsx#L171-L178)) → `{moBanDo && <MapView coTimKiem .../>}` ([KhungDangBai.jsx:140-145](src/components/KhungDangBai.jsx#L140-L145)).
2. Bấm vào bản đồ hoặc tìm "Phố đi bộ Nguyễn Huệ" → `chonViTri` → hiện nhãn "📍 tên · [lng, lat]" có nút ✕ để bỏ ([KhungDangBai.jsx:128-137](src/components/KhungDangBai.jsx#L128-L137)).
3. Đăng → `khiDangBai(noiDungGon, chuDe, anh, viTri)` ([KhungDangBai.jsx:51](src/components/KhungDangBai.jsx#L51)) → App thêm `viTri` vào bài mới ([App.jsx:227](src/App.jsx#L227)). Thành công thì xóa vị trí và đóng bản đồ ([KhungDangBai.jsx:54-59](src/components/KhungDangBai.jsx#L54-L59)).
4. Bài có vị trí hiện nút **"📍 tại ..."** ([PostCard.jsx:203-212](src/components/PostCard.jsx#L203-L212)); bấm thì mở bản đồ nhỏ **chỉ xem** (`chiXem`, không chọn được) ([PostCard.jsx:213-217](src/components/PostCard.jsx#L213-L217)).
5. Bài có vị trí cũng thành **ghim xanh dương** trên bản đồ footer ([App.jsx:107-115](src/App.jsx#L107-L115)).

Vị trí chỉ lưu `{ ten, lng, lat }` trong bài viết (localStorage), **không gửi lên API** (thầy dặn không đổi API: `sendPost` vẫn chỉ gửi nội dung và chủ đề, [App.jsx:210](src/App.jsx#L210)).

### 10.6. Đăng nhập tài khoản và dữ liệu riêng từng người

**Trước Buổi 9**, người dùng ghi cứng là `hoangngoc`. **Bây giờ** tên đăng nhập là **state** của App, lưu localStorage để F5 vẫn nhớ ([App.jsx:42](src/App.jsx#L42)). Từ tên đó tìm ra thông tin đầy đủ bằng `timNguoiDung` ([nguoiDungHienTai.js:20-25](src/data/nguoiDungHienTai.js#L20-L25), gọi ở [App.jsx:82](src/App.jsx#L82)).

**Đăng nhập ở đâu?**
- Panel "🔐 Tài khoản" ở sidebar phải ([DanhSachTaiKhoan.jsx:15-39](src/components/DanhSachTaiKhoan.jsx#L15-L39)): tài khoản đang dùng hiện nhãn "Đang dùng", các tài khoản khác có nút "Đăng nhập" (`? :`, [DanhSachTaiKhoan.jsx:25-36](src/components/DanhSachTaiKhoan.jsx#L25-L36)).
- Trang Thành viên: mỗi thẻ có thêm nút "🔑 Đăng nhập" ([TrangThanhVien.jsx:60-66](src/components/TrangThanhVien.jsx#L60-L66)).
- Menu tài khoản trên đầu trang: "🔐 Đổi tài khoản" mở trang Thành viên ([App.jsx:456](src/App.jsx#L456)).

**Bấm Đăng nhập thì chạy gì?** `dangNhap` ([App.jsx:374-378](src/App.jsx#L374-L378)): đổi tài khoản, bỏ bộ lọc cũ (vì "Bài của tôi", "Đã lưu" của người trước không còn đúng), rồi mở **trang cá nhân** của người đó. Trang của chính mình có khung đăng bài ([TrangCaNhan.jsx:153-156](src/components/TrangCaNhan.jsx#L153-L156)), nên đăng nhập xong là đăng bài được ngay, bài mang tên người đó ([App.jsx:220-222](src/App.jsx#L220-L222)).

**Vấn đề:** trước đây mỗi bài lưu `daThich: true/false`. Đổi sang tài khoản khác thì vẫn thấy "đã thích", sai! **Cách sửa: lưu "AI đã làm gì", rồi tính ra cho người đang đăng nhập:**

| Lưu trong bài (dữ liệu gốc) | Tính ra khi hiển thị (dữ liệu dẫn xuất) |
|---|---|
| `camXucCua: { hoangngoc: "yeuThich", minhanh: "thich" }` | `daThich`, `camXuc` của mình |
| `demCamXuc: { thich: 3, yeuThich: 5 }` | biểu tượng nhiều nhất "❤️👍" ([camXuc.js:66-73](src/tienIch/camXuc.js#L66-L73)) |
| `nguoiLuu: ["hoangngoc"]` | `daLuu` của mình |
| bình luận: `nguoiThich: ["quocbao"]` | `daThich` của bình luận |

- Hàm tính: `xemTheoTaiKhoan` ([taiKhoan.js:10-19](src/tienIch/taiKhoan.js#L10-L19)), bình luận lồng nhau dùng **đệ quy** ([taiKhoan.js:22-28](src/tienIch/taiKhoan.js#L22-L28)).
- Gọi ở [App.jsx:87](src/App.jsx#L87): `posts.map(post => xemTheoTaiKhoan(post, toi))`. Nhờ vậy `PostCard`, `NutCamXuc`, `BinhLuan` **không phải sửa**: chúng vẫn đọc `post.daThich`, `post.daLuu` như cũ.
- Đổi cảm xúc dùng hàm thuần `doiCamXuc` ([camXuc.js:38-63](src/tienIch/camXuc.js#L38-L63)): cập nhật cùng lúc `likes`, `demCamXuc`, `camXucCua` để 3 trường luôn khớp nhau.
- Theo dõi cũng riêng từng người: `theoDoiCua = { hoangngoc: ["minhanh"], ... }` ([App.jsx:44](src/App.jsx#L44)), mình đang theo dõi ai = `theoDoiCua[toi] ?? []` ([App.jsx:85](src/App.jsx#L85)).
- Đổi cấu trúc dữ liệu nên khóa localStorage đổi thành `letters-social:bai-viet-v2` ([App.jsx:38](src/App.jsx#L38)) để không đọc nhầm dữ liệu kiểu cũ.

### 10.7. Thống kê ở sidebar trái

Toàn bộ là **dữ liệu dẫn xuất** tính từ `posts`, không có state mới. Thích hay bỏ thích 1 bài là bảng thống kê tự đổi.

- **Top 👍 / ❤️:** `topBaiTheoCamXuc(ds, "thich")` và `(ds, "yeuThich")` ([thongKe.js:8-14](src/tienIch/thongKe.js#L8-L14)): `map` lấy số lượt loại đó từ `demCamXuc` → `filter` bỏ bài 0 lượt → `sort` giảm dần → `slice(0, 3)` lấy 3 bài.
- **Theo chủ đề:** `thongKeChuDe` ([thongKe.js:18-27](src/tienIch/thongKe.js#L18-L27)): với mỗi chủ đề, `filter` bài thuộc chủ đề, đếm số bài, `reduce` cộng tổng cảm xúc. Thanh dài theo tỉ lệ ([BangThongKe.jsx:73-75](src/components/BangThongKe.jsx#L73-L75)).
- Hai bảng xếp hạng vẽ bằng **1 vòng `map`** trên mảng cấu hình ([BangThongKe.jsx:5-8](src/components/BangThongKe.jsx#L5-L8), [BangThongKe.jsx:25-53](src/components/BangThongKe.jsx#L25-L53)): thêm bảng "😆 Haha nhiều nhất" chỉ cần thêm 1 dòng cấu hình.
- Chưa có lượt nào thì hiện "Chưa có lượt nào." (`? :`, [BangThongKe.jsx:31-50](src/components/BangThongKe.jsx#L31-L50)).
- **Bấm 1 bài** → `xemBaiViet` ([App.jsx:381-394](src/App.jsx#L381-L394)): về bảng tin, bỏ lọc, đợi React vẽ xong (`setTimeout`) rồi cuộn tới bài đó và cho nháy viền vàng.
- **Bấm 1 chủ đề** → `chonChuDeTuThongKe` ([App.jsx:397-403](src/App.jsx#L397-L403)): lọc bảng tin theo chủ đề đó (dùng lại state `chuDeDangChon` của Buổi 7).

### 10.8. Ghim nhà cho mỗi tài khoản

- Dữ liệu: mỗi thành viên có `nha: { ten, lng, lat }` ([thanhVien.js:14](src/data/thanhVien.js#L14)).
- Người dùng tự đổi nhà thì lưu vào state `nhaDaDoi` ([App.jsx:46](src/App.jsx#L46)), **ghi đè** lên nhà có sẵn khi tạo danh sách người dùng: `nha: nhaDaDoi[ten] ?? thanhVien.nha` ([xuLyChuoi.js:59](src/tienIch/xuLyChuoi.js#L59)). File dữ liệu gốc không bị sửa.
- Trang cá nhân hiện thẻ "🏠 Nhà của ..." với bản đồ chỉ xem ([TrangCaNhan.jsx:118-151](src/components/TrangCaNhan.jsx#L118-L151)). Trang **của mình** mới có nút "✏️ Đổi vị trí nhà" (`laTrangCuaToi && ...`, [TrangCaNhan.jsx:123-127](src/components/TrangCaNhan.jsx#L123-L127)).
- Đang đổi: bản đồ có tìm kiếm, chọn xong bấm "💾 Lưu vị trí nhà" → `khiDoiNha` báo lên App ([TrangCaNhan.jsx:37-41](src/components/TrangCaNhan.jsx#L37-L41) → [App.jsx:406-408](src/App.jsx#L406-L408)). Nút Lưu khóa khi chưa có tên chỗ mới ([TrangCaNhan.jsx:142](src/components/TrangCaNhan.jsx#L142)).
- Nhà của mọi người thành **ghim xanh lá** trên bản đồ footer ([App.jsx:98-106](src/App.jsx#L98-L106)), bấm ghim hiện popup "🏠 Nhà của ...". Popup dùng `setText` (không phải `setHTML`) để chữ người dùng nhập không thể chèn mã HTML ([MapView.jsx:130](src/components/MapView.jsx#L130)).

### 10.9. Câu hỏi vấn đáp Buổi 9

**❓ Vì sao không dùng `useState` để giữ đối tượng bản đồ?**
Đối tượng Map không hiện ra bằng JSX, và mỗi lần `setState` là component render lại. Dùng `useRef` thì giữ được giá trị qua các lần render mà không gây render lại ([MapView.jsx:34](src/components/MapView.jsx#L34)).

**❓ Bỏ `return () => map.remove()` thì sao?**
App vẫn chạy, nhưng mỗi lần ẩn/hiện bản đồ lại có thêm 1 bản đồ "ma" trong bộ nhớ (WebGL, sự kiện) không được dọn. Bật tắt nhiều lần thì trình duyệt chậm dần, có thể báo "Too many active WebGL contexts".

**❓ Bỏ mảng phụ thuộc của effect tạo bản đồ thì sao?**
Effect chạy sau **mỗi lần render**: bản đồ bị xóa và tạo lại liên tục (nhấp nháy, gọi Mapbox rất nhiều lần, tốn lượt dùng). Để `[]` thì chạy 1 lần, nhưng ESLint nhắc thiếu `chiXem`, `coTimKiem`.

**❓ `onLocationChange` là gì? Có giống Buổi 5 không?**
Giống hệt **callback con báo lên cha** của Buổi 5 (`onLike`). MapView (con) không giữ vị trí đã chọn mà gọi `onLocationChange(viTri)` để cha (App) `setState`. Đây là **Lifting State Up**: vị trí nằm ở App nên ẩn bản đồ đi vẫn không mất.

**❓ Tọa độ `[106.7009, 10.7769]` số nào là kinh độ?**
Số đầu, **106.7009 là kinh độ (lng)**, số sau **10.7769 là vĩ độ (lat)**. Mapbox luôn theo thứ tự `[lng, lat]`.

**❓ Token để trong `.env.local` thì người khác có thấy không?**
File `.env.local` không lên GitHub. Nhưng khi build, Vite **chép token vào file JS**, nên ai mở trang cũng xem được. Đó là lý do chỉ dùng public token `pk.` và phải giới hạn URL trên trang quản lý Mapbox.

**❓ Đăng nhập này có an toàn không?**
Không, đây là **giả lập** để học React (thầy dặn không làm Backend / Firebase). Đăng nhập thật cần server kiểm tra mật khẩu và cấp phiên đăng nhập.

**❓ Vì sao không lưu `daThich` vào bài nữa?**
Vì "đã thích" phụ thuộc **ai đang xem**. Lưu "ai đã thích gì" (`camXucCua`) rồi tính `daThich` cho người đang đăng nhập (dữ liệu dẫn xuất) thì đổi tài khoản là kết quả tự đúng, không cần sửa component con.

**❓ Bảng thống kê có state không?**
Không. Nó tính lại từ `posts` mỗi lần render ([BangThongKe.jsx:18](src/components/BangThongKe.jsx#L18), [BangThongKe.jsx:26](src/components/BangThongKe.jsx#L26)). Thêm state riêng thì phải tự đồng bộ với `posts`, dễ sai.

### 10.10. Thầy bảo sửa: bài tập Buổi 9

| Thầy yêu cầu | Sửa dòng nào | Code mới |
|---|---|---|
| Bản đồ mở ở Hà Nội | [banDoService.js:15](src/services/banDoService.js#L15) | `export const TRUNG_TAM_HCM = [105.8542, 21.0285];` |
| Phóng to hơn lúc mở | [MapView.jsx:30](src/components/MapView.jsx#L30) | `zoom = 13,` (mặc định của prop) |
| Đổi kiểu bản đồ sang vệ tinh / tối | [MapView.jsx:57](src/components/MapView.jsx#L57) | `"mapbox://styles/mapbox/satellite-streets-v12"` hoặc `"mapbox://styles/mapbox/dark-v11"` |
| Marker màu xanh | [MapView.jsx:65](src/components/MapView.jsx#L65) | `new mapboxgl.Marker({ color: "#2563eb" })` |
| Marker kéo thả được | [MapView.jsx:65](src/components/MapView.jsx#L65) | `new mapboxgl.Marker({ color: "#e63946", draggable: true })`, rồi thêm `marker.on("dragend", () => { const { lng, lat } = marker.getLngLat(); goiLaiRef.current?.({ ten: null, lng, lat }); });` |
| Bỏ nút + / − | xóa [MapView.jsx:62](src/components/MapView.jsx#L62) | |
| Hiện tọa độ 6 chữ số | [banDoService.js:35](src/services/banDoService.js#L35) | `toFixed(6)` |
| Bản đồ footer hiện sẵn khi mở trang | [App.jsx:67](src/App.jsx#L67) | `useState(true)` |
| Bỏ tìm kiếm ở footer | [Footer.jsx:79](src/components/Footer.jsx#L79) | xóa dòng `coTimKiem` |
| Tìm kiếm không giới hạn Việt Nam | [MapView.jsx:84](src/components/MapView.jsx#L84) | xóa dòng `countries: "vn",` |
| Tìm kiếm cả nước, không chỉ TP.HCM | [MapView.jsx:86](src/components/MapView.jsx#L86) | xóa dòng `bbox: VUNG_TPHCM,` (khi đó gõ "Chợ Bến Thành" có thể ra nhầm ở Hải Phòng, vì dữ liệu Mapbox ở Việt Nam còn thiếu) |
| Không lấy tên địa điểm khi bấm (chỉ tọa độ) | [useChonViTri.js:18](src/tienIch/useChonViTri.js#L18) | `return;` (bỏ `if (viTriMoi.ten)`) |
| Top 5 thay vì top 3 | [thongKe.js:8](src/tienIch/thongKe.js#L8) | `soLuong = 5` |
| Thêm bảng "😆 Haha nhiều nhất" | [BangThongKe.jsx:7](src/components/BangThongKe.jsx#L7) | thêm dòng `{ loai: "haha", tieuDe: "😆 Nhiều lượt Haha nhất", bieuTuong: "😆" },` |
| Mở app vào tài khoản khác | [nguoiDungHienTai.js:10](src/data/nguoiDungHienTai.js#L10) | `"minhanh"` (xóa localStorage hoặc bấm Đăng nhập nếu đã lưu tài khoản cũ) |
| Đăng nhập xong ở lại bảng tin | [App.jsx:377](src/App.jsx#L377) | `navigate("/");` |
| Không cho đổi nhà | xóa [TrangCaNhan.jsx:123-127](src/components/TrangCaNhan.jsx#L123-L127) | |
| Bài viết có vị trí tự mở bản đồ | [PostCard.jsx:47](src/components/PostCard.jsx#L47) | `useState(true)` |

---

## Phần 11. Giao diện Tết, sắp xếp lại trang và sửa lỗi điều hướng

### 11.1. Giao diện Tết Đinh Mùi 2027 🧧
- **2027 là năm Đinh Mùi, con Dê 🐐.** Mùng 1 Tết rơi vào Thứ Bảy, 06/02/2027.
- Thêm chủ đề chỉ cần **thêm 1 object** vào mảng `CAC_GIAO_DIEN` ([giaoDien.js:18-27](src/data/giaoDien.js#L18-L27)); không component nào phải viết `if (tet)` riêng, vì chúng đọc dữ liệu từ object (`nhanDauTrang`, `kyHieuRoi`, `loiChuc`...). Đây là cách làm **hướng dữ liệu**.
- Màu Tết (đỏ + vàng) chỉ là CSS đổi biến dưới `:root[data-giao-dien="tet"]` ([index.css:2711](src/index.css#L2711)). Banner có đèn lồng đung đưa ở sidebar phải ([RightSidebar.jsx:73](src/components/RightSidebar.jsx#L73), CSS [index.css:2803](src/index.css#L2803)). Chi tiết luồng chạy xem mục "🎨 Giao diện theo chủ đề" ở Phần 4.
- Sự kiện là mảng `CAC_SU_KIEN` hiển thị bằng `map()` ([RightSidebar.jsx:55-58](src/components/RightSidebar.jsx#L55-L58)): Đón năm mới 01/01/2027 và Tết 06/02/2027.

### 11.2. Thống kê nằm trên menu
- Chỉ **đổi thứ tự JSX** trong [LeftSidebar.jsx:49-56](src/components/LeftSidebar.jsx#L49-L56): `<BangThongKe/>` đặt trước `<nav className="side-menu">`. Không đổi state hay props nào.

### 11.3. Chân trang 2 cột: bản đồ bên trái, góp ý bên phải
- JSX: thẻ `<div className="luoi-chan-trang">` ([Footer.jsx:52](src/components/Footer.jsx#L52)) bọc 2 khối: bản đồ ([Footer.jsx:54-111](src/components/Footer.jsx#L54-L111)) và form góp ý ([Footer.jsx:113-150](src/components/Footer.jsx#L113-L150)).
- CSS Grid ([index.css:2886-2893](src/index.css#L2886-L2893)): `grid-template-columns: minmax(0, 2fr) minmax(260px, 1fr)` → bản đồ chiếm 2 phần, góp ý 1 phần (không nhỏ hơn 260px). Màn hình ≤ 800px thì đổi thành 1 cột (xếp chồng).
- Bản đồ đang ẩn thì hiện hộp gợi ý "Bấm Hiện bản đồ..." ([Footer.jsx:105-110](src/components/Footer.jsx#L105-L110)) để cột trái không bị trống.

### 11.4. Sửa lỗi: bấm "Đã lưu" rồi bấm "Bảng tin" vẫn chỉ hiện bài đã lưu 🐞
- **Lỗi:** "🔖 Đã lưu" đặt `boLoc = "daLuu"`, nhưng nút "🏠 Bảng tin" chỉ đổi màn hình (lúc đó còn dùng state `manHinh`), **không trả `boLoc` về `"tatCa"`**, nên bảng tin vẫn bị lọc.
- **Nguyên nhân gốc:** state bộ lọc nằm ở `App` (để ẩn/hiện bảng tin không mất lựa chọn), nên chuyển màn hình **không tự xóa** nó. Phải xóa bằng tay.
- **Cách sửa:** viết hàm dùng chung `datLaiBoLocBangTin()` ([App.jsx:254-259](src/App.jsx#L254-L259)): bỏ bộ lọc, bỏ chủ đề, bỏ từ khóa, hiện bảng tin. Mọi nút về bảng tin đều gọi nó, nên sửa 1 chỗ là đúng hết. **Từ Buổi 10:** nút "Bảng tin" ở menu trái, thanh dưới và nút quay lại gọi `moBangTin` ([App.jsx:263-266](src/App.jsx#L263-L266): bỏ lọc rồi `navigate("/")`); NavLink "Trang chủ" gọi thẳng `datLaiBoLocBangTin` ([App.jsx:459](src/App.jsx#L459)).
- Bấm chủ đề trong bảng thống kê thì bỏ lọc "Đã lưu" ([App.jsx:400](src/App.jsx#L400)).
- **Kiểm tra bằng trình duyệt (11/11 đạt):** Đã lưu → Bảng tin; Đã lưu → Thành viên → Bảng tin; Đã lưu → Trang của tôi → Bảng tin; Đã lưu → Đăng bài; nút Bảng tin trên header; ẩn bảng tin → Bảng tin; tìm kiếm vẫn lọc đúng; thanh dưới điện thoại.
- Gõ ô tìm kiếm **không** gọi `datLaiBoLocBangTin` (chỉ `navigate("/")` trong `xuLyDoiTuKhoa`), nên từ khóa không bị xóa khi đang tìm.

### 11.5. Câu hỏi vấn đáp
**❓ Thêm chủ đề "Trung Thu" thì sửa ở đâu?**
Thêm 1 object vào `CAC_GIAO_DIEN` ([giaoDien.js:8](src/data/giaoDien.js#L8)) và thêm khối CSS `:root[data-giao-dien="trungthu"] { ... }`. Nút đổi giao diện và menu tự có thêm lựa chọn, vì chúng dùng `map()` và `giaoDienKeTiep`.

**❓ Vì sao lỗi "Đã lưu" xảy ra? Sửa ở đâu?**
Bộ lọc là state ở `App`, chuyển màn hình không xóa nó. Sửa bằng hàm `datLaiBoLocBangTin()`; từ Buổi 10 hàm `moBangTin` ([App.jsx:263-266](src/App.jsx#L263-L266)) gọi nó rồi `navigate("/")`.

**❓ Vì sao không sửa ngay trong `LeftSidebar`?**
`LeftSidebar` không giữ state `boLoc` (state nằm ở cha). Hơn nữa có 4 nơi dẫn về bảng tin, sửa ở hàm chung trong `App` thì không bị sót nơi nào.

### 11.6. Thầy bảo sửa
| Thầy yêu cầu | Sửa dòng nào | Code mới |
|---|---|---|
| Mặc định mở bằng giao diện Tết | [giaoDien.js:39](src/data/giaoDien.js#L39) | `export const GIAO_DIEN_MAC_DINH = "tet";` (xóa localStorage nếu đã lưu chủ đề cũ) |
| Đổi lời chúc Tết | [giaoDien.js:26](src/data/giaoDien.js#L26) | `loiChuc: "🧧 Vạn Sự Như Ý!",` |
| Tết chỉ rơi hoa mai | [giaoDien.js:24](src/data/giaoDien.js#L24) | `kyHieuRoi: ["🌼"],` |
| Bản đồ và góp ý rộng bằng nhau | [index.css:2888](src/index.css#L2888) | `grid-template-columns: 1fr 1fr;` |
| Menu lại nằm trên thống kê | [LeftSidebar.jsx:49-54](src/components/LeftSidebar.jsx#L49-L54) | chuyển khối `<BangThongKe ... />` xuống dưới `</nav>` |
| Bấm Bảng tin giữ nguyên chủ đề đang lọc | [App.jsx:256](src/App.jsx#L256) | xóa dòng `setChuDeDangChon(TAT_CA_CHU_DE);` |

---

## Phần 12. Buổi 10: React Router và SPA (Chương 7)

> Bài của thầy: Letters Social Mini 4.1 → **5.0**. Tạo 5 URL `/`, `/create`, `/map`, `/profile`, `/about`; menu bằng `NavLink`; dữ liệu bài viết vẫn giữ ở `App` để chuyển trang không mất State. Không làm Dynamic Route (`useParams`), Firebase, Redux, Backend (để Buổi 11).

### 12.1. SPA, Route, Page, Link, NavLink là gì? (giải thích bằng lời)

- **SPA (Single Page Application):** cả ứng dụng chỉ có **1 file HTML**. Bấm menu thì JavaScript đổi phần nội dung và đổi URL trên thanh địa chỉ, **trình duyệt không tải lại trang**. Vì không tải lại nên state đang có (bài viết, lượt thích, bộ lọc) **không mất**.
- **Route:** một luật "URL này thì vẽ component kia", ví dụ `<Route path="/map" element={<MapPage/>} />` ([App.jsx:507](src/App.jsx#L507)).
- **Routes:** hộp chứa các Route, nhìn URL hiện tại rồi chọn **đúng 1** Route khớp để vẽ ([App.jsx:477-552](src/App.jsx#L477-L552)).
- **Page:** component đại diện cho cả một trang, đặt trong thư mục `src/pages/`. Page chủ yếu **sắp xếp** các component có sẵn (NewsFeed, KhungDangBai, MapView...) chứ không giữ dữ liệu chung.
- **Link:** thẻ `<a>` "thông minh": bấm vào thì đổi URL **mà không tải lại trang** (thẻ `<a href>` thường thì tải lại cả trang → mất state).
- **NavLink:** giống Link nhưng **tự biết mình có đang được chọn không** (`isActive`), dùng cho menu để tô màu mục đang xem ([Navigation.jsx:28](src/components/Navigation.jsx#L28)).
- **BrowserRouter:** bọc ngoài cùng ([main.jsx:12-14](src/main.jsx#L12-L14)), theo dõi URL của trình duyệt và cung cấp cho mọi Route / Link / NavLink bên trong.
- **useNavigate():** hook trả về hàm `navigate("/duong-dan")` để **chuyển trang bằng code** ([App.jsx:75](src/App.jsx#L75)), ví dụ đăng bài xong tự về trang chủ. Link / NavLink thì chuyển trang khi **người dùng bấm**.
- **useLocation():** hook cho biết URL hiện tại (`pathname`) ([App.jsx:76](src/App.jsx#L76)).

| Của React Router (`react-router-dom`) | Mình tự viết |
|---|---|
| `BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink`, `useNavigate`, `useLocation` | `Navigation`, `HomePage`, `CreatePostPage`, `MapPage`, `ProfilePage`, `AboutPage`, `HelpPage`, `NotFoundPage`, `handleAddPost`, `moBangTin`, `moTrangCaNhan` |

### 12.2. Đối chiếu bài của thầy với dự án

Thầy có dặn: *"Nếu phiên bản trên máy khác tên Props/hàm, đối chiếu trước khi thay App.jsx."* Dự án của mình đã có nhiều chức năng hơn bản 4.1 mẫu (tài khoản, cảm xúc, bình luận, bản đồ, giao diện...), nên **không chép đè App.jsx** của thầy (sẽ mất hết các chức năng đó) mà **ghép Router vào App đang có**.

| Bước của thầy | Trong dự án | Ở đâu |
|---|---|---|
| `npm install react-router-dom` | Đã cài (bản 7) | [package.json](package.json#L1) |
| Bước 1: bọc `<BrowserRouter>` trong main.jsx | Giữ nguyên, thêm `basename` để chạy được trên GitHub Pages (xem 12.7) | [main.jsx:12-14](src/main.jsx#L12-L14) |
| Bước 2: `Navigation.jsx` với `items`, `NavLink`, `end`, class `nav-link active` | **Giữ đúng tên** `items`, `NavLink`, `end`, `isActive`. Thêm biểu tượng, thêm "Thành viên" và "Trợ giúp" | [Navigation.jsx:9-17](src/components/Navigation.jsx#L9-L17), [Navigation.jsx:23-33](src/components/Navigation.jsx#L23-L33) |
| Bước 3: `pages/HomePage.jsx` | Bảng tin chuyển từ App sang đây | [HomePage.jsx:11](src/pages/HomePage.jsx#L11) |
| `pages/CreatePostPage.jsx` (`onAddPost`, `sending`, `sendError`) | **Giữ đúng tên props** của thầy, bên trong dùng `KhungDangBai` có sẵn | [CreatePostPage.jsx:14](src/pages/CreatePostPage.jsx#L14) |
| `pages/MapPage.jsx` (`onChooseLocation`) | **Giữ tên** `onChooseLocation`, dùng `MapView` có sẵn | [MapPage.jsx:12](src/pages/MapPage.jsx#L12) |
| `pages/ProfilePage.jsx` (hồ sơ mẫu "Nguyễn Văn A") | Đề yêu cầu "trang cá nhân về nhà phát triển" → hồ sơ thật của nhà phát triển, dữ liệu ở file riêng | [ProfilePage.jsx:9](src/pages/ProfilePage.jsx#L9), [nhaPhatTrien.js:6](src/data/nhaPhatTrien.js#L6) |
| `pages/AboutPage.jsx` | Có thêm bảng các trang của ứng dụng | [AboutPage.jsx:16](src/pages/AboutPage.jsx#L16) |
| Bước 4: App có `<Routes>`, `useNavigate`, `posts` ở App | Thêm `Routes` vào App đang có; `posts` vẫn ở App (lưu localStorage) | [App.jsx:477-552](src/App.jsx#L477-L552), [App.jsx:38](src/App.jsx#L38) |
| `handleAddPost`: gửi API xong `navigate("/")` | **Giữ tên** `handleAddPost`, gọi lại `xuLyDangBai` của Buổi 8 rồi `navigate("/")` | [App.jsx:247-251](src/App.jsx#L247-L251) |
| `<Route path="*" element={<p>Không tìm thấy trang.</p>}/>` | Làm thành trang `NotFoundPage` có nút về Trang chủ | [App.jsx:551](src/App.jsx#L551), [NotFoundPage.jsx:7](src/pages/NotFoundPage.jsx#L7) |
| Bước 5: CSS `.nav`, `.nav-link`, `.active` | **Giữ tên class**, màu lấy từ biến CSS để đổi theo giao diện Giáng Sinh / Tết / Tối | [index.css:2947-2978](src/index.css#L2947-L2978) |

**Vì sao `MapPage` không có state `point` như bài thầy?** Vị trí đã chọn **đã có sẵn ở App** (`viTriDaChon`, [App.jsx:68](src/App.jsx#L68)), dùng chung với bản đồ ở Footer và trang Đăng bài. Thêm `point` nữa là có **2 bản sao** của cùng một dữ liệu, dễ bị lệch nhau. Nên `MapPage` chỉ **đọc** `viTriDaChon` và gọi `onChooseLocation` ([MapPage.jsx:24-30](src/pages/MapPage.jsx#L24-L30)).

**Vì sao HomePage không có checkbox "Chỉ xem bài đã thích" như bài thầy?** Dự án đã có nút lọc "Đã thích" từ Buổi 7 (state `boLoc`), làm đúng việc đó.

**Ngoài 5 trang của thầy, dự án có thêm:**
- `/help`: trang Trợ giúp (bài nâng cao A) ([App.jsx:518](src/App.jsx#L518)).
- `/thanh-vien` và `/trang-ca-nhan`: trước đây chuyển bằng state `manHinh`, nay là Route để nút Back / Forward chạy đúng ([App.jsx:520](src/App.jsx#L520), [App.jsx:533](src/App.jsx#L533)). Trang cá nhân của **ai** thì vẫn nhớ bằng state `tenDangNhapDangXem` ([App.jsx:65](src/App.jsx#L65)); Buổi 11 sẽ đưa tên lên URL bằng Dynamic Route (`/user/:id` + `useParams`).

### 12.3. Các trang và Route

| URL | Page | Route ở | Có gì |
|---|---|---|---|
| `/` | `HomePage` | [App.jsx:479](src/App.jsx#L479) | Bảng tin, GET API, Thích, lọc chủ đề, sắp xếp, tìm kiếm |
| `/create` | `CreatePostPage` | [App.jsx:495](src/App.jsx#L495) | Form + validation, POST API, đăng xong về `/` |
| `/map` | `MapPage` | [App.jsx:507](src/App.jsx#L507) | Mapbox, ghim nhà + bài viết, Geocoder, chọn tọa độ |
| `/profile` | `ProfilePage` | [App.jsx:516](src/App.jsx#L516) | Hồ sơ nhà phát triển |
| `/about` | `AboutPage` | [App.jsx:517](src/App.jsx#L517) | Giới thiệu ứng dụng |
| `/help` | `HelpPage` | [App.jsx:518](src/App.jsx#L518) | Trợ giúp (nâng cao A) |
| `/thanh-vien` | `TrangThanhVien` | [App.jsx:520](src/App.jsx#L520) | Danh sách thành viên |
| `/trang-ca-nhan` | `TrangCaNhan` | [App.jsx:533](src/App.jsx#L533) | Trang cá nhân, nhà trên bản đồ |
| URL sai | `NotFoundPage` | [App.jsx:551](src/App.jsx#L551) | "Không tìm thấy trang" |

**Header, Navigation, 2 sidebar, Footer nằm NGOÀI `<Routes>`** nên trang nào cũng có; chỉ cột giữa đổi theo URL.

### 12.4. Luồng chạy khi bấm menu (và vì sao không mất State)

1. Người dùng bấm "🗺️ Bản đồ" trên menu → `NavLink to="/map"` ([Navigation.jsx:23-33](src/components/Navigation.jsx#L23-L33)).
2. React Router đổi URL thành `.../map` **bằng History API**, không gửi yêu cầu tải lại trang lên server.
3. `<Routes>` thấy URL đổi → chọn `<Route path="/map">` → **gỡ** `HomePage` (unmount), **gắn** `MapPage` (mount) ([App.jsx:477-552](src/App.jsx#L477-L552)).
4. `App` **không** bị gỡ, nên state `posts`, `boLoc`, `viTriDaChon`... vẫn còn nguyên.
5. Quay lại `/` → `HomePage` được gắn lại, đọc `posts` từ App → bài đã Thích vẫn hiện là đã Thích.
6. NavLink tự tính `isActive` → "Bản đồ" có class `nav-link active` ([Navigation.jsx:28](src/components/Navigation.jsx#L28), CSS [index.css:2974](src/index.css#L2974)).

**`end` để làm gì?** ([Navigation.jsx:27](src/components/Navigation.jsx#L27)) NavLink mặc định coi "/" là **tiền tố** của mọi đường dẫn, nên "/map", "/create" cũng làm "Trang chủ" sáng lên. `end` bắt phải **khớp đúng** "/" mới sáng.

**Cuộn lên đầu khi đổi trang:** `useEffect` theo dõi `pathname` ([App.jsx:144-146](src/App.jsx#L144-L146)). SPA không tải lại trang nên trình duyệt không tự cuộn lên đầu như web thường.

### 12.5. Luồng đăng bài ở `/create`

1. `CreatePostPage` mount → `useEffect` đưa con trỏ vào ô nhập qua ref ([CreatePostPage.jsx:15](src/pages/CreatePostPage.jsx#L15), [CreatePostPage.jsx:18-20](src/pages/CreatePostPage.jsx#L18-L20)).
2. Bấm "📤 Đăng bài" → `KhungDangBai` kiểm tra rỗng (validation), rồi `await khiDangBai(...)` (= `onAddPost` = `handleAddPost` của App).
3. `handleAddPost` ([App.jsx:247-251](src/App.jsx#L247-L251)) gọi `xuLyDangBai` ([App.jsx:206](src/App.jsx#L206)): gửi POST lên API (Buổi 8).
4. **Thành công** → thêm bài vào **đầu** `posts`, trả `true` ([App.jsx:242](src/App.jsx#L242)) → `navigate("/")` → về bảng tin thấy bài mới ngay đầu.
5. **Lỗi** → trả `false` ([App.jsx:213](src/App.jsx#L213)) → ở lại `/create`, form **giữ nguyên nội dung**, hiện câu báo lỗi (`sendError`).

Đăng bài trên **trang cá nhân** thì dùng thẳng `xuLyDangBai` (không `navigate`), nên đăng xong vẫn ở lại trang cá nhân.

### 12.6. Bài tập nâng cao

**A. Thêm trang `/help` và liên kết menu.**
- Page: [HelpPage.jsx:38](src/pages/HelpPage.jsx#L38). Câu hỏi là mảng dữ liệu, hiển thị bằng `map()`; dùng thẻ `<details>` của HTML để bấm mở / đóng ([HelpPage.jsx:45](src/pages/HelpPage.jsx#L45)), không cần state.
- Route: [App.jsx:518](src/App.jsx#L518). Menu: thêm 1 dòng vào mảng `items` ([Navigation.jsx:9-17](src/components/Navigation.jsx#L9-L17)), NavLink tự tạo nhờ `map()`.

**B. NavLink hiển thị trạng thái đang chọn rõ hơn.**
- `className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}` ([Navigation.jsx:28](src/components/Navigation.jsx#L28)).
- CSS: nền đỏ đậm (theo màu giao diện), chữ trắng, **gạch chân vàng** ([index.css:2974](src/index.css#L2974)).
- Menu trái cũng dùng NavLink ([LeftSidebar.jsx:59-66](src/components/LeftSidebar.jsx#L59-L66)); "Bảng tin" chỉ sáng khi đúng "/" **và** không đang lọc "Đã lưu".

**C. Chọn vị trí ở `/map` rồi sang `/create`: vị trí có được gắn vào bài viết mới không?**
- **Có.** Vị trí nằm ở state của **App** ([App.jsx:68](src/App.jsx#L68)), không nằm trong MapPage, nên chuyển trang (MapPage bị unmount) vẫn còn.
- `/map` có nút "✏️ Đăng bài tại vị trí này" (`Link to="/create"`, [MapPage.jsx:41](src/pages/MapPage.jsx#L41)).
- `/create` nhận `viTriTuBanDo` và báo cho người dùng biết ([CreatePostPage.jsx:31-43](src/pages/CreatePostPage.jsx#L31-L43)), rồi truyền xuống `KhungDangBai` làm **giá trị ban đầu** ([CreatePostPage.jsx:52](src/pages/CreatePostPage.jsx#L52) → [KhungDangBai.jsx:30](src/components/KhungDangBai.jsx#L30)). Không muốn gắn thì bấm ✕.
- Khác bài thầy: bản của thầy gắn `location` **tự động** vào mọi bài; ở đây người dùng **thấy trước và bỏ được**.

**D. Vì sao Refresh (F5) toàn trang làm mất bài viết mới nếu chưa có Database?**
- F5 = trình duyệt **tải lại toàn bộ** HTML + JavaScript. Mọi state trong bộ nhớ (RAM) bị xóa, `useState(initialPosts)` chạy lại từ đầu → chỉ còn bài mẫu.
- POST lên `jsonplaceholder` là **API giả**: server trả về thành công nhưng **không lưu thật**, nên GET lần sau cũng không có bài mới.
- **Trong dự án này:** F5 **không mất**, vì `posts` được lưu vào **localStorage** bằng `useLuuTru` ([App.jsx:38](src/App.jsx#L38)). Nhưng localStorage chỉ nằm **trong trình duyệt của máy đó**: mở máy khác, trình duyệt khác hoặc xóa dữ liệu duyệt web thì vẫn mất, và bạn khác **không thấy** bài của mình. Muốn mọi người cùng thấy thì cần **Database + Backend** thật.

### 12.7. Đưa lên GitHub Pages (basename và 404.html)

Thầy ghi: *"BrowserRouter cần cấu hình fallback phù hợp khi deploy lên GitHub Pages."* Vì dự án đã có trang web công khai nên mình làm luôn để trang không bị hỏng:

1. **`basename`** ([main.jsx:12](src/main.jsx#L12)): trang chạy ở `https://.../letters-social-media/`, không phải gốc `/`. `basename={import.meta.env.BASE_URL}` cho Router biết phần đầu `/letters-social-media/` là "gốc", nên `/map` thành `/letters-social-media/map`.
2. **`404.html`** ([package.json:8](package.json#L8)): mở thẳng link `.../letters-social-media/map` (hoặc F5 ở trang đó), GitHub Pages tìm file `map` không có → trả trang `404.html`. Lệnh build chép `index.html` thành `404.html`, nên GitHub trả về **chính ứng dụng**, React Router đọc URL rồi vẽ đúng `MapPage`.

### 12.8. Kết quả kiểm tra (đúng bảng mục 9 của thầy)

Chạy thử bằng trình duyệt thật: **44/44 đạt, không có lỗi JavaScript.**

| Thao tác | Kết quả |
|---|---|
| Mở `/` | NewsFeed, GET API (5 bài API + bài mẫu), Thích, lọc chủ đề chạy ✅ |
| Mở `/create` | Form rỗng → báo lỗi, ở lại; đăng hợp lệ → về `/`, bài mới ở đầu ✅ |
| Mở `/map` | Bản đồ Mapbox, 9 ghim, Geocoder, bấm bản đồ → "Đã chọn: 10.76712, 106.71412" + tên ✅ |
| Mở `/profile` | Hồ sơ nhà phát triển ✅ |
| Mở `/about` | Giới thiệu ứng dụng ✅ |
| Chuyển `/` → `/map` → `/` | Bài đã Thích vẫn còn; trang **không tải lại** ✅ |
| Back / Forward | `/help` → Back `/about` → Back `/profile` → Forward `/about` ✅ |
| Mở URL sai `/trang-khong-co` | "Không tìm thấy trang" + nút về Trang chủ ✅ |
| Footer | Góp ý quá ngắn báo lỗi, hợp lệ thì cảm ơn ✅ |
| Nâng cao C | `/map` chọn vị trí → `/create` có sẵn vị trí → bài đăng có 📍 ✅ |
| Mở thẳng `/about` (F5) | Vẫn đúng trang, bài mới vẫn còn ✅ |
| Điện thoại 390px | Không tràn ngang, menu cuộn ngang, thanh dưới có nút Bản đồ ✅ |

### 12.9. Câu hỏi vấn đáp Buổi 10

**❓ Vì sao dùng `<Link to="/map">` mà không dùng `<a href="/map">`?**
`<a href>` làm trình duyệt **tải lại cả trang** → mất hết state, tải lại JS. `Link` chỉ đổi URL bằng History API và để React Router đổi component. Link ra **trang web khác** (GitHub) thì vẫn dùng `<a>` thường ([ProfilePage.jsx:49](src/pages/ProfilePage.jsx#L49)).

**❓ NavLink khác Link chỗ nào?**
NavLink biết mình có khớp URL hiện tại không, và cho `className` nhận một **hàm** `({ isActive }) => ...` để đổi class. Menu cần tô mục đang chọn nên dùng NavLink; nút "Tạo bài viết" chỉ cần chuyển trang nên dùng Link ([HomePage.jsx:33](src/pages/HomePage.jsx#L33)).

**❓ Vì sao state `posts` để ở App mà không để trong HomePage?**
Chuyển sang `/map` thì HomePage bị **unmount**, state bên trong nó mất theo. App luôn tồn tại nên giữ được. Đây là **Lifting State Up**: nhiều trang (Home, Create, Profile, Thành viên...) cùng cần `posts` thì đặt ở cha chung.

**❓ `navigate("/")` khác `<Link to="/">` thế nào?**
Link: người dùng **bấm** mới chuyển. `navigate`: **code** tự chuyển sau một việc gì đó, ví dụ đăng bài **thành công** mới về trang chủ ([App.jsx:247-251](src/App.jsx#L247-L251)). Không thể dùng Link ở đây vì phải **chờ** API trả lời xong mới biết có chuyển hay không.

**❓ `path="*"` là gì? Đặt ở đâu?**
`*` khớp **mọi** URL. Routes chọn Route khớp **cụ thể nhất**, nên `*` chỉ được chọn khi không Route nào khác khớp → trang 404 ([App.jsx:551](src/App.jsx#L551)).

**❓ Bấm Back của trình duyệt thì chuyện gì xảy ra?**
Mỗi lần chuyển trang, Router **thêm 1 mục** vào lịch sử trình duyệt. Back → URL lùi về mục trước → Routes vẽ lại trang tương ứng. Trước Buổi 10 (dùng state `manHinh`) URL không đổi nên Back thoát khỏi trang luôn.

**❓ Gõ tìm kiếm khi đang ở `/about` thì sao?**
Kết quả tìm kiếm hiện ở bảng tin, nên `xuLyDoiTuKhoa` tự `navigate("/")` nếu đang ở trang khác ([App.jsx:343](src/App.jsx#L343)).

**❓ Menu trái / thanh dưới / header biết đang ở trang nào bằng cách nào?**
Dùng `useLocation()` lấy `pathname` rồi so sánh ([LeftSidebar.jsx:19](src/components/LeftSidebar.jsx#L19), [ThanhDieuHuongDuoi.jsx:24-29](src/components/ThanhDieuHuongDuoi.jsx#L24-L29)). Logo "💌 Letters" trên thanh công cụ là `Link to="/"` ([DauTrang.jsx:81](src/components/DauTrang.jsx#L81)).

**❓ Sao chưa có URL kiểu `/user/minhanh` cho trang cá nhân?**
Đó là **Dynamic Route** + `useParams`, thầy để Buổi 11. Buổi 10 dùng Route tĩnh `/trang-ca-nhan` + state `tenDangNhapDangXem`.

### 12.10. Thầy bảo sửa: bài tập Buổi 10

| Thầy yêu cầu | Sửa dòng nào | Code mới |
|---|---|---|
| Đổi chữ "Hồ sơ" trên menu thành "Tác giả" | [Navigation.jsx:14](src/components/Navigation.jsx#L14) | `["/profile", "👩‍💻", "Tác giả"],` |
| Bỏ `end` xem chuyện gì xảy ra | xóa [Navigation.jsx:27](src/components/Navigation.jsx#L27) | "Trang chủ" sáng ở **mọi** trang (vì "/" là tiền tố của mọi URL) |
| Đổi đường dẫn `/create` thành `/dang-bai` | [App.jsx:495](src/App.jsx#L495), [Navigation.jsx:11](src/components/Navigation.jsx#L11), [HomePage.jsx:33](src/pages/HomePage.jsx#L33), [MapPage.jsx:41](src/pages/MapPage.jsx#L41) | `path="/dang-bai"` và mọi `to="/create"` → `to="/dang-bai"` |
| Đăng bài xong ở lại trang Đăng bài | xóa [App.jsx:249](src/App.jsx#L249) | |
| Đăng bài xong về trang Bản đồ | [App.jsx:249](src/App.jsx#L249) | `if (thanhCong) navigate("/map");` |
| URL sai thì tự về Trang chủ | [App.jsx:551](src/App.jsx#L551) | `<Route path="*" element={<Navigate to="/" replace />} />` (import `Navigate` từ react-router-dom) |
| Thêm trang `/lien-he` | tạo `pages/LienHePage.jsx`, thêm Route trước [App.jsx:551](src/App.jsx#L551), thêm dòng vào `items` [Navigation.jsx:9-17](src/components/Navigation.jsx#L9-L17) | `<Route path="/lien-he" element={<LienHePage />} />`, `["/lien-he", "📞", "Liên hệ"],` |
| Màu mục menu đang chọn thành xanh | [index.css:2975](src/index.css#L2975) | `background: #126ba5;` (màu trong bài của thầy) |
| Đổi tên / giới thiệu trên trang Hồ sơ | [nhaPhatTrien.js:6](src/data/nhaPhatTrien.js#L6) | sửa `hoTen`, `gioiThieu`... |
| Không cuộn lên đầu khi đổi trang | xóa effect [App.jsx:144-146](src/App.jsx#L144-L146) | |
