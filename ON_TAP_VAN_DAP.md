# 📖 Ôn tập vấn đáp: Letters Social Mini

Tài liệu này giải thích **bằng lời văn dễ hiểu** toàn bộ những gì dự án đang dùng: cái nào là hàm của React, cái nào là hàm tự viết, và các khái niệm Props, State, Lifting State Up...

📍 Mỗi chỗ nhắc tới code đều có link **tên file:số dòng**, ví dụ [App.jsx:25](src/App.jsx#L25). Bấm vào là nhảy thẳng tới dòng đó: trong VS Code (khi xem trước Markdown, bấm vào link) và trên GitHub.

> ⚠️ Số dòng đúng với code hiện tại. Nếu sau này sửa code thêm hoặc bớt dòng thì số dòng sẽ lệch, khi đó cần cập nhật lại.

---

## ⚡ Bảng tra nhanh: thầy cô hỏi gì thì mở dòng nào

| Câu hỏi / khái niệm | Mở ở đâu |
|---|---|
| `useState` là gì | [App.jsx:33](src/App.jsx#L33) (từ khóa tìm kiếm), [PostCard.jsx:38-40](src/components/PostCard.jsx#L38-L40) (state cục bộ) |
| `useEffect` + cleanup | [useDongHo.js:11-17](src/tienIch/useDongHo.js#L11-L17), [useBamRaNgoai.js:11-25](src/tienIch/useBamRaNgoai.js#L11-L25) |
| `useEffect` đồng bộ tiêu đề tab | [App.jsx:67-69](src/App.jsx#L67-L69) |
| `useRef` | [ThanhTimKiem.jsx:18-19](src/components/ThanhTimKiem.jsx#L18-L19) |
| Props: cha truyền xuống | [App.jsx:404-417](src/App.jsx#L404-L417) (App → NewsFeed) |
| Props: con nhận | [PostCard.jsx:23](src/components/PostCard.jsx#L23) |
| Callback: con báo lên cha | [PostCard.jsx:236](src/components/PostCard.jsx#L236) → [NutCamXuc.jsx:42](src/components/NutCamXuc.jsx#L42) → [App.jsx:98](src/App.jsx#L98) |
| **Lifting State Up** | [App.jsx:33](src/App.jsx#L33) → [App.jsx:331](src/App.jsx#L331) → [DauTrang.jsx:94-99](src/components/DauTrang.jsx#L94-L99) → [ThanhTimKiem.jsx:60-61](src/components/ThanhTimKiem.jsx#L60-L61) |
| Controlled input | [ONhapBinhLuan.jsx:25-26](src/components/ONhapBinhLuan.jsx#L25-L26) |
| Dữ liệu dẫn xuất | [App.jsx:56-60](src/App.jsx#L56-L60) |
| Cập nhật bất biến (immutable) | [App.jsx:98-109](src/App.jsx#L98-L109), [App.jsx:224](src/App.jsx#L224), [App.jsx:260](src/App.jsx#L260) |
| Conditional rendering | [PostCard.jsx:159](src/components/PostCard.jsx#L159), [PostCard.jsx:162](src/components/PostCard.jsx#L162), [App.jsx:352](src/App.jsx#L352) |
| `map()` + `key` | [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38) |
| Custom hook | [useLuuTru.js:10](src/tienIch/useLuuTru.js#L10), [useDongHo.js:8](src/tienIch/useDongHo.js#L8), [useBamRaNgoai.js:10](src/tienIch/useBamRaNgoai.js#L10) |
| localStorage | [useLuuTru.js:13-30](src/tienIch/useLuuTru.js#L13-L30), được dùng ở [App.jsx:25-26](src/App.jsx#L25-L26) |
| Rest / spread props | [App.jsx:313-324](src/App.jsx#L313-L324), [NewsFeed.jsx:23](src/components/NewsFeed.jsx#L23), [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38) |
| Chuyển màn hình bằng state | [App.jsx:46](src/App.jsx#L46), [App.jsx:352-441](src/App.jsx#L352-L441) |
| Bỏ dấu tiếng Việt | [xuLyChuoi.js:10-18](src/tienIch/xuLyChuoi.js#L10-L18) |
| Đăng bài viết | [KhungDangBai.jsx:33-77](src/components/KhungDangBai.jsx#L33-L77) → [App.jsx:160-195](src/App.jsx#L160-L195) |
| Danh sách thành viên | [thanhVien.js:6](src/data/thanhVien.js#L6), [xuLyChuoi.js:50-62](src/tienIch/xuLyChuoi.js#L50-L62) |
| **Hashtag: bấm thì chạy đi đâu** | [NoiDungBaiViet.jsx:24](src/components/NoiDungBaiViet.jsx#L24) → [PostCard.jsx:186](src/components/PostCard.jsx#L186) → [App.jsx:322](src/App.jsx#L322) → [App.jsx:289-294](src/App.jsx#L289-L294) (xem mục "#️⃣ Hashtag" ở Phần 4) |
| Hashtag nổi bật (dữ liệu dẫn xuất) | [App.jsx:61](src/App.jsx#L61) → [hashtag.js:33-49](src/tienIch/hashtag.js#L33-L49) → [RightSidebar.jsx:83-100](src/components/RightSidebar.jsx#L83-L100) |
| **Buổi 7: if / && / ? :** | [Phần 7](#phần-7-buổi-7-conditional-rendering): [DanhSachBaiViet.jsx:11-13](src/components/DanhSachBaiViet.jsx#L11-L13), [App.jsx:369-378](src/App.jsx#L369-L378), [PostCard.jsx:189-193](src/components/PostCard.jsx#L189-L193) |
| **Cảm xúc, ảnh, lưu bài, theo dõi, trả lời bình luận** | [Phần 8](#phần-8-chức-năng-mạng-xã-hội-cảm-xúc-ảnh-lưu-bài-theo-dõi-trả-lời-bình-luận) |
| **Buổi 8: GET / POST API, Loading / Error** | [Phần 9](#phần-9-buổi-8-react-kết-nối-rest-api-chương-6-mục-21): [postService.js](src/services/postService.js#L1), [App.jsx:72-89](src/App.jsx#L72-L89) (GET), [App.jsx:160-195](src/App.jsx#L160-L195) (POST) |
| Thầy bảo "xóa dòng này, code trường hợp khác" | [Phần 6](#phần-6-thầy-bảo-xóa-dòng-này-code-trường-hợp-khác) |

---

## Phần 1. Bức tranh tổng thể

Hãy tưởng tượng ứng dụng như **một cái cây**. `App` ([App.jsx:22](src/App.jsx#L22)) là gốc cây, các component khác là cành và lá:

```
App  (giữ dữ liệu chung: danh sách bài viết, từ khóa tìm kiếm, màn hình đang xem...)
├── DauTrang
│   └── ThanhTimKiem
│       └── ToSangTuKhoa
├── LeftSidebar
├── (màn hình chính, đổi theo state manHinh)
│   ├── KhungDangBai  (khung đăng bài, nằm trên NewsFeed)
│   ├── NewsFeed ──► PostCard ──► KhungBinhLuan, MenuTuyChon, ToSangTuKhoa
│   ├── TrangThanhVien
│   └── TrangCaNhan ──► PostCard
├── RightSidebar
├── Footer
└── ThanhDieuHuongDuoi
```

Ứng dụng được "gắn" vào trang web tại [main.jsx:6-10](src/main.jsx#L6-L10) bằng `createRoot(...).render(<App />)`.

Dữ liệu trong React luôn **chảy từ trên xuống** (từ cha xuống con) qua **props**. Khi con muốn thay đổi dữ liệu, con **không tự sửa** mà **gọi một hàm cha đưa cho** để báo lên. Cha sửa state, React vẽ lại giao diện, và dữ liệu mới lại chảy xuống. Gần như mọi chức năng trong dự án đều chạy theo vòng lặp này:

> **Người dùng bấm → con gọi hàm của cha → cha cập nhật state → React render lại → giao diện mới hiện ra**

---

## Phần 2. Cái nào của React, cái nào tự viết?

Đây là câu dễ bị hỏi nhất. Có **3 loại**:

### 2.1. Hàm của React (import từ `"react"`)

Những hàm này đều bắt đầu bằng chữ `use` và được import ở đầu file, ví dụ [App.jsx:1](src/App.jsx#L1): `import { useEffect, useRef, useState } from "react";`

| Hàm | Dùng để làm gì | Ví dụ trong dự án |
|---|---|---|
| `useState` | Tạo một "ô nhớ" cho component. Khi giá trị đổi, React tự vẽ lại giao diện. | [App.jsx:30-46](src/App.jsx#L30-L46), [PostCard.jsx:38-40](src/components/PostCard.jsx#L38-L40), [KhungBinhLuan.jsx:14](src/components/KhungBinhLuan.jsx#L14), [DauTrang.jsx:33-34](src/components/DauTrang.jsx#L33-L34) |
| `useEffect` | Chạy code **sau khi** giao diện hiện ra, để đồng bộ với thứ **nằm ngoài React**. | [App.jsx:67](src/App.jsx#L67), [App.jsx:92](src/App.jsx#L92), [NewsFeed.jsx:25](src/components/NewsFeed.jsx#L25), [useLuuTru.js:24](src/tienIch/useLuuTru.js#L24), [useDongHo.js:11](src/tienIch/useDongHo.js#L11), [useBamRaNgoai.js:11](src/tienIch/useBamRaNgoai.js#L11) |
| `useRef` | Tạo một cái "móc" để nắm lấy một thẻ HTML thật trên trang. | [ThanhTimKiem.jsx:18](src/components/ThanhTimKiem.jsx#L18), [DauTrang.jsx:36](src/components/DauTrang.jsx#L36), [MenuTuyChon.jsx:12](src/components/MenuTuyChon.jsx#L12), [App.jsx:52](src/App.jsx#L52) |

Ngoài ra còn những thứ của React có sẵn từ đầu dự án: `createRoot` và `StrictMode` ([main.jsx:1-2](src/main.jsx#L1-L2)), cú pháp JSX, thẻ rỗng `<>...</>` (Fragment), và thuộc tính `key`.

### 2.2. Hàm có sẵn của JavaScript / trình duyệt (không phải React, cũng không phải tự viết)

Những hàm này dùng được ở mọi trang web, kể cả không có React:

- **Hàm của mảng:**
  - `map`: biến mỗi phần tử thành cái khác ([App.jsx:99](src/App.jsx#L99))
  - `filter`: giữ lại phần tử thỏa điều kiện ([App.jsx:260](src/App.jsx#L260))
  - `sort`: sắp xếp ([xuLyBaiViet.js:29](src/tienIch/xuLyBaiViet.js#L29))
  - `find`: tìm 1 phần tử ([TrangCaNhan.jsx:24](src/components/TrangCaNhan.jsx#L24))
  - `reduce`: cộng dồn ([TrangCaNhan.jsx:42](src/components/TrangCaNhan.jsx#L42))
  - `slice`: cắt 1 đoạn ([DauTrang.jsx:40](src/components/DauTrang.jsx#L40))
- **Hàm của chuỗi:** `normalize` ([xuLyChuoi.js:12-13](src/tienIch/xuLyChuoi.js#L12-L13)), `includes`, `replace`, `toLowerCase`, `trim`, `startsWith` ([PostCard.jsx:49](src/components/PostCard.jsx#L49)), `indexOf`
- **Của trình duyệt:**
  - `localStorage`: bộ nhớ lâu dài ([useLuuTru.js:15](src/tienIch/useLuuTru.js#L15), [useLuuTru.js:26](src/tienIch/useLuuTru.js#L26))
  - `setTimeout`: chạy một việc **một lần** sau một khoảng thời gian ([App.jsx:202](src/App.jsx#L202))
  - `focus()` / `scrollIntoView()`: đưa con trỏ vào ô nhập / cuộn tới ô nhập ([App.jsx:203-204](src/App.jsx#L203-L204))
  - `setInterval` / `clearInterval`: hẹn giờ lặp lại ([useDongHo.js:13](src/tienIch/useDongHo.js#L13), [useDongHo.js:16](src/tienIch/useDongHo.js#L16))
  - `addEventListener` / `removeEventListener`: nghe sự kiện ([useBamRaNgoai.js:21](src/tienIch/useBamRaNgoai.js#L21), [useBamRaNgoai.js:24](src/tienIch/useBamRaNgoai.js#L24))
  - `window.confirm`: hộp hỏi OK/Hủy ([PostCard.jsx:76](src/components/PostCard.jsx#L76))
  - `document.title`: tiêu đề tab ([App.jsx:68](src/App.jsx#L68))
- **Khác:** `Date.now()` (giờ hiện tại), `JSON.stringify` / `JSON.parse` (đổi object ↔ chuỗi)

### 2.3. Hàm tự viết (mình đặt tên)

**Component** (tên viết hoa chữ đầu, trả về JSX):

| Component | Dòng khai báo |
|---|---|
| `App` | [App.jsx:22](src/App.jsx#L22) |
| `DauTrang` | [DauTrang.jsx:18](src/components/DauTrang.jsx#L18) |
| `ThanhTimKiem` | [ThanhTimKiem.jsx:13](src/components/ThanhTimKiem.jsx#L13) |
| `ToSangTuKhoa` | [ToSangTuKhoa.jsx:8](src/components/ToSangTuKhoa.jsx#L8) |
| `KhungDangBai` | [KhungDangBai.jsx:17](src/components/KhungDangBai.jsx#L17) |
| `NewsFeed` | [NewsFeed.jsx:11](src/components/NewsFeed.jsx#L11) |
| `DanhSachBaiViet` | [DanhSachBaiViet.jsx:9](src/components/DanhSachBaiViet.jsx#L9) |
| `PostCard` | [PostCard.jsx:23](src/components/PostCard.jsx#L23) |
| `NoiDungBaiViet` | [NoiDungBaiViet.jsx:11](src/components/NoiDungBaiViet.jsx#L11) |
| `KhungBinhLuan` | [KhungBinhLuan.jsx:11](src/components/KhungBinhLuan.jsx#L11) |
| `BinhLuan` | [BinhLuan.jsx:10](src/components/BinhLuan.jsx#L10) |
| `ONhapBinhLuan` | [ONhapBinhLuan.jsx:9](src/components/ONhapBinhLuan.jsx#L9) |
| `NutCamXuc` | [NutCamXuc.jsx:11](src/components/NutCamXuc.jsx#L11) |
| `XemAnhLon` | [XemAnhLon.jsx:7](src/components/XemAnhLon.jsx#L7) |
| `NutTheoDoi` | [NutTheoDoi.jsx:6](src/components/NutTheoDoi.jsx#L6) |
| `MenuTuyChon` | [MenuTuyChon.jsx:8](src/components/MenuTuyChon.jsx#L8) |
| `TrangThanhVien` | [TrangThanhVien.jsx:9](src/components/TrangThanhVien.jsx#L9) |
| `TrangCaNhan` | [TrangCaNhan.jsx:12](src/components/TrangCaNhan.jsx#L12) |
| `ThanhDieuHuongDuoi` | [ThanhDieuHuongDuoi.jsx:8](src/components/ThanhDieuHuongDuoi.jsx#L8) |
| `LeftSidebar` | [LeftSidebar.jsx:4](src/components/LeftSidebar.jsx#L4) |
| `RightSidebar` | [RightSidebar.jsx:51](src/components/RightSidebar.jsx#L51) |
| `Footer` | [Footer.jsx:9](src/components/Footer.jsx#L9) |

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
| `layDanhSachNguoiDung` | Ghép danh sách thành viên với thống kê (số bài, lượt thích) tính từ bài viết | [xuLyChuoi.js:50](src/tienIch/xuLyChuoi.js#L50) |
| `timNguoiDung` | Tìm người dùng cho ô gợi ý | [xuLyChuoi.js:65](src/tienIch/xuLyChuoi.js#L65) |
| `sapXepBaiViet` | Sắp xếp mới nhất / nhiều thích / nhiều bình luận | [xuLyBaiViet.js:25](src/tienIch/xuLyBaiViet.js#L25) |
| `locTheoBoLoc` | Lọc Tất cả / Đã thích / Bài của tôi / Đã lưu / Đang theo dõi | [xuLyBaiViet.js:39](src/tienIch/xuLyBaiViet.js#L39) |
| `locTheoChuDe` | Lọc theo chủ đề (Học tập / Công nghệ / Chia sẻ) | [xuLyBaiViet.js:61](src/tienIch/xuLyBaiViet.js#L61) |
| `layCamXuc`, `moTaCamXuc` | Tìm biểu tượng cảm xúc; câu "Bạn và 3 người khác" | [camXuc.js:18](src/tienIch/camXuc.js#L18), [camXuc.js:23](src/tienIch/camXuc.js#L23) |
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
| `handleLike` | Thích / bỏ thích | [App.jsx:98](src/App.jsx#L98) |
| `xuLyBinhLuan` | Thêm bình luận | [App.jsx:209](src/App.jsx#L209) |
| `xuLySuaBaiViet` | Lưu nội dung đã sửa | [App.jsx:253](src/App.jsx#L253) |
| `xuLyXoaBaiViet` | Xóa bài | [App.jsx:259](src/App.jsx#L259) |
| `khoiPhucDuLieuMau` | Về dữ liệu ban đầu | [App.jsx:263](src/App.jsx#L263) |
| `chuyenManHinh` | Đổi màn hình | [App.jsx:269](src/App.jsx#L269) |
| `moTrangCaNhan` | Mở trang cá nhân | [App.jsx:274](src/App.jsx#L274) |
| `xuLyDoiTuKhoa` | Khi gõ tìm kiếm | [App.jsx:278](src/App.jsx#L278) |
| `xuLyDangBai` | Thêm bài viết mới vào đầu danh sách | [App.jsx:160](src/App.jsx#L160) |
| `moKhungDangBai` | Bấm "✏️ Đăng bài" ở menu trái: về bảng tin, đưa con trỏ vào ô nhập | [App.jsx:198](src/App.jsx#L198) |
| `xuLyCamXuc` | Chọn / đổi / bỏ cảm xúc | [App.jsx:112](src/App.jsx#L112) |
| `xuLyLuuBai` | Lưu / bỏ lưu bài | [App.jsx:129](src/App.jsx#L129) |
| `xuLyTheoDoi` | Theo dõi / bỏ theo dõi | [App.jsx:136](src/App.jsx#L136) |
| `xuLyThichBinhLuan` | Thích / bỏ thích bình luận | [App.jsx:238](src/App.jsx#L238) |
| `moBaiDaLuu` | Menu "🔖 Đã lưu" | [App.jsx:297](src/App.jsx#L297) |
| `xuLyBamHashtag` | Bấm 1 hashtag: lọc bảng tin theo hashtag đó | [App.jsx:289](src/App.jsx#L289) |
| `xoaBoLoc` | Đưa chủ đề và nút lọc về "Tất cả" | [App.jsx:307](src/App.jsx#L307) |
| `xuLyNhap` | Gõ vào ô đăng bài, đồng thời xóa lỗi | [KhungDangBai.jsx:74](src/components/KhungDangBai.jsx#L74) |
| `xuLyGui` (Footer) | Gửi góp ý, có validation | [Footer.jsx:14](src/components/Footer.jsx#L14) |
| `batDauSua` / `luuChinhSua` / `xoaBaiViet` | Sửa, xóa trong thẻ bài viết | [PostCard.jsx:62](src/components/PostCard.jsx#L62) / [67](src/components/PostCard.jsx#L67) / [75](src/components/PostCard.jsx#L75) |
| `xuLyGui` | Gửi bình luận (ô nhập dùng chung) | [ONhapBinhLuan.jsx:14](src/components/ONhapBinhLuan.jsx#L14) |
| `xuLyDang`, `xuLyBanPhim` | Đăng bài (bấm nút hoặc Ctrl + Enter) | [KhungDangBai.jsx:33](src/components/KhungDangBai.jsx#L33), [KhungDangBai.jsx:80](src/components/KhungDangBai.jsx#L80) |
| `xuLyNhap`, `chonNguoiDung`, `xoaTuKhoa`, `xuLyBanPhim` | Ô tìm kiếm | [ThanhTimKiem.jsx:25-50](src/components/ThanhTimKiem.jsx#L25-L50) |
| `batTatMenu`, `chonMuc` | Mở/đóng menu header | [DauTrang.jsx:43-54](src/components/DauTrang.jsx#L43-L54) |

### 2.4. Mẹo nhận biết qua cách đặt tên

- Tên bắt đầu bằng **`set`** (`setPosts`, `setTuKhoaTimKiem`) → hàm cập nhật state do `useState` trả về, **của React**.
- Tên bắt đầu bằng **`use`** → hook. Nếu import từ `"react"` thì là của React; nếu import từ `./tienIch/` thì là **tự viết** (xem [App.jsx:18-19](src/App.jsx#L18-L19)).
- Tên bắt đầu bằng **`on...` hoặc `khi...`** (`onLike`, `khiDoiTuKhoa`) → **props dạng hàm (callback)** do cha truyền xuống.
- Tên bắt đầu bằng **`xuLy...`** hoặc **`handle...`** → **hàm xử lý sự kiện tự viết**.

> 💡 **Lưu ý:** một số tên cũ từ các buổi trước vẫn để tiếng Anh (`posts`, `handleLike`, `onLike`, `showFeed`) vì câu hỏi ôn tập buổi 5 trong `RightSidebar.jsx` đang trích dẫn đúng những tên này. Code viết mới đều đặt tên tiếng Việt.

---

## Phần 3. Các khái niệm React (giải thích bằng lời)

### 3.1. Component

Component là **một hàm JavaScript trả về giao diện (JSX)**. Mỗi component giống một miếng Lego: viết một lần, dùng nhiều chỗ. Ví dụ `PostCard` được dùng ở cả bảng tin ([DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38)) lẫn trang cá nhân ([TrangCaNhan.jsx:103](src/components/TrangCaNhan.jsx#L103)) mà không phải viết lại. Tên component **bắt buộc viết hoa chữ cái đầu**, để React phân biệt với thẻ HTML thường như `<div>`.

### 3.2. Props: dữ liệu cha truyền cho con

Props giống **tham số của hàm**:

- **Cha truyền:** [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38): `<PostCard key={post.id} post={post} tuKhoa={tuKhoa} ... />`
- **Con nhận:** [PostCard.jsx:23](src/components/PostCard.jsx#L23): `function PostCard({ post, tuKhoa = "", bayGio, onLike, ... })`

Có hai điều cần nhớ:

1. **Props là chỉ đọc.** Con không được sửa props. Muốn đổi thì phải nhờ cha.
2. **Props có thể là hàm.** Khi cha truyền một hàm xuống (gọi là **callback**), con có thể gọi hàm đó để "báo cáo" lên cha.

📍 *Theo dấu đường đi của `onLike`:*
1. [App.jsx:98](src/App.jsx#L98): `App` viết hàm `handleLike`.
2. [App.jsx:314](src/App.jsx#L314): gói vào `hanhDongBaiViet` với tên `onLike`.
3. [App.jsx:416](src/App.jsx#L416): truyền xuống `NewsFeed`.
4. [NewsFeed.jsx:102](src/components/NewsFeed.jsx#L102) chuyển tiếp xuống `DanhSachBaiViet`, rồi [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38) chuyển tiếp xuống `PostCard`.
5. [PostCard.jsx:236](src/components/PostCard.jsx#L236): `PostCard` truyền `khiBamThich={() => onLike(post.id)}` cho nút cảm xúc; [NutCamXuc.jsx:42](src/components/NutCamXuc.jsx#L42): bấm nút thì gọi `khiBamThich()`, và hàm `handleLike` ở `App` chạy.

### 3.3. State: bộ nhớ của component

State là **dữ liệu có thể thay đổi theo thời gian**, và mỗi lần thay đổi thì giao diện tự cập nhật theo. Ta tạo state bằng `useState`, ví dụ [App.jsx:33](src/App.jsx#L33):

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
1. [App.jsx:33](src/App.jsx#L33): state đặt ở `App`.
2. [App.jsx:330-331](src/App.jsx#L330-L331): truyền giá trị và hàm `xuLyDoiTuKhoa` xuống `DauTrang`.
3. [DauTrang.jsx:94-99](src/components/DauTrang.jsx#L94-L99): `DauTrang` chuyển tiếp xuống `ThanhTimKiem`.
4. [ThanhTimKiem.jsx:60-61](src/components/ThanhTimKiem.jsx#L60-L61): ô nhập dùng `value={tuKhoa}` và `onChange={xuLyNhap}`.
5. [ThanhTimKiem.jsx:26](src/components/ThanhTimKiem.jsx#L26): khi gõ, gọi `khiDoiTuKhoa(...)` để báo ngược lên `App`.
6. [App.jsx:278-285](src/App.jsx#L278-L285): `App` cập nhật state.
7. [App.jsx:57](src/App.jsx#L57): `App` lọc lại bài viết → [App.jsx:404-406](src/App.jsx#L404-L406) truyền kết quả xuống `NewsFeed`.

**Ví dụ thứ hai:** state `posts` ([App.jsx:25](src/App.jsx#L25)) nằm ở `App`, vì rất nhiều nơi cần đến nó: bảng tin, trang cá nhân, trang thành viên, thông báo, gợi ý tìm kiếm. Mọi thay đổi (thích, bình luận, sửa, xóa) đều đi qua các hàm ở [App.jsx:98-267](src/App.jsx#L98-L267).

### 3.5. Đặt state ở đâu? State chung và state cục bộ

Quy tắc: **đặt state ở chỗ thấp nhất mà mọi nơi cần nó đều với tới được.**

- Dữ liệu **nhiều nơi cần** → đặt ở cha chung `App` ([App.jsx:25-46](src/App.jsx#L25-L46)). Ví dụ: `posts`, `tuKhoaTimKiem`, `manHinh`, `cheDoToi`.
- Dữ liệu **chỉ một component cần** → để ngay trong component đó (state cục bộ):
  - [PostCard.jsx:38-40](src/components/PostCard.jsx#L38-L40): `dangSua`, `dangMoBinhLuan`. Mở bình luận ở bài này không ảnh hưởng bài khác.
  - [ONhapBinhLuan.jsx:11](src/components/ONhapBinhLuan.jsx#L11): `noiDung`, chữ đang gõ dở trong ô bình luận, chưa gửi.
  - [ThanhTimKiem.jsx:15](src/components/ThanhTimKiem.jsx#L15): `dangMoGoiY`. [MenuTuyChon.jsx:9](src/components/MenuTuyChon.jsx#L9): `dangMo`.
  - [KhungDangBai.jsx:18](src/components/KhungDangBai.jsx#L18): `noiDung`, chữ đang gõ trong khung đăng bài, chưa đăng.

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
- Ô sửa bài: [PostCard.jsx:165-166](src/components/PostCard.jsx#L165-L166)
- Ô chọn sắp xếp: [NewsFeed.jsx:54-55](src/components/NewsFeed.jsx#L54-L55)

### 3.7. Derived Data: dữ liệu dẫn xuất (tính ra, không cần lưu) ⭐

Xem [App.jsx:56-60](src/App.jsx#L56-L60):

```js
const baiVietSauTimKiem = locBaiViet(posts, tuKhoaTimKiem);
const baiVietSauLoc = locTheoBoLoc(baiVietSauTimKiem, boLoc, ...);
const baiVietHienThi = sapXepBaiViet(baiVietSauLoc, kieuSapXep);
```

Danh sách bài viết hiển thị **không phải là state**. Nó được **tính ra từ các state có sẵn** mỗi lần render.

**Tại sao không lưu thành state riêng?** Nếu lưu thì có hai bản dữ liệu, và phải tự giữ cho chúng khớp nhau. Lỡ quên là lỗi: ví dụ bấm Thích xong mà danh sách đã lọc vẫn hiện số like cũ. Tính trực tiếp thì luôn đúng.

> **Quy tắc:** cái gì tính được từ state hoặc props có sẵn thì **không cần** tạo state, và **không cần** `useEffect`.

Những chỗ khác cũng dùng kiểu này:
- `danhSachNguoiDung`: [App.jsx:56](src/App.jsx#L56)
- `danhSachThongBao`: [DauTrang.jsx:40](src/components/DauTrang.jsx#L40)
- `laBaiCuaToi`: [PostCard.jsx:45](src/components/PostCard.jsx#L45)
- `danhSachGoiY`: [ThanhTimKiem.jsx:22](src/components/ThanhTimKiem.jsx#L22)

### 3.8. Cập nhật state bất biến (immutable): không sửa trực tiếp

React so sánh **object cũ với object mới** để biết có gì thay đổi. Nếu sửa thẳng vào object cũ (`post.likes++`) thì object vẫn là object cũ, React tưởng không có gì đổi nên không vẽ lại.

Vì vậy luôn **tạo bản sao mới**:

| Việc cần làm | Cách viết | Dòng |
|---|---|---|
| Sửa 1 bài (thích) | `prev.map(post => post.id === id ? { ...post, daThich: ..., likes: ... } : post)` | [App.jsx:99-108](src/App.jsx#L99-L108) |
| Thêm bình luận | `{ ...post, binhLuan: [...post.binhLuan, binhLuanMoi] }` | [App.jsx:224](src/App.jsx#L224) |
| Sửa nội dung | `{ ...post, content: noiDungMoi, daChinhSua: true }` | [App.jsx:255](src/App.jsx#L255) |
| Xóa 1 bài | `prev.filter(post => post.id !== id)` | [App.jsx:260](src/App.jsx#L260) |
| Sắp xếp | `[...danhSach].sort(...)`, vì `sort()` sửa luôn mảng gốc nên phải sao chép trước | [xuLyBaiViet.js:26](src/tienIch/xuLyBaiViet.js#L26) |

Dấu `...` (spread) nghĩa là "chép hết các thuộc tính cũ sang, rồi ghi đè phần thay đổi".

**`setPosts(prev => ...)` là gì?** Đây là cách cập nhật dựa trên **giá trị mới nhất** của state (functional update). Nó an toàn khi giá trị mới phụ thuộc vào giá trị cũ.

### 3.9. Conditional Rendering: hiển thị có điều kiện

Có ba cách viết (Buổi 7 học đủ cả ba, xem thêm [Phần 7](#phần-7-buổi-7-conditional-rendering)):

- `if (...) return ...` **trước** `return` chính: trường hợp đặc biệt thì trả về sớm, không chạy phần dưới.
  - [DanhSachBaiViet.jsx:11-13](src/components/DanhSachBaiViet.jsx#L11-L13): chưa có bài nào thì return câu thông báo.

- `{dieuKien && <ThanhPhan />}`: đúng thì hiện, sai thì thôi.
  - [PostCard.jsx:159](src/components/PostCard.jsx#L159): `{laBaiCuaToi && <MenuTuyChon />}`, chỉ bài của mình mới có nút "⋯".
  - [PostCard.jsx:242](src/components/PostCard.jsx#L242): `{dangMoBinhLuan && <KhungBinhLuan />}`.
- `{dieuKien ? <A /> : <B />}`: chọn một trong hai.
  - [PostCard.jsx:162](src/components/PostCard.jsx#L162): đang sửa thì hiện ô sửa, không thì hiện nội dung bài.
  - [NutCamXuc.jsx:75](src/components/NutCamXuc.jsx#L75): đổi class nút Thích theo `daThich`.

Chuyển màn hình cũng là conditional rendering: [App.jsx:352](src/App.jsx#L352), [App.jsx:422](src/App.jsx#L422), [App.jsx:431](src/App.jsx#L431).

### 3.10. Danh sách và `key`

Dùng `map()` để biến mảng dữ liệu thành mảng giao diện. Mỗi phần tử cần một `key` **duy nhất và ổn định** (thường là `id`), để khi thêm, xóa hay sắp xếp, React biết thẻ nào ứng với dữ liệu nào. Ví dụ [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38): `key={post.id}`.

Khi đổi sắp xếp sang "Nhiều lượt thích", các `PostCard` đổi chỗ nhưng mỗi thẻ vẫn giữ đúng state riêng (đang mở bình luận...) nhờ `key={post.id}`. Nếu dùng chỉ số (index) làm key thì state sẽ bị gán nhầm sang bài khác.

Các chỗ khác có `key`: [KhungBinhLuan.jsx:36](src/components/KhungBinhLuan.jsx#L36), [ThanhTimKiem.jsx:87](src/components/ThanhTimKiem.jsx#L87), [TrangThanhVien.jsx:27](src/components/TrangThanhVien.jsx#L27).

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
| [App.jsx:67-69](src/App.jsx#L67-L69) | Tiêu đề tab trình duyệt (`document.title`) |
| [App.jsx:92-94](src/App.jsx#L92-L94) | Thuộc tính `data-giao-dien` trên thẻ `<html>` (để CSS đổi sáng/tối) |
| [useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30) | `localStorage`: state đổi thì ghi lại |
| [useDongHo.js:11-17](src/tienIch/useDongHo.js#L11-L17) | Hẹn giờ `setInterval`. Cleanup bằng `clearInterval` ở dòng 16 |
| [useBamRaNgoai.js:11-25](src/tienIch/useBamRaNgoai.js#L11-L25) | Sự kiện bấm chuột trên `document`. Cleanup bằng `removeEventListener` ở dòng 24 |
| [NewsFeed.jsx:25-28](src/components/NewsFeed.jsx#L25-L28) | In log setup/cleanup để quan sát mount/unmount (bài buổi 5) |

**Các chỗ dự án KHÔNG dùng `useEffect` (cũng là đúng):**
- **Lọc, sắp xếp bài viết** → tính trực tiếp khi render ([App.jsx:56-60](src/App.jsx#L56-L60)).
- **Bấm Thích, gửi bình luận, chuyển màn hình** → xử lý ngay trong hàm `onClick` / `onSubmit` ([App.jsx:98-285](src/App.jsx#L98-L285)).

**Tại sao phải có cleanup?** Nếu không gỡ hẹn giờ hay gỡ sự kiện khi component biến mất, chúng vẫn chạy ngầm mãi: tốn bộ nhớ và có thể gây lỗi.

### 3.12. `useRef`: móc vào thẻ HTML thật

Xem [ThanhTimKiem.jsx:18](src/components/ThanhTimKiem.jsx#L18): `const khungTimKiem = useRef(null)`, rồi gắn vào thẻ bằng `ref={khungTimKiem}`. Sau đó `khungTimKiem.current` chính là thẻ `<div>` thật trên trang.

Dự án dùng nó để kiểm tra "chỗ vừa bấm có nằm **bên trong** khung không" ([useBamRaNgoai.js:15](src/tienIch/useBamRaNgoai.js#L15): `phanTu.contains(suKien.target)`). Nếu không thì đóng menu.

Khác với state, thay đổi `ref.current` **không** làm giao diện vẽ lại.

**Ví dụ thứ hai: ref truyền qua props.** `App` tạo ref ở [App.jsx:52](src/App.jsx#L52) rồi truyền xuống `KhungDangBai` với tên `thamChieuONhap` ([App.jsx:376](src/App.jsx#L376)). `KhungDangBai` gắn nó vào ô nhập ở [KhungDangBai.jsx:96](src/components/KhungDangBai.jsx#L96). Nhờ vậy khi bấm "✏️ Đăng bài" ở menu trái, `App` gọi được `oNhapDangBai.current.focus()` để đưa con trỏ chuột vào ô nhập ([App.jsx:203](src/App.jsx#L203)).

### 3.13. Custom Hook: tự đóng gói logic để dùng lại

Khi một đoạn logic có dùng hook (useState, useEffect...) được lặp lại ở nhiều nơi, ta gom nó thành **một hàm tên bắt đầu bằng `use`**. Ví dụ:

- `useBamRaNgoai` được dùng lại ở **3 chỗ**:
  - Ô gợi ý tìm kiếm: [ThanhTimKiem.jsx:19](src/components/ThanhTimKiem.jsx#L19)
  - Menu header: [DauTrang.jsx:37](src/components/DauTrang.jsx#L37)
  - Menu "⋯": [MenuTuyChon.jsx:13](src/components/MenuTuyChon.jsx#L13)
- `useLuuTru` được dùng **2 lần**: [App.jsx:25](src/App.jsx#L25) cho `posts` và [App.jsx:26](src/App.jsx#L26) cho `cheDoToi`.
- `useDongHo` được dùng ở [App.jsx:49](src/App.jsx#L49).

Tên bắt buộc bắt đầu bằng `use` để React (và ESLint) biết đây là hook, và kiểm tra luật của hook (chỉ gọi ở cấp cao nhất của component, không gọi trong `if` hay vòng lặp).

### 3.14. Lazy initializer: giá trị ban đầu tính một lần

Xem [useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20): `useState(() => { ...đọc localStorage... })`. Khi truyền **một hàm** vào `useState`, React chỉ chạy hàm đó **ở lần render đầu tiên**. Nhờ vậy không phải đọc localStorage lại mỗi lần render.

### 3.15. Rest / Spread props: gom và chuyển tiếp props

Có ba bước:

1. [App.jsx:313-324](src/App.jsx#L313-L324): `App` gom các props mà mọi `PostCard` đều cần vào một object `hanhDongBaiViet`.
2. [App.jsx:416](src/App.jsx#L416): rải ra bằng `{...hanhDongBaiViet}` (spread), tức là biến object thành từng props riêng.
3. [NewsFeed.jsx:23](src/components/NewsFeed.jsx#L23): `...hanhDongBaiViet` (rest), tức là "gom tất cả props còn lại vào một object". Sau đó [NewsFeed.jsx:102](src/components/NewsFeed.jsx#L102) chuyển tiếp xuống `DanhSachBaiViet`, và [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38) chuyển tiếp xuống `PostCard`.

Cách này giúp không phải viết lại 6 props ở mỗi tầng. `TrangCaNhan` cũng làm y như vậy ([TrangCaNhan.jsx:12](src/components/TrangCaNhan.jsx#L12), [TrangCaNhan.jsx:103](src/components/TrangCaNhan.jsx#L103)).

> Truyền props qua nhiều tầng như vậy gọi là **prop drilling**. Khi dự án lớn hơn có thể thay bằng **React Context**. Dự án này chưa cần.

---

## Phần 4. Từng chức năng chạy như thế nào

### 🔍 Tìm kiếm (phần 2)
1. Người dùng gõ vào ô → [ThanhTimKiem.jsx:25-28](src/components/ThanhTimKiem.jsx#L25-L28) gọi `khiDoiTuKhoa(chữ vừa gõ)`.
2. Hàm đó chính là `xuLyDoiTuKhoa` của `App` ([App.jsx:278-285](src/App.jsx#L278-L285)) → `setTuKhoaTimKiem(...)`, đồng thời chuyển về bảng tin và hiện bảng tin nếu đang ẩn.
3. `App` render lại → `locBaiViet(posts, tuKhoaTimKiem)` ([App.jsx:57](src/App.jsx#L57)) tính ra danh sách mới → truyền xuống `NewsFeed`.
4. `locBaiViet` ([xuLyChuoi.js:24-44](src/tienIch/xuLyChuoi.js#L24-L44)) gọi `boDauTiengViet` ([xuLyChuoi.js:10-18](src/tienIch/xuLyChuoi.js#L10-L18)) để tìm không cần gõ dấu. `normalize("NFD")` tách "ọ" thành "o" + dấu, rồi xóa phần dấu; "đ" đổi riêng thành "d".
5. Gõ bắt đầu bằng `@` thì chỉ tìm theo username ([xuLyChuoi.js:31-35](src/tienIch/xuLyChuoi.js#L31-L35)).
6. `ToSangTuKhoa` ([ToSangTuKhoa.jsx:8-42](src/components/ToSangTuKhoa.jsx#L8-L42)) tìm vị trí từ khóa trong bản không dấu, rồi bọc đúng đoạn đó của bản gốc trong thẻ `<mark>` (tô vàng) ở dòng 31.
7. Ô gợi ý hiện tối đa 5 người dùng ([xuLyChuoi.js:65](src/tienIch/xuLyChuoi.js#L65)). Bấm vào một người → [ThanhTimKiem.jsx:30-34](src/components/ThanhTimKiem.jsx#L30-L34) mở trang cá nhân người đó.

### 📌 Header (phần 1)
- Thanh công cụ dùng CSS `position: sticky; top: 0` ([index.css:756-757](src/index.css#L756-L757)) nên dính trên cùng khi cuộn.
- Thông báo và menu tài khoản dùng **một state** `menuDangMo` ([DauTrang.jsx:33](src/components/DauTrang.jsx#L33)) nhận giá trị `null`, `"thongBao"` hoặc `"taiKhoan"`, thay vì hai biến true/false. Nhờ vậy chắc chắn chỉ một menu mở tại một thời điểm. Hàm bật/tắt ở [DauTrang.jsx:43-48](src/components/DauTrang.jsx#L43-L48).
- Bấm ra ngoài thì đóng menu nhờ `useBamRaNgoai` ([DauTrang.jsx:37](src/components/DauTrang.jsx#L37)).

### 👍 Thích dạng bật / tắt
Mỗi bài có thêm trường `daThich` ([posts.js:23](src/data/posts.js#L23)). Hàm `handleLike` ([App.jsx:98-109](src/App.jsx#L98-L109)) đảo ngược nó (`!post.daThich`): đang thích thì trừ 1 like, chưa thích thì cộng 1. Nút đổi chữ và đổi màu dựa vào `daThich` ([NutCamXuc.jsx:73-92](src/components/NutCamXuc.jsx#L73-L92)). Rê chuột vào nút thì chọn được cảm xúc khác, xem [Phần 8](#phần-8-chức-năng-mạng-xã-hội-cảm-xúc-ảnh-lưu-bài-theo-dõi-trả-lời-bình-luận).

### 💬 Bình luận
1. Bấm "💬 Bình luận" để mở hoặc đóng ([PostCard.jsx:215](src/components/PostCard.jsx#L215)).
2. Gõ chữ: ô nhập là component riêng `ONhapBinhLuan`, giữ chữ đang gõ trong state `noiDung` ([ONhapBinhLuan.jsx:11](src/components/ONhapBinhLuan.jsx#L11)).
3. Khi gửi, `preventDefault()` chặn form tải lại trang ([ONhapBinhLuan.jsx:15](src/components/ONhapBinhLuan.jsx#L15)), rồi gọi `khiGui(...)` ([ONhapBinhLuan.jsx:17](src/components/ONhapBinhLuan.jsx#L17)).
4. Callback đi ngược lên:
   - [KhungBinhLuan.jsx:58](src/components/KhungBinhLuan.jsx#L58): `KhungBinhLuan` nhận chữ, gọi tiếp `khiGuiBinhLuan(noiDung, null)` (`null` = bình luận mới, không phải trả lời).
   - [PostCard.jsx:246](src/components/PostCard.jsx#L246): `PostCard` gắn thêm `post.id`.
   - [App.jsx:209-235](src/App.jsx#L209-L235): `App.xuLyBinhLuan` tạo bình luận mới và thêm vào mảng `binhLuan` (bản sao mới).

### ✏️ Sửa / 🗑️ Xóa bài của mình
- Kiểm tra bài của mình: [PostCard.jsx:45](src/components/PostCard.jsx#L45). Chỉ khi đúng mới hiện nút "⋯" ([PostCard.jsx:159](src/components/PostCard.jsx#L159)).
- **Sửa:**
  1. [PostCard.jsx:62-65](src/components/PostCard.jsx#L62-L65): bật chế độ sửa.
  2. [PostCard.jsx:162-181](src/components/PostCard.jsx#L162-L181): hiện ô sửa.
  3. [PostCard.jsx:67-73](src/components/PostCard.jsx#L67-L73): lưu, gọi `onSua`.
  4. [App.jsx:253-257](src/App.jsx#L253-L257): `App` cập nhật nội dung và gắn `daChinhSua: true`, nên bài hiện chữ "Đã chỉnh sửa" ([PostCard.jsx:149](src/components/PostCard.jsx#L149)).
- **Xóa:** [PostCard.jsx:75-79](src/components/PostCard.jsx#L75-L79) hỏi `window.confirm` trước, rồi gọi `onXoa(id)` → [App.jsx:259-261](src/App.jsx#L259-L261) dùng `filter` bỏ bài đó.

### 🕒 Thời gian "5 phút trước"
- Mỗi bài lưu `thoiGianDang` dạng số mili giây ([posts.js:146](src/data/posts.js#L146)).
- `thoiGianTuongDoi` ([thoiGian.js:18-28](src/tienIch/thoiGian.js#L18-L28)) lấy giờ hiện tại trừ đi giờ đăng → "Vừa xong", "x phút trước", "x giờ trước", "Hôm qua"...
- `useDongHo` ([useDongHo.js:8-20](src/tienIch/useDongHo.js#L8-L20)) cập nhật `bayGio` mỗi 60 giây → `App` render lại → chữ tự đổi mà không cần F5.
- Hiển thị ở [PostCard.jsx:116-118](src/components/PostCard.jsx#L116-L118). Rê chuột vào để xem ngày giờ đầy đủ (thuộc tính `title`).

### ✏️ Đăng bài viết
1. **Gõ nội dung:** `KhungDangBai` giữ chữ đang gõ trong state cục bộ `noiDung` ([KhungDangBai.jsx:18](src/components/KhungDangBai.jsx#L18)). Ô nhập là controlled input ([KhungDangBai.jsx:97-98](src/components/KhungDangBai.jsx#L97-L98)). Có bộ đếm ký tự tối đa 500 ký tự.
2. **Validation (ô trống thì báo lỗi):** `coTheDang` là dữ liệu dẫn xuất ([KhungDangBai.jsx:29](src/components/KhungDangBai.jsx#L29)). Bấm Đăng khi ô trống thì [KhungDangBai.jsx:37-40](src/components/KhungDangBai.jsx#L37-L40) gọi `setLoi("⚠️ Vui lòng nhập nội dung hoặc chọn ảnh.")` rồi `return` (dừng, không đăng). Dòng lỗi chỉ hiện khi có lỗi: `{loi && <p>...}` ([KhungDangBai.jsx:118](src/components/KhungDangBai.jsx#L118)). Gõ lại thì `xuLyNhap` xóa lỗi ([KhungDangBai.jsx:74-77](src/components/KhungDangBai.jsx#L74-L77)).
3. **Bấm "📤 Đăng bài" hoặc Ctrl + Enter:** `xuLyDang` ([KhungDangBai.jsx:33-48](src/components/KhungDangBai.jsx#L33-L48)) chặn form tải lại trang, gọi callback `khiDangBai(noiDung, chuDe, anh)` báo lên App (kèm chủ đề chọn ở [KhungDangBai.jsx:141-150](src/components/KhungDangBai.jsx#L141-L150)), rồi xóa trắng ô nhập.
4. **App tạo bài viết mới** trong `xuLyDangBai` ([App.jsx:160-195](src/App.jsx#L160-L195)):
   - Lấy tên, tên đăng nhập, ảnh từ `nguoiDungHienTai`.
   - `id` và `thoiGianDang` dùng `Date.now()` (số mili giây hiện tại, không bao giờ trùng).
   - `likes: 0`, `daThich: false`, `binhLuan: []`.
5. **Thêm vào đầu danh sách** bằng mảng mới: `setPosts(prev => [baiVietMoi, ...prev])` ([App.jsx:185](src/App.jsx#L185)). Đây là cập nhật bất biến: không dùng `push` vì `push` sửa mảng cũ.
6. **Bỏ tìm kiếm và bộ lọc** ([App.jsx:188-192](src/App.jsx#L188-L192)) để chắc chắn thấy ngay bài vừa đăng ở đầu bảng tin.
7. Bài mới **tự lưu vào localStorage** (nhờ `useLuuTru`), có nút "⋯" để sửa/xóa vì là bài của mình, và thời gian hiện "Vừa xong".

**Nút "✏️ Đăng bài" ở menu trái** ([LeftSidebar.jsx:44](src/components/LeftSidebar.jsx#L44)) gọi `moKhungDangBai` ([App.jsx:198-206](src/App.jsx#L198-L206)): chuyển về màn hình bảng tin, rồi dùng `setTimeout` đợi React vẽ xong khung đăng bài mới đưa con trỏ vào ô nhập.

### #️⃣ Hashtag: luồng đi từ A đến Z

**Chức năng:** trong bài viết có `#react` thì chữ đó tự thành màu xanh và bấm được. Bấm vào thì bảng tin chỉ còn các bài có `#react`. Bên phải có ô "🔥 Hashtag nổi bật" xếp hạng 5 hashtag có nhiều bài nhất, và bấm vào đó cũng lọc như vậy.

**Ý tưởng chính:** bấm hashtag **coi như gõ "#react" vào ô tìm kiếm**. Vì vậy mình **tái sử dụng** toàn bộ chức năng tìm kiếm đã có, không phải viết thêm bộ lọc mới.

#### Bản đồ file: hashtag nằm ở đâu, file nào chứa gì

| Thứ tự | File | Chứa gì | Dòng |
|---|---|---|---|
| 1. Dữ liệu | `data/posts.js` | Hashtag chỉ là **chữ** trong `content`, không có trường riêng | [posts.js:20](src/data/posts.js#L20), [56](src/data/posts.js#L56), [85](src/data/posts.js#L85), [97](src/data/posts.js#L97), [119](src/data/posts.js#L119), [133](src/data/posts.js#L133), [148](src/data/posts.js#L148) |
| 2. Công cụ (hàm thuần) | `tienIch/hashtag.js` | Regex nhận ra hashtag, `layHashtag`, `demHashtag` | [hashtag.js:16-49](src/tienIch/hashtag.js#L16-L49) |
| 3. Nơi giữ state + hàm xử lý | `App.jsx` | Import `demHashtag`, tính `hashtagNoiBat`, hàm `xuLyBamHashtag`, truyền props | [App.jsx:16](src/App.jsx#L16), [61](src/App.jsx#L61), [289-294](src/App.jsx#L289-L294), [322](src/App.jsx#L322), [444-446](src/App.jsx#L444-L446) |
| 4. Trạm trung chuyển | `NewsFeed.jsx`, `DanhSachBaiViet.jsx` | Không xử lý gì, chỉ chuyển `onBamHashtag` xuống bằng `...hanhDongBaiViet` | [NewsFeed.jsx:23](src/components/NewsFeed.jsx#L23), [102](src/components/NewsFeed.jsx#L102), [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38) |
| 5. Thẻ bài viết | `PostCard.jsx` | Nhận `onBamHashtag`, đưa tiếp cho `NoiDungBaiViet` | [PostCard.jsx:23](src/components/PostCard.jsx#L23), [183-187](src/components/PostCard.jsx#L183-L187) |
| 6. Biến chữ thành nút | `NoiDungBaiViet.jsx` | `split` tách hashtag, vẽ `<button>`, `onClick` gọi callback | [NoiDungBaiViet.jsx:14-31](src/components/NoiDungBaiViet.jsx#L14-L31) |
| 7. Ô xếp hạng | `RightSidebar.jsx` | Vẽ top 5, tô màu cái đang chọn, bấm thì gọi callback | [RightSidebar.jsx:75-102](src/components/RightSidebar.jsx#L75-L102) |
| 8. Lọc bài (dùng lại) | `tienIch/xuLyChuoi.js` | `locBaiViet` tìm "#react" trong `content`, không viết riêng cho hashtag | [xuLyChuoi.js:42](src/tienIch/xuLyChuoi.js#L42) |
| 9. Gợi ý cho người dùng | `KhungDangBai.jsx` | Dòng chữ "Gõ #chủđề để gắn hashtag" | [KhungDangBai.jsx:151](src/components/KhungDangBai.jsx#L151) |
| 10. Màu sắc | `index.css` | `.hashtag`, `.muc-hashtag`, `.dang-chon`, `.thu-hang` | [index.css:1699-1782](src/index.css#L1699-L1782) |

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
Hashtag chỉ là chữ nằm trong `content` của bài viết, ví dụ [posts.js:20](src/data/posts.js#L20): `"Hôm nay bắt đầu học React! #react #hocreact"`. **Không cần thêm trường mới** vào object bài viết. Bài đăng mới cũng vậy: gõ `#chủđề` vào ô đăng bài là xong (gợi ý ở [KhungDangBai.jsx:151](src/components/KhungDangBai.jsx#L151)).

#### Bước 2: Nhận ra hashtag trong chữ (hàm thuần, không phải React)
- [hashtag.js:16](src/tienIch/hashtag.js#L16) `MAU_HASHTAG = /#[\p{L}\p{M}\p{N}_]+/gu`: regex nghĩa là "dấu `#`, sau đó là 1 hoặc nhiều chữ cái / số / gạch dưới". `\p{L}` hiểu cả chữ có dấu như "giáng".
- [hashtag.js:22](src/tienIch/hashtag.js#L22) `TACH_HASHTAG`: cùng mẫu nhưng có ngoặc `( )`. Nhờ ngoặc mà `split()` **giữ lại** hashtag trong kết quả.
- [hashtag.js:26-29](src/tienIch/hashtag.js#L26-L29) `layHashtag`: `match` lấy hết hashtag (không có thì `match` trả `null`, nên `?? []` đổi thành mảng rỗng), rồi `map` đổi chữ thường.

#### Bước 3: Vẽ hashtag thành nút bấm (component `NoiDungBaiViet`)
- [PostCard.jsx:183-187](src/components/PostCard.jsx#L183-L187): `PostCard` không tự vẽ nội dung nữa mà giao cho con `NoiDungBaiViet`, truyền 3 props: `noiDung`, `tuKhoa` (để tô vàng), và **hàm** `khiBamHashtag={onBamHashtag}`.
- [NoiDungBaiViet.jsx:14](src/components/NoiDungBaiViet.jsx#L14): `noiDung.split(TACH_HASHTAG)` cắt `"Học #react vui"` thành `["Học ", "#react", " vui"]`. **Vị trí lẻ (1, 3, 5…) luôn là hashtag.**
- [NoiDungBaiViet.jsx:18-31](src/components/NoiDungBaiViet.jsx#L18-L31): `map` qua từng đoạn. Đoạn lẻ (`viTri % 2 === 1`) thì vẽ `<button className="hashtag">`, đoạn chẵn thì vẽ chữ thường. Đây là **conditional rendering** (toán tử `? :`) bên trong **`map` + `key`**.

#### Bước 4: Bấm hashtag trong bài viết → con báo lên cha (callback đi ngược lên)
1. [NoiDungBaiViet.jsx:24](src/components/NoiDungBaiViet.jsx#L24): `onClick={() => khiBamHashtag(doan.toLowerCase())}`. Con **gọi hàm của cha**, gửi kèm dữ liệu `"#react"`.
2. `khiBamHashtag` chính là `onBamHashtag` mà `PostCard` nhận ([PostCard.jsx:23](src/components/PostCard.jsx#L23)) và chuyển tiếp xuống ([PostCard.jsx:186](src/components/PostCard.jsx#L186)).
3. `onBamHashtag` lại chính là `xuLyBamHashtag` của App, được gói trong object `hanhDongBaiViet` ([App.jsx:322](src/App.jsx#L322)), rồi đi qua `NewsFeed` bằng **rest/spread props** ([App.jsx:416](src/App.jsx#L416) → [NewsFeed.jsx:23](src/components/NewsFeed.jsx#L23) → [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38)).
4. Kết quả: bấm ở tận cháu chắt `NoiDungBaiViet` nhưng **hàm chạy là của `App`**. Đây là cách **con đưa dữ liệu lại cho cha**.

> 💡 Một hàm đi qua 5 tầng và đổi 2 lần tên: `xuLyBamHashtag` (App) → `onBamHashtag` (NewsFeed, DanhSachBaiViet, PostCard) → `khiBamHashtag` (NoiDungBaiViet). Tên prop do **người nhận** tự đặt, còn **giá trị bên trong vẫn là cùng một hàm**.

#### Bước 5: App xử lý (state đổi ở cha)
[App.jsx:289-294](src/App.jsx#L289-L294):
```js
function xuLyBamHashtag(hashtag) {
  xuLyDoiTuKhoa(hashtag);   // dòng 161: tái sử dụng hàm tìm kiếm có sẵn
  setBoLoc("tatCa");         // dòng 162: bỏ bộ lọc "Đã thích"/"Bài của tôi" để không sót bài
  setChuDeDangChon(TAT_CA_CHU_DE); // dòng 163: bỏ lọc chủ đề (Buổi 7)
  window.scrollTo({ top: 0, behavior: "smooth" }); // dòng 164: cuộn lên đầu trang
}
```
`xuLyDoiTuKhoa` ([App.jsx:278-285](src/App.jsx#L278-L285)) làm 3 việc: `setTuKhoaTimKiem("#react")`, `setShowFeed(true)` (bảng tin đang ẩn thì hiện lại), `setManHinh({ loai: "bangTin" })` (đang ở trang cá nhân thì quay về bảng tin).

#### Bước 6: State đổi → React vẽ lại → mọi nơi tự cập nhật (**Lifting State Up**)
Chỉ **một** state `tuKhoaTimKiem` ([App.jsx:33](src/App.jsx#L33)) đổi, nhưng 4 chỗ cùng đổi theo vì đều nhận nó qua props:
| Chỗ | Nhận `tuKhoaTimKiem` thế nào | Thấy gì |
|---|---|---|
| Ô tìm kiếm trên header | [App.jsx:330](src/App.jsx#L330) | Ô hiện chữ `#react` |
| Danh sách bài | `locBaiViet(posts, tuKhoaTimKiem)` [App.jsx:57](src/App.jsx#L57), lọc theo nội dung ở [xuLyChuoi.js:38-43](src/tienIch/xuLyChuoi.js#L38-L43) | Chỉ còn 3/7 bài |
| Chữ trong bài | `tuKhoa={tuKhoaTimKiem}` [App.jsx:406](src/App.jsx#L406) | `#react` được tô vàng |
| Ô Hashtag nổi bật | [App.jsx:445](src/App.jsx#L445) → so sánh ở [RightSidebar.jsx:88](src/components/RightSidebar.jsx#L88) | Dòng `#react` đổi sang màu xanh (`dang-chon`) |

Đây chính là lý do state phải đặt ở `App`: `ThanhTimKiem`, `NewsFeed`, `RightSidebar` là **anh em**, không phải cha con, nên state phải nằm ở **cha chung** là `App`.

#### Bước 7: Ô "🔥 Hashtag nổi bật" (dữ liệu dẫn xuất)
- [App.jsx:61](src/App.jsx#L61): `const hashtagNoiBat = demHashtag(posts);`. **Không phải state**: nó được tính lại mỗi lần render từ `posts`. Vì vậy đăng bài mới có `#react` thì số đếm tự tăng, xóa bài thì tự giảm, không cần `useEffect` hay `setHashtag...` gì cả.
- [hashtag.js:33-49](src/tienIch/hashtag.js#L33-L49) `demHashtag` làm 4 bước:
  1. Dòng 36-43: đi qua từng bài, lấy hashtag của bài, `new Set(...)` để **bỏ trùng** (1 bài ghi `#react` 2 lần vẫn tính 1 bài), rồi cộng vào `bangDem`, ví dụ `{ "#react": 3, "#props": 2 }`.
  2. Dòng 45-46: `Object.entries` đổi object thành mảng `[["#react", 3], ...]`, `map` đổi thành `{ hashtag, soBai }`.
  3. Dòng 47: `sort` theo số bài giảm dần; bằng nhau thì xếp theo ABC (`localeCompare`).
  4. Dòng 48: `slice(0, 5)` lấy 5 cái đầu.
- [App.jsx:443-447](src/App.jsx#L443-L447): App truyền xuống `RightSidebar` 3 props: dữ liệu `hashtagNoiBat`, dữ liệu `tuKhoaTimKiem`, hàm `khiBamHashtag={xuLyBamHashtag}`.
- [RightSidebar.jsx:79-101](src/components/RightSidebar.jsx#L79-L101): chưa có hashtag thì hiện câu nhắc (conditional rendering), có thì `map` ra danh sách. [RightSidebar.jsx:92](src/components/RightSidebar.jsx#L92): `onClick={() => khiBamHashtag(muc.hashtag)}` gọi **đúng hàm** `xuLyBamHashtag` như ở bước 4. **Hai nút khác nhau, cùng một hàm xử lý.**

#### Bảng tóm tắt kỹ thuật từng bước
| Việc | Kỹ thuật | Dòng |
|---|---|---|
| Hashtag nằm trong nội dung, không thêm trường | Dữ liệu tối thiểu | [posts.js:20](src/data/posts.js#L20) |
| Tìm hashtag trong chữ | Regex + `match` / `split` (JavaScript) | [hashtag.js:16-29](src/tienIch/hashtag.js#L16-L29) |
| Đếm top hashtag | Dữ liệu dẫn xuất, hàm thuần | [App.jsx:61](src/App.jsx#L61), [hashtag.js:33-49](src/tienIch/hashtag.js#L33-L49) |
| App đưa hàm xuống con | Props (callback) + rest/spread | [App.jsx:322](src/App.jsx#L322), [App.jsx:446](src/App.jsx#L446) |
| Con bấm → báo lên App | Gọi callback, kèm dữ liệu `"#react"` | [NoiDungBaiViet.jsx:24](src/components/NoiDungBaiViet.jsx#L24), [RightSidebar.jsx:92](src/components/RightSidebar.jsx#L92) |
| App đổi state | `useState` / hàm `set...` | [App.jsx:289-294](src/App.jsx#L289-L294) |
| Nhiều anh em cùng thấy thay đổi | **Lifting State Up** | [App.jsx:33](src/App.jsx#L33) |
| Tô màu hashtag đang chọn | So sánh props → đổi `className` | [RightSidebar.jsx:87-91](src/components/RightSidebar.jsx#L87-L91) |
| Màu sắc | CSS | [index.css:1699-1782](src/index.css#L1699-L1782) |

### 👥 Trang Thành viên và 👤 Trang cá nhân
- Dự án **không dùng thư viện react-router** mà dùng **một state** `manHinh` ([App.jsx:46](src/App.jsx#L46)):
  - `{ loai: "bangTin" }`: bảng tin
  - `{ loai: "thanhVien" }`: danh sách thành viên
  - `{ loai: "caNhan", tenDangNhap: "minhanh" }`: trang cá nhân của một người
- `App` dùng conditional rendering để hiện đúng màn hình ([App.jsx:352-441](src/App.jsx#L352-L441)). Mọi nút điều hướng đều gọi `chuyenManHinh(...)` ([App.jsx:269-272](src/App.jsx#L269-L272)).
- **Danh sách thành viên có file riêng:** [thanhVien.js:6](src/data/thanhVien.js#L6) khai báo 7 thành viên (tên, tên đăng nhập, ảnh, lời giới thiệu). Thành viên **không phụ thuộc vào bài viết**, nên xóa hết bài thì người đó vẫn còn trong danh sách.
- **Thống kê là dữ liệu dẫn xuất:** `layDanhSachNguoiDung(danhSachThanhVien, posts)` ([xuLyChuoi.js:50-62](src/tienIch/xuLyChuoi.js#L50-L62)) đi qua từng thành viên, dùng `filter` lấy bài của người đó, rồi đếm số bài và dùng `reduce` cộng tổng lượt thích. Được gọi ở [App.jsx:56](src/App.jsx#L56).
- `TrangCaNhan` **tái sử dụng** `PostCard` ([TrangCaNhan.jsx:103](src/components/TrangCaNhan.jsx#L103)), nên ở trang cá nhân vẫn thích, bình luận, sửa, xóa được như ở bảng tin.

### 💾 Lưu dữ liệu (localStorage)
- [App.jsx:25](src/App.jsx#L25): `useLuuTru("letters-social:bai-viet", initialPosts)` thay cho `useState(initialPosts)`.
- **Lần đầu tải trang:** [useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20) đọc localStorage. Có dữ liệu thì dùng, không có thì dùng dữ liệu mẫu.
- **Mỗi lần `posts` đổi:** [useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30) ghi lại bằng `JSON.stringify` (localStorage chỉ lưu được chuỗi).
- Nút **"🔄 Khôi phục dữ liệu mẫu"** gọi [App.jsx:263-267](src/App.jsx#L263-L267).
- **Xem bằng F12:** tab **Application** → **Local storage** → chọn địa chỉ trang → xem 2 dòng `letters-social:bai-viet` và `letters-social:che-do-toi`.

### 🗂️ Lọc và sắp xếp
- State `boLoc` và `kieuSapXep` nằm ở `App` ([App.jsx:34-35](src/App.jsx#L34-L35)).
- **Vì sao để ở `App` mà không để trong `NewsFeed`?** Vì nút "Ẩn bảng tin" làm `NewsFeed` bị **unmount** (gỡ khỏi trang), và state bên trong nó sẽ mất theo. Để ở `App` thì ẩn rồi hiện lại vẫn giữ lựa chọn cũ (liên hệ câu 4 buổi 5).
- Thứ tự xử lý: tìm kiếm → chủ đề → lọc → sắp xếp ([App.jsx:57-60](src/App.jsx#L57-L60)). Hàm sắp xếp ở [xuLyBaiViet.js:25-36](src/tienIch/xuLyBaiViet.js#L25-L36), hàm lọc ở [xuLyBaiViet.js:39-54](src/tienIch/xuLyBaiViet.js#L39-L54).

### 🌙 Giao diện sáng / tối
- State `cheDoToi` ([App.jsx:26](src/App.jsx#L26), cũng lưu localStorage) → `useEffect` gắn `data-giao-dien="toi"` lên thẻ `<html>` ([App.jsx:92-94](src/App.jsx#L92-L94)).
- CSS dùng **biến CSS**: màu sáng khai báo ở [index.css:9-15](src/index.css#L9-L15), màu tối ở [index.css:1489](src/index.css#L1489). Chế độ tối chỉ cần đổi giá trị các biến, và các chỗ dùng biến tự đổi màu theo.

### 📱 Responsive cho điện thoại
Phần này **chỉ dùng CSS** ([index.css:1408-1482](src/index.css#L1408-L1482)), không cần JavaScript:
- Ẩn hai sidebar và menu trên header.
- Hiện `ThanhDieuHuongDuoi` cố định ở đáy màn hình (`position: fixed; bottom: 0`).
- Chừa khoảng trống phía dưới để thanh này không che nội dung.

Component thanh dưới ở [ThanhDieuHuongDuoi.jsx:8](src/components/ThanhDieuHuongDuoi.jsx#L8): danh sách nút là một mảng, và các nút được tạo bằng `map()`.

---

## Phần 5. Câu hỏi vấn đáp thường gặp và cách trả lời

**❓ Props và State khác nhau thế nào?**
Props là dữ liệu cha truyền cho con, con chỉ được đọc ([PostCard.jsx:23](src/components/PostCard.jsx#L23)). State là dữ liệu riêng của component, thay đổi bằng hàm `set...` và mỗi lần đổi thì giao diện vẽ lại ([PostCard.jsx:38](src/components/PostCard.jsx#L38)).

**❓ Lifting State Up là gì? Cho ví dụ trong dự án.**
Là đưa state lên component cha chung khi nhiều component con cần dùng chung. Ví dụ: `tuKhoaTimKiem` đặt ở `App` ([App.jsx:33](src/App.jsx#L33)) vì `ThanhTimKiem` cần để nhập còn `NewsFeed` cần để hiển thị kết quả, mà hai component này không phải cha con với nhau.

**❓ Con muốn thay đổi dữ liệu của cha thì làm sao?**
Cha truyền xuống một hàm (callback) qua props. Con gọi hàm đó, kèm dữ liệu cần thiết. Ví dụ `PostCard` gọi `onLike(post.id)` ([PostCard.jsx:236](src/components/PostCard.jsx#L236)), thực chất là chạy `handleLike` của `App` ([App.jsx:98](src/App.jsx#L98)).

**❓ Tại sao danh sách bài viết đã lọc không phải là state?**
Vì nó tính được từ `posts` và `tuKhoaTimKiem` ([App.jsx:56-60](src/App.jsx#L56-L60)). Lưu thêm state thì phải tự đồng bộ hai bản dữ liệu, rất dễ sai lệch. Tính trực tiếp khi render thì luôn đúng.

**❓ Tại sao phải viết `{ ...post, likes: ... }` mà không sửa thẳng `post.likes++`?**
Vì React so sánh tham chiếu: object cũ bị sửa vẫn là object cũ, React không nhận ra thay đổi nên không render lại. Phải tạo object mới ([App.jsx:101-106](src/App.jsx#L101-L106)).

**❓ Tại sao phải `[...danhSach].sort()` mà không `danhSach.sort()`?**
Vì `sort()` sửa luôn mảng gốc, mà mảng gốc là state. Không được sửa state trực tiếp, nên phải sao chép trước ([xuLyBaiViet.js:26](src/tienIch/xuLyBaiViet.js#L26)).

**❓ `useEffect` dùng khi nào? Chỗ nào trong dự án không cần `useEffect`?**
Dùng để đồng bộ với thứ ngoài React: tiêu đề tab ([App.jsx:67](src/App.jsx#L67)), localStorage ([useLuuTru.js:24](src/tienIch/useLuuTru.js#L24)), hẹn giờ ([useDongHo.js:11](src/tienIch/useDongHo.js#L11)), sự kiện trên `document` ([useBamRaNgoai.js:11](src/tienIch/useBamRaNgoai.js#L11)). Không cần cho việc tính toán dữ liệu (lọc, sắp xếp) hay xử lý click; những việc đó làm trong lúc render hoặc trong event handler.

**❓ Cleanup trong `useEffect` để làm gì? Cho ví dụ.**
Để dọn dẹp khi component bị gỡ, tránh chạy ngầm và rò rỉ bộ nhớ. Ví dụ `clearInterval` ([useDongHo.js:16](src/tienIch/useDongHo.js#L16)), `removeEventListener` ([useBamRaNgoai.js:24](src/tienIch/useBamRaNgoai.js#L24)).

**❓ Custom hook là gì? Dự án có những hook nào?**
Là hàm tự viết, tên bắt đầu bằng `use`, bên trong dùng các hook của React, để đóng gói logic dùng lại nhiều nơi. Dự án có `useLuuTru` ([useLuuTru.js:10](src/tienIch/useLuuTru.js#L10)), `useDongHo` ([useDongHo.js:8](src/tienIch/useDongHo.js#L8)), `useBamRaNgoai` ([useBamRaNgoai.js:10](src/tienIch/useBamRaNgoai.js#L10)).

**❓ `useRef` khác `useState` thế nào?**
Cả hai đều giữ giá trị giữa các lần render. Nhưng đổi state thì giao diện vẽ lại, còn đổi ref thì không. Dự án dùng ref để nắm thẻ HTML thật ([ThanhTimKiem.jsx:18](src/components/ThanhTimKiem.jsx#L18)), nhằm kiểm tra có bấm ra ngoài menu hay không.

**❓ Tại sao cần `key` khi dùng `map()`?**
Để React nhận ra phần tử nào là phần tử nào khi danh sách thay đổi (thêm, xóa, sắp xếp lại), nhờ đó giữ đúng state cho từng thẻ ([DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38)). Key nên là `id` duy nhất, không nên dùng index.

**❓ Chuyển trang không dùng react-router thì làm thế nào?**
Dùng một state `manHinh` ở `App` ([App.jsx:46](src/App.jsx#L46)) để ghi nhớ đang xem màn hình nào, rồi dùng conditional rendering để hiện component tương ứng ([App.jsx:352-441](src/App.jsx#L352-L441)). Nhược điểm là không có đường dẫn URL riêng cho từng trang, nên không bấm nút Back của trình duyệt được.

**❓ Tại sao F5 không mất dữ liệu?**
Vì `useLuuTru` lưu `posts` vào localStorage mỗi khi nó thay đổi ([useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30)), và lần tải trang sau thì đọc lại từ localStorage làm giá trị ban đầu ([useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20)).

**❓ Vì sao xóa hết bài viết mà người đó vẫn còn trong danh sách thành viên?**
Vì danh sách thành viên nằm ở file riêng [thanhVien.js:6](src/data/thanhVien.js#L6), không tính ra từ bài viết. Chỉ có phần thống kê (số bài, lượt thích) là tính từ bài viết ([xuLyChuoi.js:50-62](src/tienIch/xuLyChuoi.js#L50-L62)), nên xóa hết bài thì người đó vẫn còn, chỉ là 0 bài viết.

**❓ Đăng bài chạy thế nào?**
`KhungDangBai` giữ chữ đang gõ trong state cục bộ. Khi bấm Đăng, nó gọi callback `khiDangBai` báo lên `App`. `App` tạo object bài viết mới rồi gọi `setPosts(prev => [baiVietMoi, ...prev])` để thêm vào đầu danh sách bằng một mảng mới ([App.jsx:160-195](src/App.jsx#L160-L195)).

**❓ Sao không dùng `posts.push(baiVietMoi)`?**
Vì `push` sửa trực tiếp mảng cũ (state), React không nhận ra thay đổi. Phải tạo mảng mới bằng spread `[baiVietMoi, ...prev]`.

**❓ Controlled input là gì?**
Là ô nhập có `value` lấy từ state và `onChange` cập nhật state ([ONhapBinhLuan.jsx:25-26](src/components/ONhapBinhLuan.jsx#L25-L26)). Nhờ đó React kiểm soát hoàn toàn nội dung ô nhập, ví dụ muốn xóa trắng chỉ cần set state về chuỗi rỗng.

**❓ Bấm hashtag thì chạy thế nào? Dùng kỹ thuật gì?**
Nút hashtag nằm trong `NoiDungBaiViet`, là cháu của `App`. `App` truyền hàm `xuLyBamHashtag` xuống qua props (đổi tên thành `onBamHashtag` rồi `khiBamHashtag`). Khi bấm, con gọi `khiBamHashtag("#react")` ([NoiDungBaiViet.jsx:24](src/components/NoiDungBaiViet.jsx#L24)), tức là chạy hàm của `App` ([App.jsx:289-294](src/App.jsx#L289-L294)). Hàm này đổi state `tuKhoaTimKiem`, nên bảng tin, ô tìm kiếm và ô Hashtag nổi bật cùng cập nhật. Kỹ thuật: **props truyền hàm xuống, callback báo lên, Lifting State Up**.

**❓ Sao không tạo state riêng cho hashtag đang chọn?**
Vì bấm hashtag về bản chất là tìm kiếm theo chữ `#react`. Dùng lại `tuKhoaTimKiem` thì có sẵn ô tìm kiếm hiện chữ, nút ✕ để bỏ lọc, tô vàng, đếm "Tìm thấy 3/7". Thêm state mới thì phải viết lại tất cả những thứ đó (cách làm nếu thầy yêu cầu: [Bài 9 ở Phần 6](#bài-9-dùng-state-riêng-hashtagdangchon-không-đụng-vào-ô-tìm-kiếm)).

**❓ `hashtagNoiBat` có phải state không? Sao không dùng `useEffect` để đếm?**
Không. Nó là dữ liệu dẫn xuất, tính từ `posts` mỗi lần render ([App.jsx:61](src/App.jsx#L61)). `posts` đổi thì nó tự đúng. Dùng `useState` + `useEffect` để đếm là thừa: vừa render 2 lần, vừa có lúc dữ liệu lệch nhau.

**❓ `new Set()` ở [hashtag.js:38](src/tienIch/hashtag.js#L38) để làm gì?**
`Set` là tập hợp không chứa phần tử trùng. Một bài ghi `#react #react` thì chỉ tính 1 bài. Bỏ `new Set` thì sẽ thành đếm **số lần xuất hiện** chứ không phải **số bài**.

**❓ Sao `split` lại cho ra hashtag ở vị trí lẻ?**
Vì regex có ngoặc `( )` ([hashtag.js:22](src/tienIch/hashtag.js#L22)), `split` sẽ chèn phần khớp vào giữa các đoạn: `[chữ, hashtag, chữ, hashtag, chữ]`. Chữ luôn ở vị trí chẵn (kể cả chuỗi rỗng `""` nếu bài bắt đầu bằng hashtag), hashtag luôn ở vị trí lẻ.

---

## Phần 6. Thầy bảo "xóa dòng này, code trường hợp khác"

### 6.1. Cách làm chung (4 câu hỏi tự hỏi trước khi sửa)

Khi thầy chỉ vào một dòng và bảo sửa, đừng sửa ngay. Hãy trả lời 4 câu này, mỗi câu tương ứng một chỗ trong code:

1. **Dữ liệu nằm ở đâu?** Tìm `useState` / `useLuuTru`. Gần như mọi dữ liệu dùng chung đều nằm ở [App.jsx:25-46](src/App.jsx#L25-L46). Dữ liệu riêng một thẻ thì nằm trong component đó (ví dụ [PostCard.jsx:38-40](src/components/PostCard.jsx#L38-L40)).
2. **Ai đổi dữ liệu đó?** Tìm hàm có gọi `set...`. Ví dụ đổi lượt thích là `handleLike` ([App.jsx:98-109](src/App.jsx#L98-L109)). Muốn đổi **cách xử lý** thì sửa ở đây.
3. **Dữ liệu được tính thêm gì?** Tìm phần dữ liệu dẫn xuất ([App.jsx:56-61](src/App.jsx#L56-L61)) và các hàm trong `tienIch/`. Muốn đổi **cách lọc / đếm / sắp xếp** thì sửa ở đây.
4. **Ai hiển thị, ai bấm?** Theo props từ `App` xuống con (`<NewsFeed ...>`, `<RightSidebar ...>`). Muốn đổi **giao diện** hoặc **nút bấm** thì sửa ở component con. Nếu con cần thêm dữ liệu hay hàm mới thì phải **thêm prop ở cả 2 đầu**: chỗ cha truyền và chỗ con nhận (trong `function Con({ ... })`).

> 🧭 **Mẹo nhớ:** sửa **giao diện** → sửa ở con. Sửa **dữ liệu / cách xử lý** → sửa ở `App` hoặc `tienIch`. Con cần thứ cha có → **thêm prop**. Con cần báo cho cha → **truyền hàm xuống, con gọi hàm**.

### 6.2. Bài tập về hashtag (có lời giải)

#### Bài 1: Chỉ hiện top 3 thay vì top 5
- **Sửa ở:** [App.jsx:61](src/App.jsx#L61). Hàm `demHashtag` đã có tham số thứ hai `soLuongToiDa` ([hashtag.js:33](src/tienIch/hashtag.js#L33)), nên chỉ cần truyền thêm số.
```js
const hashtagNoiBat = demHashtag(posts, 3);
```

#### Bài 2: Đếm số LẦN xuất hiện, không phải số BÀI
- **Sửa ở:** [hashtag.js:38](src/tienIch/hashtag.js#L38): bỏ `new Set(...)`, vì `Set` là thứ bỏ trùng.
```js
const hashtagCuaBai = layHashtag(baiViet.content); // không bỏ trùng nữa
```
- Đổi chữ hiển thị ở [RightSidebar.jsx:96](src/components/RightSidebar.jsx#L96): `{muc.soBai} lần` (cho đẹp thì đổi tên `soBai` thành `soLan` ở cả [hashtag.js:46-47](src/tienIch/hashtag.js#L46-L47) và RightSidebar).

#### Bài 3: Bấm lại hashtag đang chọn thì bỏ lọc (bật / tắt)
- **Sửa ở:** [App.jsx:289-294](src/App.jsx#L289-L294). Thêm `if` ở đầu hàm: hashtag bấm vào trùng với từ khóa đang tìm thì xóa từ khóa.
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
- **Xóa** [App.jsx:293](src/App.jsx#L293) (`window.scrollTo(...)`). Xong.

#### Bài 5: Bấm hashtag nhưng giữ nguyên bộ lọc "Đã thích" / "Bài của tôi"
- **Xóa** [App.jsx:291](src/App.jsx#L291) (`setBoLoc("tatCa")`).
- Giải thích kết quả: vì thứ tự xử lý là tìm kiếm → chủ đề → lọc → sắp xếp ([App.jsx:57-60](src/App.jsx#L57-L60)), nên đang ở "Đã thích" mà bấm `#react` thì chỉ thấy **những bài vừa có #react vừa đã thích**.

#### Bài 6: Bắt buộc bài viết phải có ít nhất 1 hashtag mới cho đăng
- **Sửa ở:** [KhungDangBai.jsx:29](src/components/KhungDangBai.jsx#L29) (dữ liệu dẫn xuất `coTheDang`). Hàm `xuLyDang` kiểm tra biến này ở [KhungDangBai.jsx:37](src/components/KhungDangBai.jsx#L37), nên **chỉ sửa 1 dòng** là không đăng được nữa. Nhớ đổi câu báo lỗi ở [KhungDangBai.jsx:38](src/components/KhungDangBai.jsx#L38) cho đúng.
```js
// dòng 1-3: thêm import
import { layHashtag } from "../tienIch/hashtag";

// dòng 22: đổi điều kiện
const coTheDang = noiDungGon !== "" && layHashtag(noiDungGon).length > 0;
```
- Đổi câu gợi ý ở [KhungDangBai.jsx:151](src/components/KhungDangBai.jsx#L151) thành "Bài viết cần ít nhất 1 #hashtag".

#### Bài 7: Mỗi bài tối đa 3 hashtag
- Cũng sửa [KhungDangBai.jsx:29](src/components/KhungDangBai.jsx#L29) (nhớ thêm import như bài 6):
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
- Ô Hashtag nổi bật bên phải vẫn bấm được, vì nó gọi hàm qua đường khác ([App.jsx:446](src/App.jsx#L446)).
- Muốn dọn sạch: xóa prop `khiBamHashtag` ở [NoiDungBaiViet.jsx:11](src/components/NoiDungBaiViet.jsx#L11) và [PostCard.jsx:186](src/components/PostCard.jsx#L186). Đây là ví dụ "**thêm prop thì sửa 2 đầu, xóa prop cũng xóa 2 đầu**".

#### Bài 9: Dùng state riêng `hashtagDangChon`, không đụng vào ô tìm kiếm
Đây là bài khó nhất, vì phải **thêm state mới** và **thêm prop mới**. Làm theo đúng 4 câu hỏi ở 6.1:
1. **Dữ liệu ở đâu?** Thêm state ở `App`, gần [App.jsx:33](src/App.jsx#L33):
   ```js
   const [hashtagDangChon, setHashtagDangChon] = useState("");
   ```
2. **Dữ liệu tính thêm gì?** Thêm một bước lọc vào giữa tìm kiếm và bộ lọc ([App.jsx:57-59](src/App.jsx#L57-L59)). Nhớ import `layHashtag` ở [App.jsx:16](src/App.jsx#L16):
   ```js
   const baiVietSauTimKiem = locBaiViet(posts, tuKhoaTimKiem);
   const baiVietSauHashtag = hashtagDangChon === ""
     ? baiVietSauTimKiem
     : baiVietSauTimKiem.filter(bv => layHashtag(bv.content).includes(hashtagDangChon));
   const baiVietSauChuDe = locTheoChuDe(baiVietSauHashtag, chuDeDangChon);
   const baiVietSauLoc = locTheoBoLoc(baiVietSauChuDe, boLoc, nguoiDungHienTai.tenDangNhap);
   ```
3. **Ai đổi dữ liệu?** Viết lại [App.jsx:289-294](src/App.jsx#L289-L294):
   ```js
   function xuLyBamHashtag(hashtag) {
     setHashtagDangChon(cu => (cu === hashtag ? "" : hashtag)); // bấm lại thì bỏ chọn
     setManHinh({ loai: "bangTin" });
     setShowFeed(true);
   }
   ```
4. **Ai hiển thị?** Ô bên phải phải biết hashtag nào đang chọn. Đổi prop ở [App.jsx:445](src/App.jsx#L445) thành `hashtagDangChon={hashtagDangChon}`, rồi ở `RightSidebar` đổi tên prop nhận ([RightSidebar.jsx:51](src/components/RightSidebar.jsx#L51)) và đổi điều kiện ở [RightSidebar.jsx:88](src/components/RightSidebar.jsx#L88) thành `hashtagDangChon === muc.hashtag`.

#### Bài 10: Chuyển ô "Hashtag nổi bật" từ cột phải sang đầu bảng tin
- `App` vẫn giữ dữ liệu và hàm, **chỉ đổi người nhận props**: bỏ 3 props ở [App.jsx:444-446](src/App.jsx#L444-L446), truyền chúng cho `<NewsFeed ...>` ([App.jsx:404-417](src/App.jsx#L404-L417)).
- Cắt khối `<section className="panel hashtag-card">` ([RightSidebar.jsx:75-102](src/components/RightSidebar.jsx#L75-L102)) dán vào `NewsFeed`, rồi thêm 3 prop đó vào danh sách nhận ở [NewsFeed.jsx:11-24](src/components/NewsFeed.jsx#L11-L24) (đặt **trước** `...hanhDongBaiViet`).
- Ý nghĩa: state đặt ở cha chung `App` nên muốn hiện ở đâu cũng được, chỉ cần truyền props tới đó.

### 6.3. Bài tập về các chức năng khác (cùng cách nghĩ)

| Thầy yêu cầu | Sửa dòng nào | Code mới |
|---|---|---|
| Bài mới đăng nằm **cuối** danh sách | [App.jsx:185](src/App.jsx#L185) | `setPosts(prev => [...prev, baiVietMoi]);` |
| Đăng bài xong **giữ nguyên** từ khóa tìm kiếm | Xóa [App.jsx:188](src/App.jsx#L188) | (xóa dòng `setTuKhoaTimKiem("")`) |
| Nút Thích chỉ thích được, **không bỏ thích** | [App.jsx:100-107](src/App.jsx#L100-L107) | `post.id === id && !post.daThich ? { ...post, daThich: true, likes: post.likes + 1, camXuc: "thich" } : post` |
| Thích tăng **2** lượt thay vì 1 | [App.jsx:104](src/App.jsx#L104) | đổi `post.likes + 1` → `post.likes + 2`, `post.likes - 1` → `post.likes - 2` |
| Bình luận mới hiện **trên cùng** | [App.jsx:224](src/App.jsx#L224) | `binhLuan: [binhLuanMoi, ...post.binhLuan]` |
| Xóa bài **không hỏi** xác nhận | [PostCard.jsx:75-79](src/components/PostCard.jsx#L75-L79) | bỏ `window.confirm(...)`, gọi thẳng `onXoa(post.id)` |
| Tìm kiếm **chỉ theo nội dung**, không theo tên | [xuLyChuoi.js:40-41](src/tienIch/xuLyChuoi.js#L40-L41) | xóa 2 dòng `author` và `username` (và dấu `\|\|` thừa) |
| Bài viết tối đa **200** ký tự | [KhungDangBai.jsx:6](src/components/KhungDangBai.jsx#L6) | `const SO_KY_TU_TOI_DA = 200;` |
| Thêm bộ lọc "Có hashtag" | [xuLyBaiViet.js:39-54](src/tienIch/xuLyBaiViet.js#L39-L54) + nút trong NewsFeed | thêm `if (boLoc === "coHashtag") return danhSach.filter(bv => layHashtag(bv.content).length > 0);` |

> ✅ **Cách trình bày khi vấn đáp:** "Dữ liệu này nằm ở state … trong `App` dòng …. Hàm đổi nó là … dòng …. Em sửa dòng … thành …. Vì `App` truyền xuống con qua props nên con tự cập nhật, không phải sửa con." Nói đủ 4 ý này là thầy thấy mình hiểu luồng dữ liệu.

---

## Phần 7. Buổi 7: Conditional Rendering

### 7.1. Đối chiếu bài của thầy với dự án

Thầy có ghi: *"Nếu tên hàm/đường dẫn thực tế khác, giữ nguyên logic cũ và điều chỉnh tên tương ứng"*. Dự án mình đặt tên tiếng Việt, nên đây là bảng đổi tên:

| Tên trong bài của thầy | Tên trong dự án | Ở đâu |
|---|---|---|
| `CreatePostForm`, `onAddPost`, `handleAddPost` | `KhungDangBai`, `khiDangBai`, `xuLyDangBai` | [KhungDangBai.jsx:17](src/components/KhungDangBai.jsx#L17), [App.jsx:160](src/App.jsx#L160) |
| `showForm`, `setShowForm` | `hienKhungDangBai`, `setHienKhungDangBai` | [App.jsx:37](src/App.jsx#L37) |
| `expanded`, `isLongPost` | `moRong`, `laBaiDai` | [PostCard.jsx:41](src/components/PostCard.jsx#L41), [PostCard.jsx:54](src/components/PostCard.jsx#L54) |
| `post.topic`, `selectedTopic` | `post.chuDe`, `chuDeDangChon` | [posts.js:21](src/data/posts.js#L21), [App.jsx:38](src/App.jsx#L38) |
| `filteredPosts` | `baiVietHienThi` (qua 4 bước lọc) | [App.jsx:57-60](src/App.jsx#L57-L60) |
| `post.liked` | `post.daThich` | [posts.js:23](src/data/posts.js#L23) |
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

- **State:** [App.jsx:37](src/App.jsx#L37) `const [hienKhungDangBai, setHienKhungDangBai] = useState(false)`, mặc định ẩn.
- **Nút:** [App.jsx:363-370](src/App.jsx#L363-L370). Bấm thì `setHienKhungDangBai(dangHien => !dangHien)` ([dòng 367](src/App.jsx#L367)): đang `true` thành `false` và ngược lại (functional update).
- **`? :` chọn chữ trên nút:** [App.jsx:369](src/App.jsx#L369) `{hienKhungDangBai ? "✕ Đóng biểu mẫu" : "✏️ Tạo bài viết"}`. Lúc nào cũng có chữ, chỉ là chữ nào.
- **`&&` quyết định có vẽ form hay không:** [App.jsx:371-378](src/App.jsx#L371-L378) `{hienKhungDangBai && <KhungDangBai ... />}`. `false` thì React **không vẽ gì cả** (KhungDangBai bị unmount).
- **Chức năng cũ vẫn chạy:** callback `khiDangBai={xuLyDangBai}` giữ nguyên ([App.jsx:376](src/App.jsx#L376)). Nút "✏️ Đăng bài" ở menu trái gọi `moKhungDangBai`, giờ có thêm `setHienKhungDangBai(true)` ([App.jsx:200](src/App.jsx#L200)) để mở khung ra trước khi đưa con trỏ vào.

**Validation khi đăng** (yêu cầu "Form rỗng báo lỗi"):
- State lỗi: [KhungDangBai.jsx:20](src/components/KhungDangBai.jsx#L20) `const [loi, setLoi] = useState("")`.
- Kiểm tra: [KhungDangBai.jsx:37-40](src/components/KhungDangBai.jsx#L37-L40). Ô trống thì `setLoi(...)` và `return` (không đăng).
- Hiện lỗi: [KhungDangBai.jsx:118](src/components/KhungDangBai.jsx#L118) `{loi && <p className="loi-form">{loi}</p>}`. Chuỗi rỗng `""` là falsy nên không hiện gì.
- Gõ lại thì hết lỗi: [KhungDangBai.jsx:74-77](src/components/KhungDangBai.jsx#L74-L77).

> ⚠️ **Lưu ý:** state `noiDung` và `loi` nằm trong `KhungDangBai`. Đóng biểu mẫu thì component bị unmount, nên **chữ đang gõ dở bị mất**. Muốn giữ lại thì phải đưa `noiDung` lên `App` (lifting state up), giống lý do `boLoc` nằm ở `App`.

### 7.4. Bài 3: Xem thêm / Thu gọn

- [PostCard.jsx:15](src/components/PostCard.jsx#L15): hằng số `SO_KY_TU_RUT_GON = 120`.
- [PostCard.jsx:41](src/components/PostCard.jsx#L41): state cục bộ `moRong`. Mỗi bài có `moRong` riêng, mở bài này không ảnh hưởng bài khác. Vì chỉ thẻ đó cần, nên để trong `PostCard`, không cần đưa lên `App`.
- [PostCard.jsx:54-59](src/components/PostCard.jsx#L54-L59): dữ liệu dẫn xuất.
  - `laBaiDai = post.content.length > 120`.
  - `hienDayDu = moRong || !laBaiDai || dangTimKiem`: hiện đủ khi đã bấm Xem thêm, **hoặc** bài ngắn, **hoặc** đang tìm kiếm.
  - `noiDungHienThi = hienDayDu ? post.content : post.content.slice(0, 120) + "..."` (`? :`).
- [PostCard.jsx:183-187](src/components/PostCard.jsx#L183-L187): truyền `noiDungHienThi` (thay cho `post.content`) xuống `NoiDungBaiViet`, nên hashtag vẫn bấm được.
- [PostCard.jsx:189-193](src/components/PostCard.jsx#L189-L193): `{laBaiDai && !dangTimKiem && <button>...}`: chỉ bài dài mới có nút (`&&`); chữ trên nút `{moRong ? "Thu gọn" : "Xem thêm"}` (`? :`).
- **Khác bài của thầy ở chỗ `dangTimKiem`:** đang tìm kiếm thì luôn hiện đủ. Nếu không, tìm `#lettersocial` (hashtag nằm cuối bài dài) sẽ ra 1 bài nhưng chữ khớp lại bị `...` che mất.
- **Bài mẫu dài:** bài số 5 ([posts.js:118-119](src/data/posts.js#L118-L119)) có hơn 120 ký tự để thử.

### 7.5. Bài 4: Lọc theo chủ đề

1. **Dữ liệu:** mỗi bài có thêm `chuDe`, ví dụ [posts.js:21](src/data/posts.js#L21) `chuDe: "Học tập"`. Danh sách chủ đề ở [xuLyBaiViet.js:57-58](src/tienIch/xuLyBaiViet.js#L57-L58).
2. **Hàm lọc:** [xuLyBaiViet.js:61-65](src/tienIch/xuLyBaiViet.js#L61-L65) `locTheoChuDe`, giống y code của thầy: `chuDeDangChon === "Tất cả" || baiViet.chuDe === chuDeDangChon`.
3. **State ở App:** [App.jsx:38](src/App.jsx#L38) `chuDeDangChon`. Đặt ở `App` vì `App` là nơi tính danh sách bài để hiển thị.
4. **Dữ liệu dẫn xuất:** [App.jsx:58](src/App.jsx#L58) `baiVietSauChuDe = locTheoChuDe(baiVietSauTimKiem, chuDeDangChon)`. Thứ tự lọc: tìm kiếm → chủ đề → nút lọc → sắp xếp ([App.jsx:57-60](src/App.jsx#L57-L60)). Thầy dặn *"không dán trùng hai khai báo filteredPosts"*: mỗi bước lọc mình đặt **một tên khác nhau**.
5. **Ô chọn (controlled input):** [NewsFeed.jsx:69-79](src/components/NewsFeed.jsx#L69-L79). `value={chuDeDangChon}` lấy từ props, `onChange` gọi `khiDoiChuDe(...)` báo lên `App`. `App` truyền xuống ở [App.jsx:413-414](src/App.jsx#L413-L414): `khiDoiChuDe={setChuDeDangChon}` (truyền thẳng hàm `set` làm callback).
6. **Bài mới có chủ đề:** chọn ở [KhungDangBai.jsx:141-150](src/components/KhungDangBai.jsx#L141-L150), gửi lên App qua `khiDangBai(noiDungGon, chuDe, anh)` ([KhungDangBai.jsx:42](src/components/KhungDangBai.jsx#L42)), App lưu vào bài ở [App.jsx:179](src/App.jsx#L179).
7. **Hiện nhãn chủ đề trên bài:** [PostCard.jsx:142-147](src/components/PostCard.jsx#L142-L147) `{post.chuDe && (...)}`. Bài cũ trong localStorage chưa có `chuDe` thì không hiện, nên không bị lỗi `undefined`.
8. Chọn chủ đề không có bài nào thì thấy thông báo rỗng của Bài 1, đúng như thầy yêu cầu.

### 7.6. Bài 5: Thích bật/tắt và lọc bài đã thích (đã có từ trước)

- **5A:** [App.jsx:98-109](src/App.jsx#L98-L109) `handleLike` đã là bật/tắt: `daThich: !post.daThich`, và `likes` cộng hoặc trừ 1 tùy `post.daThich` ([dòng 104](src/App.jsx#L104)). Giống code của thầy, chỉ khác tên `liked` → `daThich`.
- **5B:** nút Thích nay nằm trong component `NutCamXuc`: [NutCamXuc.jsx:91](src/components/NutCamXuc.jsx#L91) `{daThich ? "😆 Haha" (cảm xúc đã chọn) : "👍 Thích"}`, và đổi màu bằng `className` ở [NutCamXuc.jsx:75](src/components/NutCamXuc.jsx#L75). Số lượt thích hiện riêng ở [PostCard.jsx:207](src/components/PostCard.jsx#L207).
- **5C:** nút "❤️ Đã thích" ([xuLyBaiViet.js:16](src/tienIch/xuLyBaiViet.js#L16)) → `locTheoBoLoc` giữ bài `daThich` ([xuLyBaiViet.js:40-41](src/tienIch/xuLyBaiViet.js#L40-L41)). Kết hợp với chủ đề: chọn "Công nghệ" + "Đã thích" thì chỉ còn bài **vừa** Công nghệ **vừa** đã thích.

### 7.7. Bài tập nâng cao

- **Nút Xóa bộ lọc:** hàm [App.jsx:307-310](src/App.jsx#L307-L310) `xoaBoLoc` đưa `chuDeDangChon` về "Tất cả" và `boLoc` về "tatCa" (tương ứng `likedOnly = false` của thầy).
- **Chỉ hiện khi có bộ lọc đang bật:** [NewsFeed.jsx:32](src/components/NewsFeed.jsx#L32) `dangBatBoLoc = chuDeDangChon !== "Tất cả" || boLoc !== "tatCa"` (dữ liệu dẫn xuất), rồi [NewsFeed.jsx:82-86](src/components/NewsFeed.jsx#L82-L86) `{dangBatBoLoc && <button>✕ Xóa bộ lọc</button>}`.
- **Bộ đếm:** [NewsFeed.jsx:90-94](src/components/NewsFeed.jsx#L90-L94). Đang tìm kiếm thì "🔍 Tìm thấy X / Y", không thì "Đang hiển thị X / Y bài viết" (`? :`). X là `posts.length` (đã lọc), Y là `tongSoBaiViet` (tất cả).

### 7.8. Góp ý ở Footer (Buổi 6)

Dự án chưa có phần này nên mình bổ sung ở [Footer.jsx](src/components/Footer.jsx#L9). *(Nếu bài Buổi 6 của thầy có yêu cầu khác thì bạn đối chiếu lại nhé.)*
- 3 state cục bộ: [Footer.jsx:10-12](src/components/Footer.jsx#L10-L12) `gopY` (chữ đang gõ), `loi` (câu báo lỗi), `soLanGop` (đã gửi mấy lần).
- Validation từng trường hợp: [Footer.jsx:19-26](src/components/Footer.jsx#L19-L26). Rỗng → "Vui lòng nhập góp ý"; ít hơn 10 ký tự → "cần ít nhất 10 ký tự". Mỗi trường hợp sai đều `return` để dừng.
- Hiển thị: [Footer.jsx:55-58](src/components/Footer.jsx#L55-L58). Có lỗi thì hiện lỗi (`&&`); đã gửi và không lỗi thì hiện lời cảm ơn (`&&` với 2 điều kiện).

### 7.9. Trả lời câu hỏi củng cố của thầy

**❓ Khi nào nên dùng `if` trước `return` thay vì toán tử ba ngôi?**
Khi trường hợp đặc biệt làm **cả giao diện khác hẳn**, không cần vẽ phần còn lại. Ví dụ bảng tin trống thì chỉ cần một câu thông báo, không cần `map` ([DanhSachBaiViet.jsx:11-13](src/components/DanhSachBaiViet.jsx#L11-L13)). Viết `if` cho từng trường hợp thì dễ đọc hơn so với lồng nhiều `? :` vào nhau. Còn `? :` hợp với chỗ **nhỏ bên trong JSX** cần chọn một trong hai, ví dụ chữ trên nút ([App.jsx:369](src/App.jsx#L369)). Lưu ý: bên trong `{ }` của JSX **không viết `if` được**, vì `if` là câu lệnh, không phải biểu thức; `? :` và `&&` là biểu thức nên viết được.

**❓ Tại sao `showForm && <CreatePostForm />` lại ẩn được Form?**
Toán tử `&&` trong JavaScript: vế trái **sai** thì trả về luôn vế trái (`false`) và không xét vế phải; vế trái **đúng** thì trả về vế phải. Vậy `hienKhungDangBai` là `false` thì biểu thức ra `false`, mà React **không vẽ gì** với `false`, `null`, `undefined`. `true` thì ra `<KhungDangBai />` và React vẽ nó ([App.jsx:371-378](src/App.jsx#L371-L378)). Form không phải bị "ẩn bằng CSS" mà **bị gỡ khỏi trang** (unmount), nên state bên trong nó (chữ đang gõ) cũng mất. Cẩn thận: nếu vế trái là số `0` thì React vẽ ra số 0, nên viết `posts.length > 0 && ...` chứ không viết `posts.length && ...`.

**❓ Tại sao lọc bài đã thích cần trạng thái `liked` ở App?**
Vì việc lọc diễn ra ở `App` ([App.jsx:59](src/App.jsx#L59)) trên **toàn bộ danh sách** `posts`. Nếu `daThich` là state riêng trong từng `PostCard` thì `App` không biết bài nào đã thích, nên không lọc được. Hơn nữa, `PostCard` bị lọc mất thì bị unmount, và state bên trong nó cũng mất theo. Vì vậy `daThich` phải là một thuộc tính của từng bài trong state `posts` ở `App`, và được đổi bằng `handleLike` ([App.jsx:98-109](src/App.jsx#L98-L109)). Đây là **Lifting State Up**.

**❓ Khi reload trình duyệt, dữ liệu mới đăng còn không? Vì sao?**
**Trong dự án này: còn.** Bình thường state chỉ nằm trong bộ nhớ của trang, F5 là chạy lại từ đầu với `useState(initialPosts)` nên mất hết. Nhưng dự án dùng custom hook `useLuuTru` ([App.jsx:25](src/App.jsx#L25)): mỗi lần `posts` đổi thì ghi vào localStorage ([useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30)), và lần tải trang sau thì đọc lại làm giá trị ban đầu ([useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20)). Ngược lại, các state không lưu như `hienKhungDangBai`, `chuDeDangChon`, `moRong` sẽ **về mặc định** sau F5. Góp ý ở Footer cũng không lưu.

### 7.10. Thầy bảo sửa: bài tập Buổi 7

| Thầy yêu cầu | Sửa dòng nào | Code mới |
|---|---|---|
| Mở trang là thấy form luôn | [App.jsx:37](src/App.jsx#L37) | `useState(true)` |
| Đăng xong tự đóng form | trong `xuLyDangBai`, sau [App.jsx:185](src/App.jsx#L185) | thêm `setHienKhungDangBai(false);` |
| Rút gọn ở 50 ký tự | [PostCard.jsx:15](src/components/PostCard.jsx#L15) | `const SO_KY_TU_RUT_GON = 50;` |
| Bỏ ngoại lệ "đang tìm kiếm" (đúng như bài thầy) | [PostCard.jsx:56](src/components/PostCard.jsx#L56), [PostCard.jsx:189](src/components/PostCard.jsx#L189) | `hienDayDu = moRong \|\| !laBaiDai`; `{laBaiDai && (` |
| Thêm chủ đề "Giải trí" | [xuLyBaiViet.js:58](src/tienIch/xuLyBaiViet.js#L58) | thêm `"Giải trí"` vào mảng: cả ô lọc lẫn ô đăng bài tự có (vì đều `map` từ mảng này) |
| Dùng checkbox "Chỉ xem bài đã thích" như bài thầy | thêm state ở [App.jsx:38](src/App.jsx#L38), lọc ở [App.jsx:59](src/App.jsx#L59) | `const [chiXemDaThich, setChiXemDaThich] = useState(false);` rồi `.filter(bv => !chiXemDaThich \|\| bv.daThich)`; truyền `checked` + `onChange={e => setChiXemDaThich(e.target.checked)}` xuống NewsFeed |
| Thông báo bảng tin trống viết bằng `? :` thay vì `if` | [NewsFeed.jsx:97-103](src/components/NewsFeed.jsx#L97-L103) | `{posts.length === 0 ? <p className="empty-feed">...</p> : posts.map(...)}` |
| Validation: bài phải có ít nhất 10 ký tự | sau [KhungDangBai.jsx:40](src/components/KhungDangBai.jsx#L40) | `if (noiDungGon.length < 10) { setLoi("⚠️ Bài viết cần ít nhất 10 ký tự."); return; }` |

---

## Phần 8. Chức năng mạng xã hội: cảm xúc, ảnh, lưu bài, theo dõi, trả lời bình luận

### 8.0. Bản đồ: dữ liệu nằm ở đâu, file nào làm gì

| Chức năng | Dữ liệu lưu ở đâu | Hàm đổi dữ liệu (App) | Component hiển thị / bấm | Hàm tiện ích |
|---|---|---|---|---|
| 😆 Cảm xúc | Trong mỗi bài: `likes`, `daThich`, `camXuc` | `handleLike` [App.jsx:98](src/App.jsx#L98), `xuLyCamXuc` [App.jsx:112](src/App.jsx#L112) | `NutCamXuc` [NutCamXuc.jsx:11](src/components/NutCamXuc.jsx#L11) | [camXuc.js](src/tienIch/camXuc.js#L8) |
| 🖼️ Ảnh | Trong mỗi bài: `anh` (tên tệp hoặc chuỗi data URL) | `xuLyDangBai` [App.jsx:160](src/App.jsx#L160) | `KhungDangBai` (chọn), `PostCard` (hiện), `XemAnhLon` (phóng to) | [anh.js](src/tienIch/anh.js#L7) |
| 🔖 Lưu bài | Trong mỗi bài: `daLuu` | `xuLyLuuBai` [App.jsx:129](src/App.jsx#L129) | Nút trong `PostCard` [PostCard.jsx:222-230](src/components/PostCard.jsx#L222-L230), menu `LeftSidebar` | `locTheoBoLoc` [xuLyBaiViet.js:46-48](src/tienIch/xuLyBaiViet.js#L46-L48) |
| 👥 Theo dõi | **State riêng** ở App: mảng `dangTheoDoi` [App.jsx:28](src/App.jsx#L28) | `xuLyTheoDoi` [App.jsx:136](src/App.jsx#L136) | `NutTheoDoi` trong `TrangThanhVien`, `TrangCaNhan` | `locTheoBoLoc` [xuLyBaiViet.js:49-52](src/tienIch/xuLyBaiViet.js#L49-L52) |
| 💬 Trả lời, thích bình luận | Trong mỗi bình luận: `luotThich`, `daThich`, `traLoi` (mảng) | `xuLyBinhLuan` [App.jsx:209](src/App.jsx#L209), `xuLyThichBinhLuan` [App.jsx:238](src/App.jsx#L238) | `KhungBinhLuan` → `BinhLuan` → `ONhapBinhLuan` | [binhLuan.js](src/tienIch/binhLuan.js#L11) |

**Vì sao "đã lưu" nằm trong bài, còn "đang theo dõi" là state riêng?** "Đã lưu" là thông tin **của một bài**, nên gắn vào bài (giống `daThich`). "Đang theo dõi" là thông tin **về người**, không thuộc bài nào; một người có thể chưa có bài viết nào. Vì vậy nó là một mảng tên đăng nhập riêng, ví dụ `["minhanh", "quocbao"]`, và cũng được lưu localStorage bằng `useLuuTru` ([App.jsx:28](src/App.jsx#L28)).

Mẫu dữ liệu mới trong [posts.js](src/data/posts.js#L8):
```js
{
  id: 1, content: "...", likes: 4,
  daThich: true, camXuc: "haha",          // mình đã bày tỏ 😆
  daLuu: true,                            // mình đã lưu bài này
  anh: "christmas-header.jpg",            // hoặc "data:image/jpeg;base64,..."
  binhLuan: [
    { id: 101, noiDung: "Cố lên nha!", luotThich: 2, daThich: false,
      traLoi: [ { id: 102, noiDung: "@quocbao Cảm ơn Bảo nha!", luotThich: 1, traLoi: [] } ] }
  ]
}
```
Các trường mới đều **không bắt buộc**: bài cũ trong localStorage không có thì code tự coi như `false` / `0` / `[]` (dùng `??`, `?.`), nên không bị lỗi.

### 8.1. 😆 Bày tỏ cảm xúc

**Danh sách cảm xúc** là một mảng hằng số ([camXuc.js:8-15](src/tienIch/camXuc.js#L8-L15)): mỗi cảm xúc có `loai`, `bieuTuong`, `nhan`. Thêm cảm xúc mới chỉ cần thêm 1 dòng vào mảng, vì thanh cảm xúc được tạo bằng `map`.

**Luồng đi khi chọn 😆:**
1. Rê chuột vào nút Thích: `onMouseEnter` ([NutCamXuc.jsx:52](src/components/NutCamXuc.jsx#L52)) hẹn giờ 0,4 giây rồi `setMoThanh(true)` (hàm `henDoi`, [NutCamXuc.jsx:26-29](src/components/NutCamXuc.jsx#L26-L29)). Rời chuột thì hẹn 0,3 giây rồi đóng ([dòng 53](src/components/NutCamXuc.jsx#L53)). Có hẹn giờ để rê chuột từ nút lên thanh không bị tắt giữa chừng.
2. Điện thoại không có "rê chuột": `onTouchStart` ([NutCamXuc.jsx:79-88](src/components/NutCamXuc.jsx#L79-L88)) **nhấn giữ** 0,45 giây thì mở thanh. Ref `vuaNhanGiu` để bỏ qua cú click khi nhả tay ([dòng 37-43](src/components/NutCamXuc.jsx#L37-L43)).
3. Thanh chỉ hiện khi `moThanh` đúng: `{moThanh && ...}` ([NutCamXuc.jsx:55](src/components/NutCamXuc.jsx#L55)), các nút tạo bằng `CAC_CAM_XUC.map` ([dòng 57](src/components/NutCamXuc.jsx#L57)).
4. Bấm 😆 → `chonCamXuc("haha")` → `khiChonCamXuc("haha")` ([NutCamXuc.jsx:32](src/components/NutCamXuc.jsx#L32)) **báo lên cha**.
5. `PostCard` đã truyền `khiChonCamXuc={(loai) => onCamXuc(post.id, loai)}` ([PostCard.jsx:233-238](src/components/PostCard.jsx#L233-L238)): gắn thêm `post.id` rồi báo tiếp lên `App`.
6. `App.xuLyCamXuc` ([App.jsx:112-126](src/App.jsx#L112-L126)) có **3 trường hợp**:
   - Chọn lại đúng cảm xúc đang có → bỏ cảm xúc, `likes - 1` ([dòng 116-118](src/App.jsx#L116-L118)).
   - Đang có cảm xúc khác → chỉ đổi `camXuc`, tổng số giữ nguyên ([dòng 120-122](src/App.jsx#L120-L122)).
   - Chưa có → `daThich: true`, `likes + 1` ([dòng 124](src/App.jsx#L124)).
7. `posts` đổi → React vẽ lại → nút hiện "😆 Haha" ([NutCamXuc.jsx:91](src/components/NutCamXuc.jsx#L91)), dòng tóm tắt hiện "😆 Bạn và 3 người khác" ([PostCard.jsx:208](src/components/PostCard.jsx#L208), câu chữ do `moTaCamXuc` ở [camXuc.js:23-29](src/tienIch/camXuc.js#L23-L29) tạo ra).

**Bấm thẳng nút Thích** (không chọn cảm xúc) vẫn chạy `handleLike` cũ ([App.jsx:98-109](src/App.jsx#L98-L109)), chỉ thêm `camXuc: post.daThich ? null : "thich"` ([dòng 105](src/App.jsx#L105)). Vì vậy câu hỏi buổi 5 và bài 5 buổi 7 vẫn đúng.

**Kỹ thuật dùng:**
| Kỹ thuật | Ở đâu |
|---|---|
| `useState` cục bộ (thanh mở hay đóng: chỉ nút này cần biết) | [NutCamXuc.jsx:12](src/components/NutCamXuc.jsx#L12) |
| `useRef` giữ mã hẹn giờ (đổi không cần vẽ lại) | [NutCamXuc.jsx:15-18](src/components/NutCamXuc.jsx#L15-L18) |
| Tái sử dụng custom hook `useBamRaNgoai`: bấm ra ngoài thì đóng thanh | [NutCamXuc.jsx:21](src/components/NutCamXuc.jsx#L21) |
| `useEffect` cleanup: gỡ component thì hủy hẹn giờ | [NutCamXuc.jsx:24](src/components/NutCamXuc.jsx#L24) |
| Callback báo lên cha: `khiBamThich`, `khiChonCamXuc` | [NutCamXuc.jsx:32](src/components/NutCamXuc.jsx#L32), [dòng 42](src/components/NutCamXuc.jsx#L42) |
| Cập nhật bất biến có điều kiện (3 nhánh `if`) | [App.jsx:112-126](src/App.jsx#L112-L126) |
| Thuộc tính `data-cam-xuc` để CSS tô màu theo cảm xúc | [NutCamXuc.jsx:76](src/components/NutCamXuc.jsx#L76) |

### 8.2. 🖼️ Đăng ảnh kèm bài viết

**Luồng đi:**
1. Thẻ `<input type="file" accept="image/*">` thật bị ẩn ([KhungDangBai.jsx:125-131](src/components/KhungDangBai.jsx#L125-L131)). Nút "🖼️ Ảnh" đẹp hơn bấm hộ nó qua **ref**: `oChonTep.current.click()` ([KhungDangBai.jsx:135](src/components/KhungDangBai.jsx#L135)). Ref khai báo ở [dòng 25](src/components/KhungDangBai.jsx#L25).
2. Chọn tệp xong → `xuLyChonAnh` ([KhungDangBai.jsx:52-72](src/components/KhungDangBai.jsx#L52-L72)):
   - Không phải ảnh thì báo lỗi rồi `return`.
   - `await thuNhoAnh(tepAnh)` ([dòng 64](src/components/KhungDangBai.jsx#L64)): **chờ** thu nhỏ xong rồi `setAnh(chuoiAnh)`. Trong lúc chờ, `dangXuLyAnh = true` làm nút hiện "⏳ Đang xử lý...".
3. `thuNhoAnh` ([anh.js:16-45](src/tienIch/anh.js#L16-L45)) làm 3 bước: `FileReader` đọc tệp → `Image` tải ảnh → vẽ lại lên `canvas` với cạnh dài nhất 900px → xuất JPEG. Ảnh 2400×1600 nặng vài MB còn khoảng 10–100 KB. **Lý do:** localStorage chỉ chứa được khoảng 5 MB cho cả trang.
4. Có ảnh thì hiện xem trước + nút ✕ bỏ ảnh: `{anh && ...}` ([KhungDangBai.jsx:108-115](src/components/KhungDangBai.jsx#L108-L115)).
5. Validation mới: **có chữ HOẶC có ảnh** là đăng được ([KhungDangBai.jsx:29](src/components/KhungDangBai.jsx#L29)).
6. Đăng → `khiDangBai(noiDungGon, chuDe, anh)` ([dòng 42](src/components/KhungDangBai.jsx#L42)) → `App.xuLyDangBai` lưu vào bài: `anh,` ([App.jsx:180](src/App.jsx#L180)).
7. `PostCard` hiện ảnh nếu có: `{post.anh && ...}` ([PostCard.jsx:198-202](src/components/PostCard.jsx#L198-L202)). `layDuongDanAnh` ([anh.js:7-9](src/tienIch/anh.js#L7-L9)) phân biệt ảnh mẫu (tên tệp) và ảnh tải lên (chuỗi `data:`).
8. Bấm ảnh → `setXemAnhLon(true)` → `{xemAnhLon && <XemAnhLon />}` ([PostCard.jsx:203](src/components/PostCard.jsx#L203)). `XemAnhLon` ([XemAnhLon.jsx:7-27](src/components/XemAnhLon.jsx#L7-L27)) phủ tối màn hình:
   - `useEffect` lắng nghe phím **Esc** trên cả trang, có cleanup ([dòng 9-15](src/components/XemAnhLon.jsx#L9-L15)).
   - Bấm vùng tối thì đóng; bấm vào ảnh thì **không** đóng nhờ `stopPropagation()` ([dòng 23](src/components/XemAnhLon.jsx#L23)): chặn sự kiện click lan ra thẻ cha.

### 8.3. 🔖 Lưu bài viết

1. Nút ở [PostCard.jsx:222-230](src/components/PostCard.jsx#L222-L230): chữ đổi theo `post.daLuu` (`? :`), bấm thì `onLuuBai(post.id)`.
2. `App.xuLyLuuBai` ([App.jsx:129-133](src/App.jsx#L129-L133)): `{ ...post, daLuu: !post.daLuu }`, cùng kiểu bật/tắt như `handleLike`.
3. Xem bài đã lưu, 2 cách:
   - Nút lọc "🔖 Đã lưu" (thêm 1 dòng vào mảng [xuLyBaiViet.js:18](src/tienIch/xuLyBaiViet.js#L18), lọc ở [xuLyBaiViet.js:46-48](src/tienIch/xuLyBaiViet.js#L46-L48)).
   - Menu trái "🔖 Đã lưu" ([LeftSidebar.jsx:56-61](src/components/LeftSidebar.jsx#L56-L61)) gọi `moBaiDaLuu` ([App.jsx:297-304](src/App.jsx#L297-L304)): về bảng tin, bỏ tìm kiếm và chủ đề, rồi `setBoLoc("daLuu")`.
4. Menu trái biết đang ở mục "Đã lưu" nhờ `boLoc` App truyền xuống ([App.jsx:347](src/App.jsx#L347)): `dangXemBaiDaLuu` là dữ liệu dẫn xuất ([LeftSidebar.jsx:5](src/components/LeftSidebar.jsx#L5)).

### 8.4. 👥 Theo dõi thành viên

1. **State:** `dangTheoDoi` ở App, lưu localStorage ([App.jsx:28](src/App.jsx#L28)).
2. **Đổi state:** `xuLyTheoDoi` ([App.jsx:136-142](src/App.jsx#L136-L142)). Đang có trong mảng thì `filter` bỏ ra; chưa có thì `[...prev, tenDangNhap]` thêm vào **mảng mới**.
3. **Nút dùng lại ở 2 nơi:** `NutTheoDoi` ([NutTheoDoi.jsx:6-18](src/components/NutTheoDoi.jsx#L6-L18)) **không có state**, chỉ nhận `dangTheoDoi` (true/false) và `khiBam` qua props.
   - Trang Thành viên: [TrangThanhVien.jsx:47-52](src/components/TrangThanhVien.jsx#L47-L52). `dangTheoDoi.includes(...)` trả về true/false. Không hiện nút ở thẻ của chính mình.
   - Trang cá nhân: [TrangCaNhan.jsx:67-69](src/components/TrangCaNhan.jsx#L67-L69). Trang của mình thì thay bằng ô thống kê "Đang theo dõi" ([dòng 84-89](src/components/TrangCaNhan.jsx#L84-L89)).
4. **Truyền xuống:** [App.jsx:426-427](src/App.jsx#L426-L427) (Thành viên), [App.jsx:437-438](src/App.jsx#L437-L438) (Trang cá nhân).
5. **Lọc bảng tin "👥 Đang theo dõi":** `locTheoBoLoc` nhận thêm tham số `dangTheoDoi` ([xuLyBaiViet.js:39](src/tienIch/xuLyBaiViet.js#L39)), giữ bài có `username` nằm trong mảng ([dòng 49-52](src/tienIch/xuLyBaiViet.js#L49-L52)). App truyền vào ở [App.jsx:59](src/App.jsx#L59).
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
4. Gửi → `guiTraLoi` → `khiGuiBinhLuan(noiDung, idCha)` ([KhungBinhLuan.jsx:22-25](src/components/KhungBinhLuan.jsx#L22-L25)) → `PostCard` gắn `post.id` ([PostCard.jsx:246](src/components/PostCard.jsx#L246)) → `App.xuLyBinhLuan(idBaiViet, noiDung, idBinhLuanCha)` ([App.jsx:209-235](src/App.jsx#L209-L235)):
   - `idBinhLuanCha === null` → bình luận mới, thêm vào cuối mảng ([dòng 223-225](src/App.jsx#L223-L225)).
   - Có id cha → dùng `doiBinhLuan` tìm bình luận cha, tạo **mảng `traLoi` mới** có thêm câu trả lời ([dòng 227-233](src/App.jsx#L227-L233)).

**Thích bình luận:** nút "Thích" ([BinhLuan.jsx:32-38](src/components/BinhLuan.jsx#L32-L38)) → `khiThich(binhLuan.id)` → [PostCard.jsx:247](src/components/PostCard.jsx#L247) → `App.xuLyThichBinhLuan` ([App.jsx:238-251](src/App.jsx#L238-L251)) đảo `daThich`, cộng/trừ `luotThich`. Có lượt thích thì hiện huy hiệu "❤️ 2" ([BinhLuan.jsx:26](src/components/BinhLuan.jsx#L26)).

**Hàm đệ quy `doiBinhLuan`** ([binhLuan.js:11-21](src/tienIch/binhLuan.js#L11-L21)): bình luận cần sửa có thể nằm ở ngoài cùng **hoặc** trong `traLoi` của bình luận khác. Hàm `map` qua từng bình luận: đúng id thì thay bằng `hamDoi(cu)`; có `traLoi` thì **tự gọi lại chính nó** cho mảng `traLoi`; còn lại giữ nguyên. Kết quả luôn là **mảng mới** (bất biến). Nhờ vậy cả thích bình luận gốc lẫn thích câu trả lời đều dùng chung một hàm.

**Đếm bình luận** tính cả câu trả lời: `demBinhLuan` dùng `reduce` ([binhLuan.js:23-28](src/tienIch/binhLuan.js#L23-L28)), được dùng ở [PostCard.jsx:46](src/components/PostCard.jsx#L46), sắp xếp [xuLyBaiViet.js:32](src/tienIch/xuLyBaiViet.js#L32), trang cá nhân [TrangCaNhan.jsx:43](src/components/TrangCaNhan.jsx#L43).

**Component tự gọi lại chính nó:** `BinhLuan` vẽ các câu trả lời bằng chính `<BinhLuan laTraLoi />` ([BinhLuan.jsx:46-60](src/components/BinhLuan.jsx#L46-L60)). Có điều kiện `!laTraLoi` để câu trả lời không vẽ tiếp tầng nữa. `children` ([dòng 62](src/components/BinhLuan.jsx#L62)) là chỗ `KhungBinhLuan` nhét ô trả lời vào.

### 8.6. Câu hỏi vấn đáp về các chức năng mới

**❓ Cảm xúc của mình lưu ở đâu? Sao không làm state trong NutCamXuc?**
Lưu trong bài viết (`camXuc`, `daThich`, `likes`) thuộc state `posts` ở `App`. Nếu để trong `NutCamXuc` thì F5 mất, lọc "Đã thích" ở `App` không biết, và sắp xếp "nhiều lượt thích" cũng sai. `NutCamXuc` chỉ giữ thứ riêng của nó: thanh đang mở hay đóng ([NutCamXuc.jsx:12](src/components/NutCamXuc.jsx#L12)).

**❓ `useRef` trong NutCamXuc để làm gì, sao không dùng `useState`?**
Để nhớ mã hẹn giờ của `setTimeout` ([NutCamXuc.jsx:15](src/components/NutCamXuc.jsx#L15)), vì hủy hẹn giờ thì cần mã này. Đổi giá trị này **không cần vẽ lại giao diện**, nên dùng ref. Dùng state thì mỗi lần hẹn giờ lại vẽ lại vô ích.

**❓ Vì sao phải thu nhỏ ảnh trước khi lưu?**
Vì ảnh được lưu thành chuỗi trong localStorage, mà localStorage chỉ khoảng 5 MB. Một ảnh điện thoại vài MB thì lưu 1–2 tấm là đầy, và `useLuuTru` sẽ không lưu được nữa. Thu nhỏ còn khoảng 100 KB thì lưu được vài chục tấm.

**❓ `async` / `await` ở `xuLyChonAnh` là gì?**
Đọc tệp và vẽ ảnh tốn thời gian, trình duyệt làm việc này **bất đồng bộ** (không chờ). `thuNhoAnh` trả về một **Promise** (lời hứa sẽ có kết quả). `await` nghĩa là "chờ lời hứa xong rồi mới chạy dòng tiếp" ([KhungDangBai.jsx:64](src/components/KhungDangBai.jsx#L64)). Hàm có `await` phải khai báo `async`. `try / catch` bắt lỗi khi ảnh hỏng.

**❓ `stopPropagation()` làm gì?**
Sự kiện click "nổi bọt" từ thẻ con lên thẻ cha. Bấm vào ảnh thì lớp phủ (thẻ cha) cũng nhận click và đóng lại. `stopPropagation()` chặn sự kiện lan lên, nên bấm ảnh không đóng ([XemAnhLon.jsx:23](src/components/XemAnhLon.jsx#L23)).

**❓ Hàm đệ quy là gì? Cho ví dụ trong dự án.**
Là hàm tự gọi lại chính nó. `doiBinhLuan` ([binhLuan.js:16](src/tienIch/binhLuan.js#L16)) gọi lại chính nó để tìm trong mảng `traLoi`. Component `BinhLuan` cũng vẽ lại chính nó cho các câu trả lời ([BinhLuan.jsx:49](src/components/BinhLuan.jsx#L49)). Luôn cần **điều kiện dừng**: hết `traLoi` thì không gọi nữa.

**❓ Theo dõi: sao lại là mảng tên đăng nhập mà không phải true/false trong mỗi thành viên?**
Danh sách thành viên ở `thanhVien.js` là dữ liệu cố định, không phải state. Lưu riêng mảng `dangTheoDoi` thì gọn, dễ lưu localStorage, và kiểm tra bằng `includes`. Nó là state ở `App` vì 3 nơi cùng cần (Lifting State Up).

### 8.7. Thầy bảo sửa: bài tập các chức năng mới

| Thầy yêu cầu | Sửa dòng nào | Code mới |
|---|---|---|
| Thêm cảm xúc 🥰 "Thương thương" | sau [camXuc.js:14](src/tienIch/camXuc.js#L14) | thêm `{ loai: "thuongThuong", bieuTuong: "🥰", nhan: "Thương thương" },`: thanh cảm xúc tự có thêm nút (vì `map`) |
| Thanh cảm xúc mở nhanh hơn | [NutCamXuc.jsx:52](src/components/NutCamXuc.jsx#L52) | `henDoi(true, 400)` → `henDoi(true, 150)` |
| Đổi cảm xúc thì **không** cho, phải bỏ rồi chọn lại | xóa [App.jsx:120-122](src/App.jsx#L120-L122) | (khi đó đang có cảm xúc mà chọn cái khác sẽ rơi xuống nhánh 3, làm `likes + 1` sai) → phải thêm `if (post.daThich) return post;` |
| Ảnh nhỏ hơn nữa (cạnh dài 600px) | [KhungDangBai.jsx:64](src/components/KhungDangBai.jsx#L64) | `await thuNhoAnh(tepAnh, 600)` |
| Bắt buộc có chữ, ảnh chỉ là thêm | [KhungDangBai.jsx:29](src/components/KhungDangBai.jsx#L29) | `const coTheDang = noiDungGon !== "";` |
| Bấm ảnh **không** phóng to | xóa [PostCard.jsx:203](src/components/PostCard.jsx#L203) và `onClick` ở [PostCard.jsx:199](src/components/PostCard.jsx#L199) | |
| Lưu bài xong tự chuyển sang mục Đã lưu | trong `xuLyLuuBai` [App.jsx:129-133](src/App.jsx#L129-L133) | thêm `setBoLoc("daLuu");` |
| Theo dõi tối đa 3 người | đầu hàm `xuLyTheoDoi`, trước [App.jsx:137](src/App.jsx#L137) | `if (!dangTheoDoi.includes(tenDangNhap) && dangTheoDoi.length >= 3) { alert("Chỉ theo dõi tối đa 3 người"); return; }` |
| Cho trả lời lồng nhiều tầng | [BinhLuan.jsx:46](src/components/BinhLuan.jsx#L46) và [KhungBinhLuan.jsx:40](src/components/KhungBinhLuan.jsx#L40) | bỏ `!laTraLoi &&`; trả lời gắn vào chính bình luận được bấm: `batDauTraLoi(blDuocBam, blDuocBam.id)` (phải đưa ô trả lời vào trong `BinhLuan`) |
| Bình luận chỉ đếm bình luận gốc | [binhLuan.js:25](src/tienIch/binhLuan.js#L25) | `(tong, binhLuan) => tong + 1` (hoặc `return baiViet.binhLuan.length`) |

---

## Phần 9. Buổi 8: React kết nối REST API (Chương 6, mục 2.1)

### 9.1. Đối chiếu bài của thầy với dự án

Bài của thầy đưa một `App.jsx` mẫu để **tham chiếu**, và ghi: *"Nếu tên component/hàm của lớp khác, đối chiếu và giữ logic tương ứng"*. Dự án mình đã có nhiều chức năng hơn bản mẫu (cảm xúc, bình luận, hashtag, lưu bài...). Nếu chép đè cả file thì sẽ **mất hết** những chức năng đó. Vì vậy mình **ghép đúng logic của thầy** vào `App.jsx` đang có.

| Tên trong bài của thầy | Tên trong dự án | Ở đâu |
|---|---|---|
| `src/services/postService.js`, `getPosts`, `sendPost` | **giữ nguyên tên** | [postService.js:56](src/services/postService.js#L56), [postService.js:65](src/services/postService.js#L65) |
| `loading`, `error` | `dangTaiApi`, `loiTaiApi` | [App.jsx:40-41](src/App.jsx#L40-L41) |
| `sending`, `sendError` | `dangGuiBai`, `loiGuiBai` | [App.jsx:43-44](src/App.jsx#L43-L44) |
| `controller` (AbortController) | `boHuy` | [App.jsx:73](src/App.jsx#L73) |
| `loadPosts` | `taiBaiViet` | [App.jsx:74](src/App.jsx#L74) |
| `handleAddPost`, `onAddPost`, `CreatePostForm` | `xuLyDangBai`, `khiDangBai`, `KhungDangBai` | [App.jsx:160](src/App.jsx#L160), [KhungDangBai.jsx:17](src/components/KhungDangBai.jsx#L17) |
| `topic`, `liked`, `comments` | `chuDe`, `daThich`, `binhLuan` | [postService.js:36-39](src/services/postService.js#L36-L39) |
| `setPosts(current => [...current, ...apiPosts])` | `setPosts(cu => ghepBaiApi(cu, baiApi))` (nối vào sau **và** bỏ bài trùng id) | [App.jsx:80](src/App.jsx#L80), [postService.js:82-86](src/services/postService.js#L82-L86) |

| Yêu cầu | Đã làm |
|---|---|
| Bài 1: lớp dịch vụ API | File mới [postService.js](src/services/postService.js#L1): `getPosts` (GET), `sendPost` (POST JSON), hàm ánh xạ |
| Bài 2: GET khi mở app, Loading / Error | `useEffect` ở [App.jsx:72-89](src/App.jsx#L72-L89), giao diện ở [App.jsx:381-401](src/App.jsx#L381-L401) |
| Bài 2: POST khi đăng bài, Đang gửi / Lỗi gửi | `xuLyDangBai` là `async` ([App.jsx:160-195](src/App.jsx#L160-L195)), giao diện ở [App.jsx:374-375](src/App.jsx#L374-L375) |
| Bài 3: form `await onAddPost(...)` | [KhungDangBai.jsx:33-48](src/components/KhungDangBai.jsx#L33-L48) |
| Bài 4: kiểm thử | Đã chạy cả 9 tình huống, đều đúng (xem 9.6) |
| Nâng cao A, B, C | Đều đã làm (xem 9.7) |

### 9.2. Bài 1: Lớp dịch vụ `postService.js`

**Vì sao tách ra file riêng?** Component chỉ lo **giao diện**. Việc "nói chuyện với server" (địa chỉ API, cách gửi, cách đọc kết quả) gom hết vào một chỗ. Sau này đổi sang API thật chỉ cần sửa file này, component giữ nguyên.

Đọc từng đoạn:

1. **Địa chỉ API** ([postService.js:13](src/services/postService.js#L13)) và số bài lấy về ([postService.js:14](src/services/postService.js#L14)).
2. **`getPosts(signal)`** ([postService.js:56-62](src/services/postService.js#L56-L62)):
   - `fetch(...)` gửi request **GET** (mặc định của `fetch` là GET). `?_limit=5` bảo server chỉ trả 5 bài.
   - `await` = chờ server trả lời rồi mới chạy dòng tiếp theo.
   - `if (!response.ok) throw ...` ([dòng 59](src/services/postService.js#L59)): server trả lỗi 404/500 thì **tự ném lỗi**, vì `fetch` không tự làm việc này.
   - `response.json()` ([dòng 60](src/services/postService.js#L60)): đổi chuỗi JSON thành mảng object JavaScript.
   - `data.map(anhXaBaiViet)` ([dòng 61](src/services/postService.js#L61)): đổi từng bài sang đúng cấu trúc `PostCard` cần.
3. **Hàm ánh xạ `anhXaBaiViet`** ([postService.js:27-41](src/services/postService.js#L27-L41)):

   | API trả về | Dự án cần | Cách đổi |
   |---|---|---|
   | `id: 1` | `id: "api-1"` | thêm tiền tố để **không trùng** id số của bài cục bộ ([dòng 29](src/services/postService.js#L29)) |
   | `userId: 1` | `author`, `username`, `avatar` | tự tạo "Thành viên 1", "thanhvien1", avatar-1.png ([dòng 30-32](src/services/postService.js#L30-L32)) |
   | (không có) | `thoiGianDang` | lùi về 3 ngày trước để bài API nằm **sau** bài mẫu ([dòng 34](src/services/postService.js#L34)) |
   | `body` | `content` | đổi tên trường ([dòng 35](src/services/postService.js#L35)) |
   | (không có) | `chuDe`, `likes`, `daThich`, `binhLuan` | điền giá trị mặc định ([dòng 36-39](src/services/postService.js#L36-L39)) |

4. **`sendPost(post)`** ([postService.js:65-78](src/services/postService.js#L65-L78)):
   - `method: "POST"` ([dòng 67](src/services/postService.js#L67)): gửi dữ liệu **lên** server.
   - `headers: { "Content-Type": "application/json" }` ([dòng 68](src/services/postService.js#L68)): báo server "phần thân tôi gửi là JSON".
   - `body: JSON.stringify({...})` ([dòng 69-74](src/services/postService.js#L69-L74)): đổi object thành **chuỗi JSON**, vì qua mạng chỉ gửi được chữ. Chỉ gửi `title`, `body`, `userId` (các trường JSONPlaceholder chấp nhận).
   - Server trả lại dữ liệu vừa gửi kèm `id: 101` ([dòng 77](src/services/postService.js#L77)).
5. **`goiApi`** ([postService.js:46-53](src/services/postService.js#L46-L53)): `fetch` chỉ ném lỗi khi **không kết nối được** (mất mạng, sai tên miền), với câu tiếng Anh "Failed to fetch". Hàm này đổi sang câu tiếng Việt. Lỗi `AbortError` (do mình chủ động hủy) thì ném lại nguyên vẹn để `App` nhận ra.

> 💡 **Hai loại lỗi khác nhau:** sai **tên miền** hoặc mất mạng → `fetch` ném lỗi → "Không kết nối được tới API". Sai **đường dẫn** (vd. `/postsss`) → server vẫn trả lời nhưng là 404 → `response.ok` là `false` → "Không tải được bài viết". Thầy có thể hỏi điểm này.

### 9.3. Bài 2: GET bằng `useEffect` (chạy khi mở app)

Luồng chạy ([App.jsx:72-89](src/App.jsx#L72-L89)):

1. `App` hiện lên lần đầu → React chạy effect (mảng phụ thuộc `[setPosts]` không bao giờ đổi, nên effect **chỉ chạy 1 lần**).
2. Tạo `boHuy = new AbortController()` ([dòng 73](src/App.jsx#L73)): cái "công tắc" để hủy request.
3. `setDangTaiApi(true)`, `setLoiTaiApi("")` → giao diện hiện "⏳ Đang tải bài viết từ API..." ([App.jsx:382-383](src/App.jsx#L382-L383)).
4. `await getPosts(boHuy.signal)` ([dòng 78](src/App.jsx#L78)): chờ server.
5. **Thành công:** `setPosts(cu => ghepBaiApi(cu, baiApi))` ([dòng 80](src/App.jsx#L80)): **nối thêm** vào danh sách cũ, không thay thế. Đây là **functional update**: lấy `cu` (danh sách mới nhất) để tính danh sách mới.
6. **Thất bại:** `catch` → `setLoiTaiApi(loi.message)` ([dòng 82](src/App.jsx#L82)) → hiện "⚠️ ... Đang dùng dữ liệu mẫu." ([App.jsx:399-401](src/App.jsx#L399-L401)). Bài mẫu vẫn còn nguyên vì mình chưa hề xóa chúng.
7. `finally` ([dòng 83-84](src/App.jsx#L83-L84)): **dù thành công hay lỗi** cũng tắt Loading.
8. **Cleanup** `return () => boHuy.abort()` ([dòng 88](src/App.jsx#L88)): nếu `App` bị gỡ trước khi server trả lời thì hủy request, để không gọi `setState` vào một component đã mất.

> ⚠️ **Vì sao tab Network thấy 2 lần GET?** Ở chế độ phát triển (`npm run dev`), `StrictMode` ([main.jsx:7](src/main.jsx#L7)) cố ý chạy effect → cleanup → effect lại một lần để phát hiện lỗi. Lần đầu bị `abort()` nên bị bỏ qua (`AbortError`, không báo lỗi). Bản build (GitHub Pages) chỉ GET 1 lần. Nhờ `ghepBaiApi` bỏ bài trùng id, dù có chạy 2 lần cũng không bị nhân đôi bài.

**Vì sao không viết `setPosts(baiApi)`?** Vì như vậy sẽ **thay hết** danh sách bằng 5 bài API: mất 7 bài mẫu, mất bài mình đã đăng, mất lượt thích và bình luận.

### 9.4. Bài 2: POST khi bấm Đăng bài

Luồng chạy từ con lên cha:

1. Bấm "📤 Đăng bài" → `xuLyDang` trong `KhungDangBai` ([KhungDangBai.jsx:33](src/components/KhungDangBai.jsx#L33)).
2. Validation Buổi 6 vẫn chạy trước: ô trống thì báo lỗi và dừng ([KhungDangBai.jsx:37-40](src/components/KhungDangBai.jsx#L37-L40)).
3. `await khiDangBai(noiDungGon, chuDe, anh)` ([KhungDangBai.jsx:42](src/components/KhungDangBai.jsx#L42)): gọi callback của cha **và chờ** kết quả.
4. Trong `App`, `xuLyDangBai` ([App.jsx:160](src/App.jsx#L160)):
   - `setDangGuiBai(true)` → hiện "⏳ Đang gửi bài viết lên API..." ([App.jsx:374](src/App.jsx#L374)), nút đổi thành "⏳ Đang gửi..." và bị khóa ([KhungDangBai.jsx:152-153](src/components/KhungDangBai.jsx#L152-L153), qua prop `dangGui` ở [App.jsx:376](src/App.jsx#L376)).
   - `await sendPost(...)` ([App.jsx:164](src/App.jsx#L164)).
   - **Lỗi:** `catch` → ghi câu lỗi, `return false` ([App.jsx:165-167](src/App.jsx#L165-L167)).
   - **Thành công:** tạo `baiVietMoi`, thêm vào **đầu** danh sách ([App.jsx:172-185](src/App.jsx#L172-L185)), bỏ bộ lọc, đóng biểu mẫu ([App.jsx:193](src/App.jsx#L193)), `return true` ([App.jsx:194](src/App.jsx#L194)).
5. Về lại form: `if (thanhCong)` thì mới xóa trắng chữ và ảnh ([KhungDangBai.jsx:45-48](src/components/KhungDangBai.jsx#L45-L48)).

**Kỹ thuật dùng:** callback từ con lên cha (Props), Lifting State Up (`dangGuiBai` ở `App`, truyền xuống `KhungDangBai` qua prop `dangGui`), `async`/`await`, `try`/`catch`/`finally`, conditional rendering bằng `&&` và `? :`.

### 9.5. Bài 3: Form `await` callback

Trước Buổi 8, form gọi `khiDangBai(...)` rồi **xóa trắng ngay**. Giờ hàm submit được khai báo `async` ([KhungDangBai.jsx:33](src/components/KhungDangBai.jsx#L33)) để dùng được `await` ([dòng 42](src/components/KhungDangBai.jsx#L42)). Có thêm `if (dangGui) return;` ([dòng 35](src/components/KhungDangBai.jsx#L35)) để bấm liên tục cũng không gửi trùng 2 bài.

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
- State riêng `dangTaiLai` ([App.jsx:42](src/App.jsx#L42)), không dùng chung `dangTaiApi`.
- Hàm `taiLaiTuApi` ([App.jsx:145-156](src/App.jsx#L145-L156)) gọi khi **bấm nút**, nên viết trong hàm xử lý sự kiện, không dùng `useEffect`.
- Nút đổi chữ "⏳ Đang tải lại..." và bị khóa khi đang tải ([App.jsx:390-397](src/App.jsx#L390-L397)).
- **Chống trùng:** `ghepBaiApi` ([postService.js:82-86](src/services/postService.js#L82-L86)) gom id đã có vào một `Set`, rồi `filter` chỉ giữ bài API **chưa có**. Bấm 10 lần vẫn chỉ có 5 bài API. F5 cũng không trùng, vì bài API đã lưu trong localStorage có cùng id.

**B. POST lỗi thì giữ nguyên nội dung form**
- `xuLyDangBai` trả `false` khi lỗi ([App.jsx:167](src/App.jsx#L167)), `true` khi thành công ([App.jsx:194](src/App.jsx#L194)).
- Form chỉ xóa khi `thanhCong` ([KhungDangBai.jsx:45-48](src/components/KhungDangBai.jsx#L45-L48)). Lỗi thì chữ và ảnh còn nguyên, có câu "Nội dung vẫn còn trong form, bấm Đăng bài để thử lại."

**C. Đếm bài API và bài cục bộ**
- Dữ liệu dẫn xuất ([App.jsx:63-64](src/App.jsx#L63-L64)): `posts.filter(laBaiTuApi).length`, không cần state mới. `laBaiTuApi` kiểm tra id có bắt đầu bằng `"api-"` không ([postService.js:20-22](src/services/postService.js#L20-L22)).
- Conditional rendering ([App.jsx:382-389](src/App.jsx#L382-L389)): đang tải thì hiện Loading, xong thì hiện bộ đếm (`? :`). Chưa có bài API thì ghi "Chưa có bài từ API" thay vì "0 bài từ API" (`? :` lồng bên trong).

### 9.8. Trả lời câu hỏi cuối buổi

**❓ Tại sao `useEffect` được dùng cho GET, mà POST nên chạy khi người dùng submit Form?**
GET ở đây là việc **đồng bộ với bên ngoài** mỗi khi component hiện lên: mở app là phải có dữ liệu, không cần ai bấm gì. Đó đúng là việc của `useEffect`. Còn POST là **phản ứng với một hành động** của người dùng (bấm Đăng bài), nên đặt trong hàm xử lý sự kiện. Nếu đặt POST trong `useEffect` thì mỗi lần render có thể gửi lại, gây gửi trùng, và rất khó biết "khi nào thì nên gửi".

**❓ Vì sao cần kiểm tra `response.ok`?**
Vì `fetch` chỉ báo lỗi (ném lỗi) khi **không kết nối được**. Nếu server trả lời nhưng là lỗi (404 không tìm thấy, 500 lỗi server), `fetch` vẫn coi là "thành công". `response.ok` là `true` khi mã trạng thái từ 200 đến 299. Không kiểm tra thì app sẽ đọc trang lỗi như thể là dữ liệu và chạy sai ([postService.js:59](src/services/postService.js#L59), [postService.js:76](src/services/postService.js#L76)).

**❓ Tại sao phải ánh xạ dữ liệu JSONPlaceholder trước khi đưa vào PostCard?**
Vì API trả `{ id, userId, title, body }`, còn `PostCard` đọc `post.author`, `post.content`, `post.likes`, `post.binhLuan`... Không ánh xạ thì `PostCard` hiện trống, và lỗi khi gọi `post.binhLuan.length` (vì `undefined`). Ánh xạ ở một chỗ ([postService.js:27-41](src/services/postService.js#L27-L41)) giúp **không phải sửa PostCard**. Thêm tiền tố `"api-"` vào id để không trùng với bài cục bộ.

**❓ POST thành công có đồng nghĩa dữ liệu được lưu vĩnh viễn không?**
**Không.** JSONPlaceholder là API **giả lập**: nó trả về phản hồi giống thật (`id: 101`) nhưng **không lưu gì**. Gọi GET lại sẽ không thấy bài mình gửi. Muốn lưu thật phải có Backend và Database, mà Buổi 8 không làm phần đó.

**❓ Khi reload trang, bài vừa POST còn hay mất?**
- **Trên server:** mất (thật ra chưa bao giờ được lưu, như câu trên).
- **Trong app của mình:** **vẫn còn**, vì dự án đã lưu `posts` vào **localStorage** từ trước bằng `useLuuTru` ([App.jsx:25](src/App.jsx#L25)). Dữ liệu này chỉ nằm trong trình duyệt của máy mình: mở bằng máy khác hoặc xóa dữ liệu trình duyệt thì sẽ không thấy. Bản mẫu của thầy không có localStorage nên reload là mất.

### 9.9. Câu hỏi vấn đáp thêm

**❓ `async` / `await` là gì?**
Gọi API mất thời gian, nên `fetch` trả về một **Promise** (lời hứa sẽ có kết quả sau). Hàm có chữ `async` thì bên trong được dùng `await`, nghĩa là "chờ lời hứa xong rồi mới chạy dòng dưới". Trong lúc chờ, trình duyệt vẫn chạy bình thường (không bị đơ).

**❓ `try` / `catch` / `finally` để làm gì?**
`try` chứa đoạn có thể lỗi. Lỗi thì nhảy vào `catch` để xử lý (hiện câu báo lỗi). `finally` luôn chạy dù thành công hay lỗi, nên đặt việc tắt Loading ở đó ([App.jsx:84](src/App.jsx#L84), [App.jsx:169](src/App.jsx#L169)).

**❓ `JSON.stringify` và `response.json()` khác nhau sao?**
Ngược chiều nhau. `JSON.stringify` đổi **object → chuỗi** để gửi đi ([postService.js:69](src/services/postService.js#L69)). `response.json()` đổi **chuỗi → object** khi nhận về ([postService.js:60](src/services/postService.js#L60)).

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
| Bài API lên **đầu** danh sách | [postService.js:85](src/services/postService.js#L85) và [postService.js:34](src/services/postService.js#L34) | `return [...baiMoi, ...danhSachHienTai];` và `thoiGianDang: Date.now(),` (vì bảng tin xếp theo thời gian) |
| Gửi thêm tên tác giả trong POST | trong [postService.js:69-74](src/services/postService.js#L69-L74) | thêm `author: "Hoàng Ngọc",` vào object trong `JSON.stringify` |
| Hiện id server trả về sau khi đăng | [App.jsx:164](src/App.jsx#L164) | `const ketQua = await sendPost(...); alert("Server trả id: " + ketQua.id);` (`ketQua` khai báo bằng `let` ngoài `try` nếu cần dùng ở dưới) |
| Đăng xong **không** đóng biểu mẫu | xóa [App.jsx:193](src/App.jsx#L193) | |
| POST lỗi thì **xóa** form luôn (làm ngược bài B) | [KhungDangBai.jsx:45-48](src/components/KhungDangBai.jsx#L45-L48) | bỏ `if (thanhCong)`, luôn gọi `setNoiDung("")` và `setAnh(null)` |
| POST lỗi vẫn thêm bài vào bảng tin | [App.jsx:166-167](src/App.jsx#L166-L167) | xóa `return false;` (giữ dòng báo lỗi) → code chạy tiếp xuống phần thêm bài |
| Ẩn bộ đếm bài API / cục bộ | thay cả khối [App.jsx:382-389](src/App.jsx#L382-L389) | `{dangTaiApi && <p className="trang-thai-api">⏳ Đang tải bài viết từ API...</p>}` (bỏ nhánh `: ( ... )`) |
| Không tự GET khi mở app, chỉ tải khi bấm nút | xóa effect [App.jsx:72-89](src/App.jsx#L72-L89) | đổi `useState(true)` ở [App.jsx:40](src/App.jsx#L40) thành `useState(false)` |
