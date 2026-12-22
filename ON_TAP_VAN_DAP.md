# 📖 Ôn tập vấn đáp: Letters Social Mini

Tài liệu này giải thích **bằng lời văn dễ hiểu** toàn bộ những gì dự án đang dùng: cái nào là hàm của React, cái nào là hàm tự viết, và các khái niệm Props, State, Lifting State Up...

📍 Mỗi chỗ nhắc tới code đều có link **tên file:số dòng**, ví dụ [App.jsx:24](src/App.jsx#L24). Bấm vào là nhảy thẳng tới dòng đó: trong VS Code (khi xem trước Markdown, bấm vào link) và trên GitHub.

> ⚠️ Số dòng đúng với code hiện tại. Nếu sau này sửa code thêm hoặc bớt dòng thì số dòng sẽ lệch, khi đó cần cập nhật lại.

---

## ⚡ Bảng tra nhanh: thầy cô hỏi gì thì mở dòng nào

| Câu hỏi / khái niệm | Mở ở đâu |
|---|---|
| `useState` là gì | [App.jsx:32](src/App.jsx#L32) (từ khóa tìm kiếm), [PostCard.jsx:38-40](src/components/PostCard.jsx#L38-L40) (state cục bộ) |
| `useEffect` + cleanup | [useDongHo.js:11-17](src/tienIch/useDongHo.js#L11-L17), [useBamRaNgoai.js:11-25](src/tienIch/useBamRaNgoai.js#L11-L25) |
| `useEffect` đồng bộ tiêu đề tab | [App.jsx:57-59](src/App.jsx#L57-L59) |
| `useRef` | [ThanhTimKiem.jsx:18-19](src/components/ThanhTimKiem.jsx#L18-L19) |
| Props: cha truyền xuống | [App.jsx:318-331](src/App.jsx#L318-L331) (App → NewsFeed) |
| Props: con nhận | [PostCard.jsx:23](src/components/PostCard.jsx#L23) |
| Callback: con báo lên cha | [PostCard.jsx:236](src/components/PostCard.jsx#L236) → [NutCamXuc.jsx:42](src/components/NutCamXuc.jsx#L42) → [App.jsx:68](src/App.jsx#L68) |
| **Lifting State Up** | [App.jsx:32](src/App.jsx#L32) → [App.jsx:273](src/App.jsx#L273) → [DauTrang.jsx:94-99](src/components/DauTrang.jsx#L94-L99) → [ThanhTimKiem.jsx:60-61](src/components/ThanhTimKiem.jsx#L60-L61) |
| Controlled input | [ONhapBinhLuan.jsx:25-26](src/components/ONhapBinhLuan.jsx#L25-L26) |
| Dữ liệu dẫn xuất | [App.jsx:49-53](src/App.jsx#L49-L53) |
| Cập nhật bất biến (immutable) | [App.jsx:68-79](src/App.jsx#L68-L79), [App.jsx:166](src/App.jsx#L166), [App.jsx:202](src/App.jsx#L202) |
| Conditional rendering | [PostCard.jsx:159](src/components/PostCard.jsx#L159), [PostCard.jsx:162](src/components/PostCard.jsx#L162), [App.jsx:294](src/App.jsx#L294) |
| `map()` + `key` | [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38) |
| Custom hook | [useLuuTru.js:10](src/tienIch/useLuuTru.js#L10), [useDongHo.js:8](src/tienIch/useDongHo.js#L8), [useBamRaNgoai.js:10](src/tienIch/useBamRaNgoai.js#L10) |
| localStorage | [useLuuTru.js:13-30](src/tienIch/useLuuTru.js#L13-L30), được dùng ở [App.jsx:24-25](src/App.jsx#L24-L25) |
| Rest / spread props | [App.jsx:255-266](src/App.jsx#L255-L266), [NewsFeed.jsx:23](src/components/NewsFeed.jsx#L23), [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38) |
| Chuyển màn hình bằng state | [App.jsx:39](src/App.jsx#L39), [App.jsx:294-355](src/App.jsx#L294-L355) |
| Bỏ dấu tiếng Việt | [xuLyChuoi.js:10-18](src/tienIch/xuLyChuoi.js#L10-L18) |
| Đăng bài viết | [KhungDangBai.jsx:31-70](src/components/KhungDangBai.jsx#L31-L70) → [App.jsx:115-137](src/App.jsx#L115-L137) |
| Danh sách thành viên | [thanhVien.js:6](src/data/thanhVien.js#L6), [xuLyChuoi.js:50-62](src/tienIch/xuLyChuoi.js#L50-L62) |
| **Hashtag: bấm thì chạy đi đâu** | [NoiDungBaiViet.jsx:24](src/components/NoiDungBaiViet.jsx#L24) → [PostCard.jsx:186](src/components/PostCard.jsx#L186) → [App.jsx:264](src/App.jsx#L264) → [App.jsx:231-236](src/App.jsx#L231-L236) (xem mục "#️⃣ Hashtag" ở Phần 4) |
| Hashtag nổi bật (dữ liệu dẫn xuất) | [App.jsx:54](src/App.jsx#L54) → [hashtag.js:33-49](src/tienIch/hashtag.js#L33-L49) → [RightSidebar.jsx:83-100](src/components/RightSidebar.jsx#L83-L100) |
| **Buổi 7: if / && / ? :** | [Phần 7](#phần-7-buổi-7-conditional-rendering): [DanhSachBaiViet.jsx:11-13](src/components/DanhSachBaiViet.jsx#L11-L13), [App.jsx:311-315](src/App.jsx#L311-L315), [PostCard.jsx:189-193](src/components/PostCard.jsx#L189-L193) |
| **Cảm xúc, ảnh, lưu bài, theo dõi, trả lời bình luận** | [Phần 8](#phần-8-chức-năng-mạng-xã-hội-cảm-xúc-ảnh-lưu-bài-theo-dõi-trả-lời-bình-luận) |
| Thầy bảo "xóa dòng này, code trường hợp khác" | [Phần 6](#phần-6-thầy-bảo-xóa-dòng-này-code-trường-hợp-khác) |

---

## Phần 1. Bức tranh tổng thể

Hãy tưởng tượng ứng dụng như **một cái cây**. `App` ([App.jsx:21](src/App.jsx#L21)) là gốc cây, các component khác là cành và lá:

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
| `useState` | Tạo một "ô nhớ" cho component. Khi giá trị đổi, React tự vẽ lại giao diện. | [App.jsx:29-39](src/App.jsx#L29-L39), [PostCard.jsx:38-40](src/components/PostCard.jsx#L38-L40), [KhungBinhLuan.jsx:14](src/components/KhungBinhLuan.jsx#L14), [DauTrang.jsx:33-34](src/components/DauTrang.jsx#L33-L34) |
| `useEffect` | Chạy code **sau khi** giao diện hiện ra, để đồng bộ với thứ **nằm ngoài React**. | [App.jsx:57](src/App.jsx#L57), [App.jsx:62](src/App.jsx#L62), [NewsFeed.jsx:25](src/components/NewsFeed.jsx#L25), [useLuuTru.js:24](src/tienIch/useLuuTru.js#L24), [useDongHo.js:11](src/tienIch/useDongHo.js#L11), [useBamRaNgoai.js:11](src/tienIch/useBamRaNgoai.js#L11) |
| `useRef` | Tạo một cái "móc" để nắm lấy một thẻ HTML thật trên trang. | [ThanhTimKiem.jsx:18](src/components/ThanhTimKiem.jsx#L18), [DauTrang.jsx:36](src/components/DauTrang.jsx#L36), [MenuTuyChon.jsx:12](src/components/MenuTuyChon.jsx#L12), [App.jsx:45](src/App.jsx#L45) |

Ngoài ra còn những thứ của React có sẵn từ đầu dự án: `createRoot` và `StrictMode` ([main.jsx:1-2](src/main.jsx#L1-L2)), cú pháp JSX, thẻ rỗng `<>...</>` (Fragment), và thuộc tính `key`.

### 2.2. Hàm có sẵn của JavaScript / trình duyệt (không phải React, cũng không phải tự viết)

Những hàm này dùng được ở mọi trang web, kể cả không có React:

- **Hàm của mảng:**
  - `map`: biến mỗi phần tử thành cái khác ([App.jsx:69](src/App.jsx#L69))
  - `filter`: giữ lại phần tử thỏa điều kiện ([App.jsx:202](src/App.jsx#L202))
  - `sort`: sắp xếp ([xuLyBaiViet.js:29](src/tienIch/xuLyBaiViet.js#L29))
  - `find`: tìm 1 phần tử ([TrangCaNhan.jsx:24](src/components/TrangCaNhan.jsx#L24))
  - `reduce`: cộng dồn ([TrangCaNhan.jsx:42](src/components/TrangCaNhan.jsx#L42))
  - `slice`: cắt 1 đoạn ([DauTrang.jsx:40](src/components/DauTrang.jsx#L40))
- **Hàm của chuỗi:** `normalize` ([xuLyChuoi.js:12-13](src/tienIch/xuLyChuoi.js#L12-L13)), `includes`, `replace`, `toLowerCase`, `trim`, `startsWith` ([PostCard.jsx:49](src/components/PostCard.jsx#L49)), `indexOf`
- **Của trình duyệt:**
  - `localStorage`: bộ nhớ lâu dài ([useLuuTru.js:15](src/tienIch/useLuuTru.js#L15), [useLuuTru.js:26](src/tienIch/useLuuTru.js#L26))
  - `setTimeout`: chạy một việc **một lần** sau một khoảng thời gian ([App.jsx:144](src/App.jsx#L144))
  - `focus()` / `scrollIntoView()`: đưa con trỏ vào ô nhập / cuộn tới ô nhập ([App.jsx:145-146](src/App.jsx#L145-L146))
  - `setInterval` / `clearInterval`: hẹn giờ lặp lại ([useDongHo.js:13](src/tienIch/useDongHo.js#L13), [useDongHo.js:16](src/tienIch/useDongHo.js#L16))
  - `addEventListener` / `removeEventListener`: nghe sự kiện ([useBamRaNgoai.js:21](src/tienIch/useBamRaNgoai.js#L21), [useBamRaNgoai.js:24](src/tienIch/useBamRaNgoai.js#L24))
  - `window.confirm`: hộp hỏi OK/Hủy ([PostCard.jsx:76](src/components/PostCard.jsx#L76))
  - `document.title`: tiêu đề tab ([App.jsx:58](src/App.jsx#L58))
- **Khác:** `Date.now()` (giờ hiện tại), `JSON.stringify` / `JSON.parse` (đổi object ↔ chuỗi)

### 2.3. Hàm tự viết (mình đặt tên)

**Component** (tên viết hoa chữ đầu, trả về JSX):

| Component | Dòng khai báo |
|---|---|
| `App` | [App.jsx:21](src/App.jsx#L21) |
| `DauTrang` | [DauTrang.jsx:18](src/components/DauTrang.jsx#L18) |
| `ThanhTimKiem` | [ThanhTimKiem.jsx:13](src/components/ThanhTimKiem.jsx#L13) |
| `ToSangTuKhoa` | [ToSangTuKhoa.jsx:8](src/components/ToSangTuKhoa.jsx#L8) |
| `KhungDangBai` | [KhungDangBai.jsx:16](src/components/KhungDangBai.jsx#L16) |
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
| `handleLike` | Thích / bỏ thích | [App.jsx:68](src/App.jsx#L68) |
| `xuLyBinhLuan` | Thêm bình luận | [App.jsx:151](src/App.jsx#L151) |
| `xuLySuaBaiViet` | Lưu nội dung đã sửa | [App.jsx:195](src/App.jsx#L195) |
| `xuLyXoaBaiViet` | Xóa bài | [App.jsx:201](src/App.jsx#L201) |
| `khoiPhucDuLieuMau` | Về dữ liệu ban đầu | [App.jsx:205](src/App.jsx#L205) |
| `chuyenManHinh` | Đổi màn hình | [App.jsx:211](src/App.jsx#L211) |
| `moTrangCaNhan` | Mở trang cá nhân | [App.jsx:216](src/App.jsx#L216) |
| `xuLyDoiTuKhoa` | Khi gõ tìm kiếm | [App.jsx:220](src/App.jsx#L220) |
| `xuLyDangBai` | Thêm bài viết mới vào đầu danh sách | [App.jsx:115](src/App.jsx#L115) |
| `moKhungDangBai` | Bấm "✏️ Đăng bài" ở menu trái: về bảng tin, đưa con trỏ vào ô nhập | [App.jsx:140](src/App.jsx#L140) |
| `xuLyCamXuc` | Chọn / đổi / bỏ cảm xúc | [App.jsx:82](src/App.jsx#L82) |
| `xuLyLuuBai` | Lưu / bỏ lưu bài | [App.jsx:99](src/App.jsx#L99) |
| `xuLyTheoDoi` | Theo dõi / bỏ theo dõi | [App.jsx:106](src/App.jsx#L106) |
| `xuLyThichBinhLuan` | Thích / bỏ thích bình luận | [App.jsx:180](src/App.jsx#L180) |
| `moBaiDaLuu` | Menu "🔖 Đã lưu" | [App.jsx:239](src/App.jsx#L239) |
| `xuLyBamHashtag` | Bấm 1 hashtag: lọc bảng tin theo hashtag đó | [App.jsx:231](src/App.jsx#L231) |
| `xoaBoLoc` | Đưa chủ đề và nút lọc về "Tất cả" | [App.jsx:249](src/App.jsx#L249) |
| `xuLyNhap` | Gõ vào ô đăng bài, đồng thời xóa lỗi | [KhungDangBai.jsx:67](src/components/KhungDangBai.jsx#L67) |
| `xuLyGui` (Footer) | Gửi góp ý, có validation | [Footer.jsx:14](src/components/Footer.jsx#L14) |
| `batDauSua` / `luuChinhSua` / `xoaBaiViet` | Sửa, xóa trong thẻ bài viết | [PostCard.jsx:62](src/components/PostCard.jsx#L62) / [67](src/components/PostCard.jsx#L67) / [75](src/components/PostCard.jsx#L75) |
| `xuLyGui` | Gửi bình luận (ô nhập dùng chung) | [ONhapBinhLuan.jsx:14](src/components/ONhapBinhLuan.jsx#L14) |
| `xuLyDang`, `xuLyBanPhim` | Đăng bài (bấm nút hoặc Ctrl + Enter) | [KhungDangBai.jsx:31](src/components/KhungDangBai.jsx#L31), [KhungDangBai.jsx:73](src/components/KhungDangBai.jsx#L73) |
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
1. [App.jsx:68](src/App.jsx#L68): `App` viết hàm `handleLike`.
2. [App.jsx:256](src/App.jsx#L256): gói vào `hanhDongBaiViet` với tên `onLike`.
3. [App.jsx:330](src/App.jsx#L330): truyền xuống `NewsFeed`.
4. [NewsFeed.jsx:102](src/components/NewsFeed.jsx#L102) chuyển tiếp xuống `DanhSachBaiViet`, rồi [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38) chuyển tiếp xuống `PostCard`.
5. [PostCard.jsx:236](src/components/PostCard.jsx#L236): `PostCard` truyền `khiBamThich={() => onLike(post.id)}` cho nút cảm xúc; [NutCamXuc.jsx:42](src/components/NutCamXuc.jsx#L42): bấm nút thì gọi `khiBamThich()`, và hàm `handleLike` ở `App` chạy.

### 3.3. State: bộ nhớ của component

State là **dữ liệu có thể thay đổi theo thời gian**, và mỗi lần thay đổi thì giao diện tự cập nhật theo. Ta tạo state bằng `useState`, ví dụ [App.jsx:32](src/App.jsx#L32):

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
1. [App.jsx:32](src/App.jsx#L32): state đặt ở `App`.
2. [App.jsx:272-273](src/App.jsx#L272-L273): truyền giá trị và hàm `xuLyDoiTuKhoa` xuống `DauTrang`.
3. [DauTrang.jsx:94-99](src/components/DauTrang.jsx#L94-L99): `DauTrang` chuyển tiếp xuống `ThanhTimKiem`.
4. [ThanhTimKiem.jsx:60-61](src/components/ThanhTimKiem.jsx#L60-L61): ô nhập dùng `value={tuKhoa}` và `onChange={xuLyNhap}`.
5. [ThanhTimKiem.jsx:26](src/components/ThanhTimKiem.jsx#L26): khi gõ, gọi `khiDoiTuKhoa(...)` để báo ngược lên `App`.
6. [App.jsx:220-227](src/App.jsx#L220-L227): `App` cập nhật state.
7. [App.jsx:50](src/App.jsx#L50): `App` lọc lại bài viết → [App.jsx:318-320](src/App.jsx#L318-L320) truyền kết quả xuống `NewsFeed`.

**Ví dụ thứ hai:** state `posts` ([App.jsx:24](src/App.jsx#L24)) nằm ở `App`, vì rất nhiều nơi cần đến nó: bảng tin, trang cá nhân, trang thành viên, thông báo, gợi ý tìm kiếm. Mọi thay đổi (thích, bình luận, sửa, xóa) đều đi qua các hàm ở [App.jsx:68-209](src/App.jsx#L68-L209).

### 3.5. Đặt state ở đâu? State chung và state cục bộ

Quy tắc: **đặt state ở chỗ thấp nhất mà mọi nơi cần nó đều với tới được.**

- Dữ liệu **nhiều nơi cần** → đặt ở cha chung `App` ([App.jsx:24-39](src/App.jsx#L24-L39)). Ví dụ: `posts`, `tuKhoaTimKiem`, `manHinh`, `cheDoToi`.
- Dữ liệu **chỉ một component cần** → để ngay trong component đó (state cục bộ):
  - [PostCard.jsx:38-40](src/components/PostCard.jsx#L38-L40): `dangSua`, `dangMoBinhLuan`. Mở bình luận ở bài này không ảnh hưởng bài khác.
  - [ONhapBinhLuan.jsx:11](src/components/ONhapBinhLuan.jsx#L11): `noiDung`, chữ đang gõ dở trong ô bình luận, chưa gửi.
  - [ThanhTimKiem.jsx:15](src/components/ThanhTimKiem.jsx#L15): `dangMoGoiY`. [MenuTuyChon.jsx:9](src/components/MenuTuyChon.jsx#L9): `dangMo`.
  - [KhungDangBai.jsx:17](src/components/KhungDangBai.jsx#L17): `noiDung`, chữ đang gõ trong khung đăng bài, chưa đăng.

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

Xem [App.jsx:49-53](src/App.jsx#L49-L53):

```js
const baiVietSauTimKiem = locBaiViet(posts, tuKhoaTimKiem);
const baiVietSauLoc = locTheoBoLoc(baiVietSauTimKiem, boLoc, ...);
const baiVietHienThi = sapXepBaiViet(baiVietSauLoc, kieuSapXep);
```

Danh sách bài viết hiển thị **không phải là state**. Nó được **tính ra từ các state có sẵn** mỗi lần render.

**Tại sao không lưu thành state riêng?** Nếu lưu thì có hai bản dữ liệu, và phải tự giữ cho chúng khớp nhau. Lỡ quên là lỗi: ví dụ bấm Thích xong mà danh sách đã lọc vẫn hiện số like cũ. Tính trực tiếp thì luôn đúng.

> **Quy tắc:** cái gì tính được từ state hoặc props có sẵn thì **không cần** tạo state, và **không cần** `useEffect`.

Những chỗ khác cũng dùng kiểu này:
- `danhSachNguoiDung`: [App.jsx:49](src/App.jsx#L49)
- `danhSachThongBao`: [DauTrang.jsx:40](src/components/DauTrang.jsx#L40)
- `laBaiCuaToi`: [PostCard.jsx:45](src/components/PostCard.jsx#L45)
- `danhSachGoiY`: [ThanhTimKiem.jsx:22](src/components/ThanhTimKiem.jsx#L22)

### 3.8. Cập nhật state bất biến (immutable): không sửa trực tiếp

React so sánh **object cũ với object mới** để biết có gì thay đổi. Nếu sửa thẳng vào object cũ (`post.likes++`) thì object vẫn là object cũ, React tưởng không có gì đổi nên không vẽ lại.

Vì vậy luôn **tạo bản sao mới**:

| Việc cần làm | Cách viết | Dòng |
|---|---|---|
| Sửa 1 bài (thích) | `prev.map(post => post.id === id ? { ...post, daThich: ..., likes: ... } : post)` | [App.jsx:69-78](src/App.jsx#L69-L78) |
| Thêm bình luận | `{ ...post, binhLuan: [...post.binhLuan, binhLuanMoi] }` | [App.jsx:166](src/App.jsx#L166) |
| Sửa nội dung | `{ ...post, content: noiDungMoi, daChinhSua: true }` | [App.jsx:197](src/App.jsx#L197) |
| Xóa 1 bài | `prev.filter(post => post.id !== id)` | [App.jsx:202](src/App.jsx#L202) |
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

Chuyển màn hình cũng là conditional rendering: [App.jsx:294](src/App.jsx#L294), [App.jsx:336](src/App.jsx#L336), [App.jsx:345](src/App.jsx#L345).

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
| [App.jsx:57-59](src/App.jsx#L57-L59) | Tiêu đề tab trình duyệt (`document.title`) |
| [App.jsx:62-64](src/App.jsx#L62-L64) | Thuộc tính `data-giao-dien` trên thẻ `<html>` (để CSS đổi sáng/tối) |
| [useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30) | `localStorage`: state đổi thì ghi lại |
| [useDongHo.js:11-17](src/tienIch/useDongHo.js#L11-L17) | Hẹn giờ `setInterval`. Cleanup bằng `clearInterval` ở dòng 16 |
| [useBamRaNgoai.js:11-25](src/tienIch/useBamRaNgoai.js#L11-L25) | Sự kiện bấm chuột trên `document`. Cleanup bằng `removeEventListener` ở dòng 24 |
| [NewsFeed.jsx:25-28](src/components/NewsFeed.jsx#L25-L28) | In log setup/cleanup để quan sát mount/unmount (bài buổi 5) |

**Các chỗ dự án KHÔNG dùng `useEffect` (cũng là đúng):**
- **Lọc, sắp xếp bài viết** → tính trực tiếp khi render ([App.jsx:49-53](src/App.jsx#L49-L53)).
- **Bấm Thích, gửi bình luận, chuyển màn hình** → xử lý ngay trong hàm `onClick` / `onSubmit` ([App.jsx:68-227](src/App.jsx#L68-L227)).

**Tại sao phải có cleanup?** Nếu không gỡ hẹn giờ hay gỡ sự kiện khi component biến mất, chúng vẫn chạy ngầm mãi: tốn bộ nhớ và có thể gây lỗi.

### 3.12. `useRef`: móc vào thẻ HTML thật

Xem [ThanhTimKiem.jsx:18](src/components/ThanhTimKiem.jsx#L18): `const khungTimKiem = useRef(null)`, rồi gắn vào thẻ bằng `ref={khungTimKiem}`. Sau đó `khungTimKiem.current` chính là thẻ `<div>` thật trên trang.

Dự án dùng nó để kiểm tra "chỗ vừa bấm có nằm **bên trong** khung không" ([useBamRaNgoai.js:15](src/tienIch/useBamRaNgoai.js#L15): `phanTu.contains(suKien.target)`). Nếu không thì đóng menu.

Khác với state, thay đổi `ref.current` **không** làm giao diện vẽ lại.

**Ví dụ thứ hai: ref truyền qua props.** `App` tạo ref ở [App.jsx:45](src/App.jsx#L45) rồi truyền xuống `KhungDangBai` với tên `thamChieuONhap` ([App.jsx:314](src/App.jsx#L314)). `KhungDangBai` gắn nó vào ô nhập ở [KhungDangBai.jsx:89](src/components/KhungDangBai.jsx#L89). Nhờ vậy khi bấm "✏️ Đăng bài" ở menu trái, `App` gọi được `oNhapDangBai.current.focus()` để đưa con trỏ chuột vào ô nhập ([App.jsx:145](src/App.jsx#L145)).

### 3.13. Custom Hook: tự đóng gói logic để dùng lại

Khi một đoạn logic có dùng hook (useState, useEffect...) được lặp lại ở nhiều nơi, ta gom nó thành **một hàm tên bắt đầu bằng `use`**. Ví dụ:

- `useBamRaNgoai` được dùng lại ở **3 chỗ**:
  - Ô gợi ý tìm kiếm: [ThanhTimKiem.jsx:19](src/components/ThanhTimKiem.jsx#L19)
  - Menu header: [DauTrang.jsx:37](src/components/DauTrang.jsx#L37)
  - Menu "⋯": [MenuTuyChon.jsx:13](src/components/MenuTuyChon.jsx#L13)
- `useLuuTru` được dùng **2 lần**: [App.jsx:24](src/App.jsx#L24) cho `posts` và [App.jsx:25](src/App.jsx#L25) cho `cheDoToi`.
- `useDongHo` được dùng ở [App.jsx:42](src/App.jsx#L42).

Tên bắt buộc bắt đầu bằng `use` để React (và ESLint) biết đây là hook, và kiểm tra luật của hook (chỉ gọi ở cấp cao nhất của component, không gọi trong `if` hay vòng lặp).

### 3.14. Lazy initializer: giá trị ban đầu tính một lần

Xem [useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20): `useState(() => { ...đọc localStorage... })`. Khi truyền **một hàm** vào `useState`, React chỉ chạy hàm đó **ở lần render đầu tiên**. Nhờ vậy không phải đọc localStorage lại mỗi lần render.

### 3.15. Rest / Spread props: gom và chuyển tiếp props

Có ba bước:

1. [App.jsx:255-266](src/App.jsx#L255-L266): `App` gom các props mà mọi `PostCard` đều cần vào một object `hanhDongBaiViet`.
2. [App.jsx:330](src/App.jsx#L330): rải ra bằng `{...hanhDongBaiViet}` (spread), tức là biến object thành từng props riêng.
3. [NewsFeed.jsx:23](src/components/NewsFeed.jsx#L23): `...hanhDongBaiViet` (rest), tức là "gom tất cả props còn lại vào một object". Sau đó [NewsFeed.jsx:102](src/components/NewsFeed.jsx#L102) chuyển tiếp xuống `DanhSachBaiViet`, và [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38) chuyển tiếp xuống `PostCard`.

Cách này giúp không phải viết lại 6 props ở mỗi tầng. `TrangCaNhan` cũng làm y như vậy ([TrangCaNhan.jsx:12](src/components/TrangCaNhan.jsx#L12), [TrangCaNhan.jsx:103](src/components/TrangCaNhan.jsx#L103)).

> Truyền props qua nhiều tầng như vậy gọi là **prop drilling**. Khi dự án lớn hơn có thể thay bằng **React Context**. Dự án này chưa cần.

---

## Phần 4. Từng chức năng chạy như thế nào

### 🔍 Tìm kiếm (phần 2)
1. Người dùng gõ vào ô → [ThanhTimKiem.jsx:25-28](src/components/ThanhTimKiem.jsx#L25-L28) gọi `khiDoiTuKhoa(chữ vừa gõ)`.
2. Hàm đó chính là `xuLyDoiTuKhoa` của `App` ([App.jsx:220-227](src/App.jsx#L220-L227)) → `setTuKhoaTimKiem(...)`, đồng thời chuyển về bảng tin và hiện bảng tin nếu đang ẩn.
3. `App` render lại → `locBaiViet(posts, tuKhoaTimKiem)` ([App.jsx:50](src/App.jsx#L50)) tính ra danh sách mới → truyền xuống `NewsFeed`.
4. `locBaiViet` ([xuLyChuoi.js:24-44](src/tienIch/xuLyChuoi.js#L24-L44)) gọi `boDauTiengViet` ([xuLyChuoi.js:10-18](src/tienIch/xuLyChuoi.js#L10-L18)) để tìm không cần gõ dấu. `normalize("NFD")` tách "ọ" thành "o" + dấu, rồi xóa phần dấu; "đ" đổi riêng thành "d".
5. Gõ bắt đầu bằng `@` thì chỉ tìm theo username ([xuLyChuoi.js:31-35](src/tienIch/xuLyChuoi.js#L31-L35)).
6. `ToSangTuKhoa` ([ToSangTuKhoa.jsx:8-42](src/components/ToSangTuKhoa.jsx#L8-L42)) tìm vị trí từ khóa trong bản không dấu, rồi bọc đúng đoạn đó của bản gốc trong thẻ `<mark>` (tô vàng) ở dòng 31.
7. Ô gợi ý hiện tối đa 5 người dùng ([xuLyChuoi.js:65](src/tienIch/xuLyChuoi.js#L65)). Bấm vào một người → [ThanhTimKiem.jsx:30-34](src/components/ThanhTimKiem.jsx#L30-L34) mở trang cá nhân người đó.

### 📌 Header (phần 1)
- Thanh công cụ dùng CSS `position: sticky; top: 0` ([index.css:756-757](src/index.css#L756-L757)) nên dính trên cùng khi cuộn.
- Thông báo và menu tài khoản dùng **một state** `menuDangMo` ([DauTrang.jsx:33](src/components/DauTrang.jsx#L33)) nhận giá trị `null`, `"thongBao"` hoặc `"taiKhoan"`, thay vì hai biến true/false. Nhờ vậy chắc chắn chỉ một menu mở tại một thời điểm. Hàm bật/tắt ở [DauTrang.jsx:43-48](src/components/DauTrang.jsx#L43-L48).
- Bấm ra ngoài thì đóng menu nhờ `useBamRaNgoai` ([DauTrang.jsx:37](src/components/DauTrang.jsx#L37)).

### 👍 Thích dạng bật / tắt
Mỗi bài có thêm trường `daThich` ([posts.js:23](src/data/posts.js#L23)). Hàm `handleLike` ([App.jsx:68-79](src/App.jsx#L68-L79)) đảo ngược nó (`!post.daThich`): đang thích thì trừ 1 like, chưa thích thì cộng 1. Nút đổi chữ và đổi màu dựa vào `daThich` ([NutCamXuc.jsx:73-92](src/components/NutCamXuc.jsx#L73-L92)). Rê chuột vào nút thì chọn được cảm xúc khác, xem [Phần 8](#phần-8-chức-năng-mạng-xã-hội-cảm-xúc-ảnh-lưu-bài-theo-dõi-trả-lời-bình-luận).

### 💬 Bình luận
1. Bấm "💬 Bình luận" để mở hoặc đóng ([PostCard.jsx:215](src/components/PostCard.jsx#L215)).
2. Gõ chữ: ô nhập là component riêng `ONhapBinhLuan`, giữ chữ đang gõ trong state `noiDung` ([ONhapBinhLuan.jsx:11](src/components/ONhapBinhLuan.jsx#L11)).
3. Khi gửi, `preventDefault()` chặn form tải lại trang ([ONhapBinhLuan.jsx:15](src/components/ONhapBinhLuan.jsx#L15)), rồi gọi `khiGui(...)` ([ONhapBinhLuan.jsx:17](src/components/ONhapBinhLuan.jsx#L17)).
4. Callback đi ngược lên:
   - [KhungBinhLuan.jsx:58](src/components/KhungBinhLuan.jsx#L58): `KhungBinhLuan` nhận chữ, gọi tiếp `khiGuiBinhLuan(noiDung, null)` (`null` = bình luận mới, không phải trả lời).
   - [PostCard.jsx:246](src/components/PostCard.jsx#L246): `PostCard` gắn thêm `post.id`.
   - [App.jsx:151-177](src/App.jsx#L151-L177): `App.xuLyBinhLuan` tạo bình luận mới và thêm vào mảng `binhLuan` (bản sao mới).

### ✏️ Sửa / 🗑️ Xóa bài của mình
- Kiểm tra bài của mình: [PostCard.jsx:45](src/components/PostCard.jsx#L45). Chỉ khi đúng mới hiện nút "⋯" ([PostCard.jsx:159](src/components/PostCard.jsx#L159)).
- **Sửa:**
  1. [PostCard.jsx:62-65](src/components/PostCard.jsx#L62-L65): bật chế độ sửa.
  2. [PostCard.jsx:162-181](src/components/PostCard.jsx#L162-L181): hiện ô sửa.
  3. [PostCard.jsx:67-73](src/components/PostCard.jsx#L67-L73): lưu, gọi `onSua`.
  4. [App.jsx:195-199](src/App.jsx#L195-L199): `App` cập nhật nội dung và gắn `daChinhSua: true`, nên bài hiện chữ "Đã chỉnh sửa" ([PostCard.jsx:149](src/components/PostCard.jsx#L149)).
- **Xóa:** [PostCard.jsx:75-79](src/components/PostCard.jsx#L75-L79) hỏi `window.confirm` trước, rồi gọi `onXoa(id)` → [App.jsx:201-203](src/App.jsx#L201-L203) dùng `filter` bỏ bài đó.

### 🕒 Thời gian "5 phút trước"
- Mỗi bài lưu `thoiGianDang` dạng số mili giây ([posts.js:146](src/data/posts.js#L146)).
- `thoiGianTuongDoi` ([thoiGian.js:18-28](src/tienIch/thoiGian.js#L18-L28)) lấy giờ hiện tại trừ đi giờ đăng → "Vừa xong", "x phút trước", "x giờ trước", "Hôm qua"...
- `useDongHo` ([useDongHo.js:8-20](src/tienIch/useDongHo.js#L8-L20)) cập nhật `bayGio` mỗi 60 giây → `App` render lại → chữ tự đổi mà không cần F5.
- Hiển thị ở [PostCard.jsx:116-118](src/components/PostCard.jsx#L116-L118). Rê chuột vào để xem ngày giờ đầy đủ (thuộc tính `title`).

### ✏️ Đăng bài viết
1. **Gõ nội dung:** `KhungDangBai` giữ chữ đang gõ trong state cục bộ `noiDung` ([KhungDangBai.jsx:17](src/components/KhungDangBai.jsx#L17)). Ô nhập là controlled input ([KhungDangBai.jsx:90-91](src/components/KhungDangBai.jsx#L90-L91)). Có bộ đếm ký tự tối đa 500 ký tự.
2. **Validation (ô trống thì báo lỗi):** `coTheDang` là dữ liệu dẫn xuất ([KhungDangBai.jsx:28](src/components/KhungDangBai.jsx#L28)). Bấm Đăng khi ô trống thì [KhungDangBai.jsx:34-37](src/components/KhungDangBai.jsx#L34-L37) gọi `setLoi("⚠️ Vui lòng nhập nội dung hoặc chọn ảnh.")` rồi `return` (dừng, không đăng). Dòng lỗi chỉ hiện khi có lỗi: `{loi && <p>...}` ([KhungDangBai.jsx:111](src/components/KhungDangBai.jsx#L111)). Gõ lại thì `xuLyNhap` xóa lỗi ([KhungDangBai.jsx:67-70](src/components/KhungDangBai.jsx#L67-L70)).
3. **Bấm "📤 Đăng bài" hoặc Ctrl + Enter:** `xuLyDang` ([KhungDangBai.jsx:31-42](src/components/KhungDangBai.jsx#L31-L42)) chặn form tải lại trang, gọi callback `khiDangBai(noiDung, chuDe, anh)` báo lên App (kèm chủ đề chọn ở [KhungDangBai.jsx:134-143](src/components/KhungDangBai.jsx#L134-L143)), rồi xóa trắng ô nhập.
4. **App tạo bài viết mới** trong `xuLyDangBai` ([App.jsx:115-137](src/App.jsx#L115-L137)):
   - Lấy tên, tên đăng nhập, ảnh từ `nguoiDungHienTai`.
   - `id` và `thoiGianDang` dùng `Date.now()` (số mili giây hiện tại, không bao giờ trùng).
   - `likes: 0`, `daThich: false`, `binhLuan: []`.
5. **Thêm vào đầu danh sách** bằng mảng mới: `setPosts(prev => [baiVietMoi, ...prev])` ([App.jsx:129](src/App.jsx#L129)). Đây là cập nhật bất biến: không dùng `push` vì `push` sửa mảng cũ.
6. **Bỏ tìm kiếm và bộ lọc** ([App.jsx:132-136](src/App.jsx#L132-L136)) để chắc chắn thấy ngay bài vừa đăng ở đầu bảng tin.
7. Bài mới **tự lưu vào localStorage** (nhờ `useLuuTru`), có nút "⋯" để sửa/xóa vì là bài của mình, và thời gian hiện "Vừa xong".

**Nút "✏️ Đăng bài" ở menu trái** ([LeftSidebar.jsx:44](src/components/LeftSidebar.jsx#L44)) gọi `moKhungDangBai` ([App.jsx:140-148](src/App.jsx#L140-L148)): chuyển về màn hình bảng tin, rồi dùng `setTimeout` đợi React vẽ xong khung đăng bài mới đưa con trỏ vào ô nhập.

### #️⃣ Hashtag: luồng đi từ A đến Z

**Chức năng:** trong bài viết có `#react` thì chữ đó tự thành màu xanh và bấm được. Bấm vào thì bảng tin chỉ còn các bài có `#react`. Bên phải có ô "🔥 Hashtag nổi bật" xếp hạng 5 hashtag có nhiều bài nhất, và bấm vào đó cũng lọc như vậy.

**Ý tưởng chính:** bấm hashtag **coi như gõ "#react" vào ô tìm kiếm**. Vì vậy mình **tái sử dụng** toàn bộ chức năng tìm kiếm đã có, không phải viết thêm bộ lọc mới.

#### Bản đồ file: hashtag nằm ở đâu, file nào chứa gì

| Thứ tự | File | Chứa gì | Dòng |
|---|---|---|---|
| 1. Dữ liệu | `data/posts.js` | Hashtag chỉ là **chữ** trong `content`, không có trường riêng | [posts.js:20](src/data/posts.js#L20), [56](src/data/posts.js#L56), [85](src/data/posts.js#L85), [97](src/data/posts.js#L97), [119](src/data/posts.js#L119), [133](src/data/posts.js#L133), [148](src/data/posts.js#L148) |
| 2. Công cụ (hàm thuần) | `tienIch/hashtag.js` | Regex nhận ra hashtag, `layHashtag`, `demHashtag` | [hashtag.js:16-49](src/tienIch/hashtag.js#L16-L49) |
| 3. Nơi giữ state + hàm xử lý | `App.jsx` | Import `demHashtag`, tính `hashtagNoiBat`, hàm `xuLyBamHashtag`, truyền props | [App.jsx:16](src/App.jsx#L16), [54](src/App.jsx#L54), [231-236](src/App.jsx#L231-L236), [264](src/App.jsx#L264), [358-360](src/App.jsx#L358-L360) |
| 4. Trạm trung chuyển | `NewsFeed.jsx`, `DanhSachBaiViet.jsx` | Không xử lý gì, chỉ chuyển `onBamHashtag` xuống bằng `...hanhDongBaiViet` | [NewsFeed.jsx:23](src/components/NewsFeed.jsx#L23), [102](src/components/NewsFeed.jsx#L102), [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38) |
| 5. Thẻ bài viết | `PostCard.jsx` | Nhận `onBamHashtag`, đưa tiếp cho `NoiDungBaiViet` | [PostCard.jsx:23](src/components/PostCard.jsx#L23), [183-187](src/components/PostCard.jsx#L183-L187) |
| 6. Biến chữ thành nút | `NoiDungBaiViet.jsx` | `split` tách hashtag, vẽ `<button>`, `onClick` gọi callback | [NoiDungBaiViet.jsx:14-31](src/components/NoiDungBaiViet.jsx#L14-L31) |
| 7. Ô xếp hạng | `RightSidebar.jsx` | Vẽ top 5, tô màu cái đang chọn, bấm thì gọi callback | [RightSidebar.jsx:75-102](src/components/RightSidebar.jsx#L75-L102) |
| 8. Lọc bài (dùng lại) | `tienIch/xuLyChuoi.js` | `locBaiViet` tìm "#react" trong `content`, không viết riêng cho hashtag | [xuLyChuoi.js:42](src/tienIch/xuLyChuoi.js#L42) |
| 9. Gợi ý cho người dùng | `KhungDangBai.jsx` | Dòng chữ "Gõ #chủđề để gắn hashtag" | [KhungDangBai.jsx:144](src/components/KhungDangBai.jsx#L144) |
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
Hashtag chỉ là chữ nằm trong `content` của bài viết, ví dụ [posts.js:20](src/data/posts.js#L20): `"Hôm nay bắt đầu học React! #react #hocreact"`. **Không cần thêm trường mới** vào object bài viết. Bài đăng mới cũng vậy: gõ `#chủđề` vào ô đăng bài là xong (gợi ý ở [KhungDangBai.jsx:144](src/components/KhungDangBai.jsx#L144)).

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
3. `onBamHashtag` lại chính là `xuLyBamHashtag` của App, được gói trong object `hanhDongBaiViet` ([App.jsx:264](src/App.jsx#L264)), rồi đi qua `NewsFeed` bằng **rest/spread props** ([App.jsx:330](src/App.jsx#L330) → [NewsFeed.jsx:23](src/components/NewsFeed.jsx#L23) → [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38)).
4. Kết quả: bấm ở tận cháu chắt `NoiDungBaiViet` nhưng **hàm chạy là của `App`**. Đây là cách **con đưa dữ liệu lại cho cha**.

> 💡 Một hàm đi qua 5 tầng và đổi 2 lần tên: `xuLyBamHashtag` (App) → `onBamHashtag` (NewsFeed, DanhSachBaiViet, PostCard) → `khiBamHashtag` (NoiDungBaiViet). Tên prop do **người nhận** tự đặt, còn **giá trị bên trong vẫn là cùng một hàm**.

#### Bước 5: App xử lý (state đổi ở cha)
[App.jsx:231-236](src/App.jsx#L231-L236):
```js
function xuLyBamHashtag(hashtag) {
  xuLyDoiTuKhoa(hashtag);   // dòng 161: tái sử dụng hàm tìm kiếm có sẵn
  setBoLoc("tatCa");         // dòng 162: bỏ bộ lọc "Đã thích"/"Bài của tôi" để không sót bài
  setChuDeDangChon(TAT_CA_CHU_DE); // dòng 163: bỏ lọc chủ đề (Buổi 7)
  window.scrollTo({ top: 0, behavior: "smooth" }); // dòng 164: cuộn lên đầu trang
}
```
`xuLyDoiTuKhoa` ([App.jsx:220-227](src/App.jsx#L220-L227)) làm 3 việc: `setTuKhoaTimKiem("#react")`, `setShowFeed(true)` (bảng tin đang ẩn thì hiện lại), `setManHinh({ loai: "bangTin" })` (đang ở trang cá nhân thì quay về bảng tin).

#### Bước 6: State đổi → React vẽ lại → mọi nơi tự cập nhật (**Lifting State Up**)
Chỉ **một** state `tuKhoaTimKiem` ([App.jsx:32](src/App.jsx#L32)) đổi, nhưng 4 chỗ cùng đổi theo vì đều nhận nó qua props:
| Chỗ | Nhận `tuKhoaTimKiem` thế nào | Thấy gì |
|---|---|---|
| Ô tìm kiếm trên header | [App.jsx:272](src/App.jsx#L272) | Ô hiện chữ `#react` |
| Danh sách bài | `locBaiViet(posts, tuKhoaTimKiem)` [App.jsx:50](src/App.jsx#L50), lọc theo nội dung ở [xuLyChuoi.js:38-43](src/tienIch/xuLyChuoi.js#L38-L43) | Chỉ còn 3/7 bài |
| Chữ trong bài | `tuKhoa={tuKhoaTimKiem}` [App.jsx:320](src/App.jsx#L320) | `#react` được tô vàng |
| Ô Hashtag nổi bật | [App.jsx:359](src/App.jsx#L359) → so sánh ở [RightSidebar.jsx:88](src/components/RightSidebar.jsx#L88) | Dòng `#react` đổi sang màu xanh (`dang-chon`) |

Đây chính là lý do state phải đặt ở `App`: `ThanhTimKiem`, `NewsFeed`, `RightSidebar` là **anh em**, không phải cha con, nên state phải nằm ở **cha chung** là `App`.

#### Bước 7: Ô "🔥 Hashtag nổi bật" (dữ liệu dẫn xuất)
- [App.jsx:54](src/App.jsx#L54): `const hashtagNoiBat = demHashtag(posts);`. **Không phải state**: nó được tính lại mỗi lần render từ `posts`. Vì vậy đăng bài mới có `#react` thì số đếm tự tăng, xóa bài thì tự giảm, không cần `useEffect` hay `setHashtag...` gì cả.
- [hashtag.js:33-49](src/tienIch/hashtag.js#L33-L49) `demHashtag` làm 4 bước:
  1. Dòng 36-43: đi qua từng bài, lấy hashtag của bài, `new Set(...)` để **bỏ trùng** (1 bài ghi `#react` 2 lần vẫn tính 1 bài), rồi cộng vào `bangDem`, ví dụ `{ "#react": 3, "#props": 2 }`.
  2. Dòng 45-46: `Object.entries` đổi object thành mảng `[["#react", 3], ...]`, `map` đổi thành `{ hashtag, soBai }`.
  3. Dòng 47: `sort` theo số bài giảm dần; bằng nhau thì xếp theo ABC (`localeCompare`).
  4. Dòng 48: `slice(0, 5)` lấy 5 cái đầu.
- [App.jsx:357-361](src/App.jsx#L357-L361): App truyền xuống `RightSidebar` 3 props: dữ liệu `hashtagNoiBat`, dữ liệu `tuKhoaTimKiem`, hàm `khiBamHashtag={xuLyBamHashtag}`.
- [RightSidebar.jsx:79-101](src/components/RightSidebar.jsx#L79-L101): chưa có hashtag thì hiện câu nhắc (conditional rendering), có thì `map` ra danh sách. [RightSidebar.jsx:92](src/components/RightSidebar.jsx#L92): `onClick={() => khiBamHashtag(muc.hashtag)}` gọi **đúng hàm** `xuLyBamHashtag` như ở bước 4. **Hai nút khác nhau, cùng một hàm xử lý.**

#### Bảng tóm tắt kỹ thuật từng bước
| Việc | Kỹ thuật | Dòng |
|---|---|---|
| Hashtag nằm trong nội dung, không thêm trường | Dữ liệu tối thiểu | [posts.js:20](src/data/posts.js#L20) |
| Tìm hashtag trong chữ | Regex + `match` / `split` (JavaScript) | [hashtag.js:16-29](src/tienIch/hashtag.js#L16-L29) |
| Đếm top hashtag | Dữ liệu dẫn xuất, hàm thuần | [App.jsx:54](src/App.jsx#L54), [hashtag.js:33-49](src/tienIch/hashtag.js#L33-L49) |
| App đưa hàm xuống con | Props (callback) + rest/spread | [App.jsx:264](src/App.jsx#L264), [App.jsx:360](src/App.jsx#L360) |
| Con bấm → báo lên App | Gọi callback, kèm dữ liệu `"#react"` | [NoiDungBaiViet.jsx:24](src/components/NoiDungBaiViet.jsx#L24), [RightSidebar.jsx:92](src/components/RightSidebar.jsx#L92) |
| App đổi state | `useState` / hàm `set...` | [App.jsx:231-236](src/App.jsx#L231-L236) |
| Nhiều anh em cùng thấy thay đổi | **Lifting State Up** | [App.jsx:32](src/App.jsx#L32) |
| Tô màu hashtag đang chọn | So sánh props → đổi `className` | [RightSidebar.jsx:87-91](src/components/RightSidebar.jsx#L87-L91) |
| Màu sắc | CSS | [index.css:1699-1782](src/index.css#L1699-L1782) |

### 👥 Trang Thành viên và 👤 Trang cá nhân
- Dự án **không dùng thư viện react-router** mà dùng **một state** `manHinh` ([App.jsx:39](src/App.jsx#L39)):
  - `{ loai: "bangTin" }`: bảng tin
  - `{ loai: "thanhVien" }`: danh sách thành viên
  - `{ loai: "caNhan", tenDangNhap: "minhanh" }`: trang cá nhân của một người
- `App` dùng conditional rendering để hiện đúng màn hình ([App.jsx:294-355](src/App.jsx#L294-L355)). Mọi nút điều hướng đều gọi `chuyenManHinh(...)` ([App.jsx:211-214](src/App.jsx#L211-L214)).
- **Danh sách thành viên có file riêng:** [thanhVien.js:6](src/data/thanhVien.js#L6) khai báo 7 thành viên (tên, tên đăng nhập, ảnh, lời giới thiệu). Thành viên **không phụ thuộc vào bài viết**, nên xóa hết bài thì người đó vẫn còn trong danh sách.
- **Thống kê là dữ liệu dẫn xuất:** `layDanhSachNguoiDung(danhSachThanhVien, posts)` ([xuLyChuoi.js:50-62](src/tienIch/xuLyChuoi.js#L50-L62)) đi qua từng thành viên, dùng `filter` lấy bài của người đó, rồi đếm số bài và dùng `reduce` cộng tổng lượt thích. Được gọi ở [App.jsx:49](src/App.jsx#L49).
- `TrangCaNhan` **tái sử dụng** `PostCard` ([TrangCaNhan.jsx:103](src/components/TrangCaNhan.jsx#L103)), nên ở trang cá nhân vẫn thích, bình luận, sửa, xóa được như ở bảng tin.

### 💾 Lưu dữ liệu (localStorage)
- [App.jsx:24](src/App.jsx#L24): `useLuuTru("letters-social:bai-viet", initialPosts)` thay cho `useState(initialPosts)`.
- **Lần đầu tải trang:** [useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20) đọc localStorage. Có dữ liệu thì dùng, không có thì dùng dữ liệu mẫu.
- **Mỗi lần `posts` đổi:** [useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30) ghi lại bằng `JSON.stringify` (localStorage chỉ lưu được chuỗi).
- Nút **"🔄 Khôi phục dữ liệu mẫu"** gọi [App.jsx:205-209](src/App.jsx#L205-L209).
- **Xem bằng F12:** tab **Application** → **Local storage** → chọn địa chỉ trang → xem 2 dòng `letters-social:bai-viet` và `letters-social:che-do-toi`.

### 🗂️ Lọc và sắp xếp
- State `boLoc` và `kieuSapXep` nằm ở `App` ([App.jsx:33-34](src/App.jsx#L33-L34)).
- **Vì sao để ở `App` mà không để trong `NewsFeed`?** Vì nút "Ẩn bảng tin" làm `NewsFeed` bị **unmount** (gỡ khỏi trang), và state bên trong nó sẽ mất theo. Để ở `App` thì ẩn rồi hiện lại vẫn giữ lựa chọn cũ (liên hệ câu 4 buổi 5).
- Thứ tự xử lý: tìm kiếm → chủ đề → lọc → sắp xếp ([App.jsx:50-53](src/App.jsx#L50-L53)). Hàm sắp xếp ở [xuLyBaiViet.js:25-36](src/tienIch/xuLyBaiViet.js#L25-L36), hàm lọc ở [xuLyBaiViet.js:39-54](src/tienIch/xuLyBaiViet.js#L39-L54).

### 🌙 Giao diện sáng / tối
- State `cheDoToi` ([App.jsx:25](src/App.jsx#L25), cũng lưu localStorage) → `useEffect` gắn `data-giao-dien="toi"` lên thẻ `<html>` ([App.jsx:62-64](src/App.jsx#L62-L64)).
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
Là đưa state lên component cha chung khi nhiều component con cần dùng chung. Ví dụ: `tuKhoaTimKiem` đặt ở `App` ([App.jsx:32](src/App.jsx#L32)) vì `ThanhTimKiem` cần để nhập còn `NewsFeed` cần để hiển thị kết quả, mà hai component này không phải cha con với nhau.

**❓ Con muốn thay đổi dữ liệu của cha thì làm sao?**
Cha truyền xuống một hàm (callback) qua props. Con gọi hàm đó, kèm dữ liệu cần thiết. Ví dụ `PostCard` gọi `onLike(post.id)` ([PostCard.jsx:236](src/components/PostCard.jsx#L236)), thực chất là chạy `handleLike` của `App` ([App.jsx:68](src/App.jsx#L68)).

**❓ Tại sao danh sách bài viết đã lọc không phải là state?**
Vì nó tính được từ `posts` và `tuKhoaTimKiem` ([App.jsx:49-53](src/App.jsx#L49-L53)). Lưu thêm state thì phải tự đồng bộ hai bản dữ liệu, rất dễ sai lệch. Tính trực tiếp khi render thì luôn đúng.

**❓ Tại sao phải viết `{ ...post, likes: ... }` mà không sửa thẳng `post.likes++`?**
Vì React so sánh tham chiếu: object cũ bị sửa vẫn là object cũ, React không nhận ra thay đổi nên không render lại. Phải tạo object mới ([App.jsx:71-76](src/App.jsx#L71-L76)).

**❓ Tại sao phải `[...danhSach].sort()` mà không `danhSach.sort()`?**
Vì `sort()` sửa luôn mảng gốc, mà mảng gốc là state. Không được sửa state trực tiếp, nên phải sao chép trước ([xuLyBaiViet.js:26](src/tienIch/xuLyBaiViet.js#L26)).

**❓ `useEffect` dùng khi nào? Chỗ nào trong dự án không cần `useEffect`?**
Dùng để đồng bộ với thứ ngoài React: tiêu đề tab ([App.jsx:57](src/App.jsx#L57)), localStorage ([useLuuTru.js:24](src/tienIch/useLuuTru.js#L24)), hẹn giờ ([useDongHo.js:11](src/tienIch/useDongHo.js#L11)), sự kiện trên `document` ([useBamRaNgoai.js:11](src/tienIch/useBamRaNgoai.js#L11)). Không cần cho việc tính toán dữ liệu (lọc, sắp xếp) hay xử lý click; những việc đó làm trong lúc render hoặc trong event handler.

**❓ Cleanup trong `useEffect` để làm gì? Cho ví dụ.**
Để dọn dẹp khi component bị gỡ, tránh chạy ngầm và rò rỉ bộ nhớ. Ví dụ `clearInterval` ([useDongHo.js:16](src/tienIch/useDongHo.js#L16)), `removeEventListener` ([useBamRaNgoai.js:24](src/tienIch/useBamRaNgoai.js#L24)).

**❓ Custom hook là gì? Dự án có những hook nào?**
Là hàm tự viết, tên bắt đầu bằng `use`, bên trong dùng các hook của React, để đóng gói logic dùng lại nhiều nơi. Dự án có `useLuuTru` ([useLuuTru.js:10](src/tienIch/useLuuTru.js#L10)), `useDongHo` ([useDongHo.js:8](src/tienIch/useDongHo.js#L8)), `useBamRaNgoai` ([useBamRaNgoai.js:10](src/tienIch/useBamRaNgoai.js#L10)).

**❓ `useRef` khác `useState` thế nào?**
Cả hai đều giữ giá trị giữa các lần render. Nhưng đổi state thì giao diện vẽ lại, còn đổi ref thì không. Dự án dùng ref để nắm thẻ HTML thật ([ThanhTimKiem.jsx:18](src/components/ThanhTimKiem.jsx#L18)), nhằm kiểm tra có bấm ra ngoài menu hay không.

**❓ Tại sao cần `key` khi dùng `map()`?**
Để React nhận ra phần tử nào là phần tử nào khi danh sách thay đổi (thêm, xóa, sắp xếp lại), nhờ đó giữ đúng state cho từng thẻ ([DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38)). Key nên là `id` duy nhất, không nên dùng index.

**❓ Chuyển trang không dùng react-router thì làm thế nào?**
Dùng một state `manHinh` ở `App` ([App.jsx:39](src/App.jsx#L39)) để ghi nhớ đang xem màn hình nào, rồi dùng conditional rendering để hiện component tương ứng ([App.jsx:294-355](src/App.jsx#L294-L355)). Nhược điểm là không có đường dẫn URL riêng cho từng trang, nên không bấm nút Back của trình duyệt được.

**❓ Tại sao F5 không mất dữ liệu?**
Vì `useLuuTru` lưu `posts` vào localStorage mỗi khi nó thay đổi ([useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30)), và lần tải trang sau thì đọc lại từ localStorage làm giá trị ban đầu ([useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20)).

**❓ Vì sao xóa hết bài viết mà người đó vẫn còn trong danh sách thành viên?**
Vì danh sách thành viên nằm ở file riêng [thanhVien.js:6](src/data/thanhVien.js#L6), không tính ra từ bài viết. Chỉ có phần thống kê (số bài, lượt thích) là tính từ bài viết ([xuLyChuoi.js:50-62](src/tienIch/xuLyChuoi.js#L50-L62)), nên xóa hết bài thì người đó vẫn còn, chỉ là 0 bài viết.

**❓ Đăng bài chạy thế nào?**
`KhungDangBai` giữ chữ đang gõ trong state cục bộ. Khi bấm Đăng, nó gọi callback `khiDangBai` báo lên `App`. `App` tạo object bài viết mới rồi gọi `setPosts(prev => [baiVietMoi, ...prev])` để thêm vào đầu danh sách bằng một mảng mới ([App.jsx:115-137](src/App.jsx#L115-L137)).

**❓ Sao không dùng `posts.push(baiVietMoi)`?**
Vì `push` sửa trực tiếp mảng cũ (state), React không nhận ra thay đổi. Phải tạo mảng mới bằng spread `[baiVietMoi, ...prev]`.

**❓ Controlled input là gì?**
Là ô nhập có `value` lấy từ state và `onChange` cập nhật state ([ONhapBinhLuan.jsx:25-26](src/components/ONhapBinhLuan.jsx#L25-L26)). Nhờ đó React kiểm soát hoàn toàn nội dung ô nhập, ví dụ muốn xóa trắng chỉ cần set state về chuỗi rỗng.

**❓ Bấm hashtag thì chạy thế nào? Dùng kỹ thuật gì?**
Nút hashtag nằm trong `NoiDungBaiViet`, là cháu của `App`. `App` truyền hàm `xuLyBamHashtag` xuống qua props (đổi tên thành `onBamHashtag` rồi `khiBamHashtag`). Khi bấm, con gọi `khiBamHashtag("#react")` ([NoiDungBaiViet.jsx:24](src/components/NoiDungBaiViet.jsx#L24)), tức là chạy hàm của `App` ([App.jsx:231-236](src/App.jsx#L231-L236)). Hàm này đổi state `tuKhoaTimKiem`, nên bảng tin, ô tìm kiếm và ô Hashtag nổi bật cùng cập nhật. Kỹ thuật: **props truyền hàm xuống, callback báo lên, Lifting State Up**.

**❓ Sao không tạo state riêng cho hashtag đang chọn?**
Vì bấm hashtag về bản chất là tìm kiếm theo chữ `#react`. Dùng lại `tuKhoaTimKiem` thì có sẵn ô tìm kiếm hiện chữ, nút ✕ để bỏ lọc, tô vàng, đếm "Tìm thấy 3/7". Thêm state mới thì phải viết lại tất cả những thứ đó (cách làm nếu thầy yêu cầu: [Bài 9 ở Phần 6](#bài-9-dùng-state-riêng-hashtagdangchon-không-đụng-vào-ô-tìm-kiếm)).

**❓ `hashtagNoiBat` có phải state không? Sao không dùng `useEffect` để đếm?**
Không. Nó là dữ liệu dẫn xuất, tính từ `posts` mỗi lần render ([App.jsx:54](src/App.jsx#L54)). `posts` đổi thì nó tự đúng. Dùng `useState` + `useEffect` để đếm là thừa: vừa render 2 lần, vừa có lúc dữ liệu lệch nhau.

**❓ `new Set()` ở [hashtag.js:38](src/tienIch/hashtag.js#L38) để làm gì?**
`Set` là tập hợp không chứa phần tử trùng. Một bài ghi `#react #react` thì chỉ tính 1 bài. Bỏ `new Set` thì sẽ thành đếm **số lần xuất hiện** chứ không phải **số bài**.

**❓ Sao `split` lại cho ra hashtag ở vị trí lẻ?**
Vì regex có ngoặc `( )` ([hashtag.js:22](src/tienIch/hashtag.js#L22)), `split` sẽ chèn phần khớp vào giữa các đoạn: `[chữ, hashtag, chữ, hashtag, chữ]`. Chữ luôn ở vị trí chẵn (kể cả chuỗi rỗng `""` nếu bài bắt đầu bằng hashtag), hashtag luôn ở vị trí lẻ.

---

## Phần 6. Thầy bảo "xóa dòng này, code trường hợp khác"

### 6.1. Cách làm chung (4 câu hỏi tự hỏi trước khi sửa)

Khi thầy chỉ vào một dòng và bảo sửa, đừng sửa ngay. Hãy trả lời 4 câu này, mỗi câu tương ứng một chỗ trong code:

1. **Dữ liệu nằm ở đâu?** Tìm `useState` / `useLuuTru`. Gần như mọi dữ liệu dùng chung đều nằm ở [App.jsx:24-39](src/App.jsx#L24-L39). Dữ liệu riêng một thẻ thì nằm trong component đó (ví dụ [PostCard.jsx:38-40](src/components/PostCard.jsx#L38-L40)).
2. **Ai đổi dữ liệu đó?** Tìm hàm có gọi `set...`. Ví dụ đổi lượt thích là `handleLike` ([App.jsx:68-79](src/App.jsx#L68-L79)). Muốn đổi **cách xử lý** thì sửa ở đây.
3. **Dữ liệu được tính thêm gì?** Tìm phần dữ liệu dẫn xuất ([App.jsx:49-54](src/App.jsx#L49-L54)) và các hàm trong `tienIch/`. Muốn đổi **cách lọc / đếm / sắp xếp** thì sửa ở đây.
4. **Ai hiển thị, ai bấm?** Theo props từ `App` xuống con (`<NewsFeed ...>`, `<RightSidebar ...>`). Muốn đổi **giao diện** hoặc **nút bấm** thì sửa ở component con. Nếu con cần thêm dữ liệu hay hàm mới thì phải **thêm prop ở cả 2 đầu**: chỗ cha truyền và chỗ con nhận (trong `function Con({ ... })`).

> 🧭 **Mẹo nhớ:** sửa **giao diện** → sửa ở con. Sửa **dữ liệu / cách xử lý** → sửa ở `App` hoặc `tienIch`. Con cần thứ cha có → **thêm prop**. Con cần báo cho cha → **truyền hàm xuống, con gọi hàm**.

### 6.2. Bài tập về hashtag (có lời giải)

#### Bài 1: Chỉ hiện top 3 thay vì top 5
- **Sửa ở:** [App.jsx:54](src/App.jsx#L54). Hàm `demHashtag` đã có tham số thứ hai `soLuongToiDa` ([hashtag.js:33](src/tienIch/hashtag.js#L33)), nên chỉ cần truyền thêm số.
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
- **Sửa ở:** [App.jsx:231-236](src/App.jsx#L231-L236). Thêm `if` ở đầu hàm: hashtag bấm vào trùng với từ khóa đang tìm thì xóa từ khóa.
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
- **Xóa** [App.jsx:235](src/App.jsx#L235) (`window.scrollTo(...)`). Xong.

#### Bài 5: Bấm hashtag nhưng giữ nguyên bộ lọc "Đã thích" / "Bài của tôi"
- **Xóa** [App.jsx:233](src/App.jsx#L233) (`setBoLoc("tatCa")`).
- Giải thích kết quả: vì thứ tự xử lý là tìm kiếm → chủ đề → lọc → sắp xếp ([App.jsx:50-53](src/App.jsx#L50-L53)), nên đang ở "Đã thích" mà bấm `#react` thì chỉ thấy **những bài vừa có #react vừa đã thích**.

#### Bài 6: Bắt buộc bài viết phải có ít nhất 1 hashtag mới cho đăng
- **Sửa ở:** [KhungDangBai.jsx:28](src/components/KhungDangBai.jsx#L28) (dữ liệu dẫn xuất `coTheDang`). Hàm `xuLyDang` kiểm tra biến này ở [KhungDangBai.jsx:34](src/components/KhungDangBai.jsx#L34), nên **chỉ sửa 1 dòng** là không đăng được nữa. Nhớ đổi câu báo lỗi ở [KhungDangBai.jsx:35](src/components/KhungDangBai.jsx#L35) cho đúng.
```js
// dòng 1-3: thêm import
import { layHashtag } from "../tienIch/hashtag";

// dòng 22: đổi điều kiện
const coTheDang = noiDungGon !== "" && layHashtag(noiDungGon).length > 0;
```
- Đổi câu gợi ý ở [KhungDangBai.jsx:144](src/components/KhungDangBai.jsx#L144) thành "Bài viết cần ít nhất 1 #hashtag".

#### Bài 7: Mỗi bài tối đa 3 hashtag
- Cũng sửa [KhungDangBai.jsx:28](src/components/KhungDangBai.jsx#L28) (nhớ thêm import như bài 6):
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
- Ô Hashtag nổi bật bên phải vẫn bấm được, vì nó gọi hàm qua đường khác ([App.jsx:360](src/App.jsx#L360)).
- Muốn dọn sạch: xóa prop `khiBamHashtag` ở [NoiDungBaiViet.jsx:11](src/components/NoiDungBaiViet.jsx#L11) và [PostCard.jsx:186](src/components/PostCard.jsx#L186). Đây là ví dụ "**thêm prop thì sửa 2 đầu, xóa prop cũng xóa 2 đầu**".

#### Bài 9: Dùng state riêng `hashtagDangChon`, không đụng vào ô tìm kiếm
Đây là bài khó nhất, vì phải **thêm state mới** và **thêm prop mới**. Làm theo đúng 4 câu hỏi ở 6.1:
1. **Dữ liệu ở đâu?** Thêm state ở `App`, gần [App.jsx:32](src/App.jsx#L32):
   ```js
   const [hashtagDangChon, setHashtagDangChon] = useState("");
   ```
2. **Dữ liệu tính thêm gì?** Thêm một bước lọc vào giữa tìm kiếm và bộ lọc ([App.jsx:50-52](src/App.jsx#L50-L52)). Nhớ import `layHashtag` ở [App.jsx:16](src/App.jsx#L16):
   ```js
   const baiVietSauTimKiem = locBaiViet(posts, tuKhoaTimKiem);
   const baiVietSauHashtag = hashtagDangChon === ""
     ? baiVietSauTimKiem
     : baiVietSauTimKiem.filter(bv => layHashtag(bv.content).includes(hashtagDangChon));
   const baiVietSauChuDe = locTheoChuDe(baiVietSauHashtag, chuDeDangChon);
   const baiVietSauLoc = locTheoBoLoc(baiVietSauChuDe, boLoc, nguoiDungHienTai.tenDangNhap);
   ```
3. **Ai đổi dữ liệu?** Viết lại [App.jsx:231-236](src/App.jsx#L231-L236):
   ```js
   function xuLyBamHashtag(hashtag) {
     setHashtagDangChon(cu => (cu === hashtag ? "" : hashtag)); // bấm lại thì bỏ chọn
     setManHinh({ loai: "bangTin" });
     setShowFeed(true);
   }
   ```
4. **Ai hiển thị?** Ô bên phải phải biết hashtag nào đang chọn. Đổi prop ở [App.jsx:359](src/App.jsx#L359) thành `hashtagDangChon={hashtagDangChon}`, rồi ở `RightSidebar` đổi tên prop nhận ([RightSidebar.jsx:51](src/components/RightSidebar.jsx#L51)) và đổi điều kiện ở [RightSidebar.jsx:88](src/components/RightSidebar.jsx#L88) thành `hashtagDangChon === muc.hashtag`.

#### Bài 10: Chuyển ô "Hashtag nổi bật" từ cột phải sang đầu bảng tin
- `App` vẫn giữ dữ liệu và hàm, **chỉ đổi người nhận props**: bỏ 3 props ở [App.jsx:358-360](src/App.jsx#L358-L360), truyền chúng cho `<NewsFeed ...>` ([App.jsx:318-331](src/App.jsx#L318-L331)).
- Cắt khối `<section className="panel hashtag-card">` ([RightSidebar.jsx:75-102](src/components/RightSidebar.jsx#L75-L102)) dán vào `NewsFeed`, rồi thêm 3 prop đó vào danh sách nhận ở [NewsFeed.jsx:11-24](src/components/NewsFeed.jsx#L11-L24) (đặt **trước** `...hanhDongBaiViet`).
- Ý nghĩa: state đặt ở cha chung `App` nên muốn hiện ở đâu cũng được, chỉ cần truyền props tới đó.

### 6.3. Bài tập về các chức năng khác (cùng cách nghĩ)

| Thầy yêu cầu | Sửa dòng nào | Code mới |
|---|---|---|
| Bài mới đăng nằm **cuối** danh sách | [App.jsx:129](src/App.jsx#L129) | `setPosts(prev => [...prev, baiVietMoi]);` |
| Đăng bài xong **giữ nguyên** từ khóa tìm kiếm | Xóa [App.jsx:132](src/App.jsx#L132) | (xóa dòng `setTuKhoaTimKiem("")`) |
| Nút Thích chỉ thích được, **không bỏ thích** | [App.jsx:70-77](src/App.jsx#L70-L77) | `post.id === id && !post.daThich ? { ...post, daThich: true, likes: post.likes + 1, camXuc: "thich" } : post` |
| Thích tăng **2** lượt thay vì 1 | [App.jsx:115](src/App.jsx#L115) | đổi `post.likes + 1` → `post.likes + 2`, `post.likes - 1` → `post.likes - 2` |
| Bình luận mới hiện **trên cùng** | [App.jsx:166](src/App.jsx#L166) | `binhLuan: [binhLuanMoi, ...post.binhLuan]` |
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
| `CreatePostForm`, `onAddPost`, `handleAddPost` | `KhungDangBai`, `khiDangBai`, `xuLyDangBai` | [KhungDangBai.jsx:16](src/components/KhungDangBai.jsx#L16), [App.jsx:115](src/App.jsx#L115) |
| `showForm`, `setShowForm` | `hienKhungDangBai`, `setHienKhungDangBai` | [App.jsx:36](src/App.jsx#L36) |
| `expanded`, `isLongPost` | `moRong`, `laBaiDai` | [PostCard.jsx:41](src/components/PostCard.jsx#L41), [PostCard.jsx:54](src/components/PostCard.jsx#L54) |
| `post.topic`, `selectedTopic` | `post.chuDe`, `chuDeDangChon` | [posts.js:21](src/data/posts.js#L21), [App.jsx:37](src/App.jsx#L37) |
| `filteredPosts` | `baiVietHienThi` (qua 4 bước lọc) | [App.jsx:50-53](src/App.jsx#L50-L53) |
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

- **State:** [App.jsx:36](src/App.jsx#L36) `const [hienKhungDangBai, setHienKhungDangBai] = useState(false)`, mặc định ẩn.
- **Nút:** [App.jsx:305-312](src/App.jsx#L305-L312). Bấm thì `setHienKhungDangBai(dangHien => !dangHien)` ([dòng 223](src/App.jsx#L309)): đang `true` thành `false` và ngược lại (functional update).
- **`? :` chọn chữ trên nút:** [App.jsx:311](src/App.jsx#L311) `{hienKhungDangBai ? "✕ Đóng biểu mẫu" : "✏️ Tạo bài viết"}`. Lúc nào cũng có chữ, chỉ là chữ nào.
- **`&&` quyết định có vẽ form hay không:** [App.jsx:313-315](src/App.jsx#L313-L315) `{hienKhungDangBai && <KhungDangBai ... />}`. `false` thì React **không vẽ gì cả** (KhungDangBai bị unmount).
- **Chức năng cũ vẫn chạy:** callback `khiDangBai={xuLyDangBai}` giữ nguyên ([App.jsx:314](src/App.jsx#L314)). Nút "✏️ Đăng bài" ở menu trái gọi `moKhungDangBai`, giờ có thêm `setHienKhungDangBai(true)` ([App.jsx:142](src/App.jsx#L142)) để mở khung ra trước khi đưa con trỏ vào.

**Validation khi đăng** (yêu cầu "Form rỗng báo lỗi"):
- State lỗi: [KhungDangBai.jsx:19](src/components/KhungDangBai.jsx#L19) `const [loi, setLoi] = useState("")`.
- Kiểm tra: [KhungDangBai.jsx:34-37](src/components/KhungDangBai.jsx#L34-L37). Ô trống thì `setLoi(...)` và `return` (không đăng).
- Hiện lỗi: [KhungDangBai.jsx:111](src/components/KhungDangBai.jsx#L111) `{loi && <p className="loi-form">{loi}</p>}`. Chuỗi rỗng `""` là falsy nên không hiện gì.
- Gõ lại thì hết lỗi: [KhungDangBai.jsx:67-70](src/components/KhungDangBai.jsx#L67-L70).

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
3. **State ở App:** [App.jsx:37](src/App.jsx#L37) `chuDeDangChon`. Đặt ở `App` vì `App` là nơi tính danh sách bài để hiển thị.
4. **Dữ liệu dẫn xuất:** [App.jsx:51](src/App.jsx#L51) `baiVietSauChuDe = locTheoChuDe(baiVietSauTimKiem, chuDeDangChon)`. Thứ tự lọc: tìm kiếm → chủ đề → nút lọc → sắp xếp ([App.jsx:50-53](src/App.jsx#L50-L53)). Thầy dặn *"không dán trùng hai khai báo filteredPosts"*: mỗi bước lọc mình đặt **một tên khác nhau**.
5. **Ô chọn (controlled input):** [NewsFeed.jsx:69-79](src/components/NewsFeed.jsx#L69-L79). `value={chuDeDangChon}` lấy từ props, `onChange` gọi `khiDoiChuDe(...)` báo lên `App`. `App` truyền xuống ở [App.jsx:327-328](src/App.jsx#L327-L328): `khiDoiChuDe={setChuDeDangChon}` (truyền thẳng hàm `set` làm callback).
6. **Bài mới có chủ đề:** chọn ở [KhungDangBai.jsx:134-143](src/components/KhungDangBai.jsx#L134-L143), gửi lên App qua `khiDangBai(noiDungGon, chuDe, anh)` ([KhungDangBai.jsx:38](src/components/KhungDangBai.jsx#L38)), App lưu vào bài ở [App.jsx:123](src/App.jsx#L123).
7. **Hiện nhãn chủ đề trên bài:** [PostCard.jsx:142-147](src/components/PostCard.jsx#L142-L147) `{post.chuDe && (...)}`. Bài cũ trong localStorage chưa có `chuDe` thì không hiện, nên không bị lỗi `undefined`.
8. Chọn chủ đề không có bài nào thì thấy thông báo rỗng của Bài 1, đúng như thầy yêu cầu.

### 7.6. Bài 5: Thích bật/tắt và lọc bài đã thích (đã có từ trước)

- **5A:** [App.jsx:68-79](src/App.jsx#L68-L79) `handleLike` đã là bật/tắt: `daThich: !post.daThich`, và `likes` cộng hoặc trừ 1 tùy `post.daThich` ([dòng 74](src/App.jsx#L74)). Giống code của thầy, chỉ khác tên `liked` → `daThich`.
- **5B:** nút Thích nay nằm trong component `NutCamXuc`: [NutCamXuc.jsx:91](src/components/NutCamXuc.jsx#L91) `{daThich ? "😆 Haha" (cảm xúc đã chọn) : "👍 Thích"}`, và đổi màu bằng `className` ở [NutCamXuc.jsx:75](src/components/NutCamXuc.jsx#L75). Số lượt thích hiện riêng ở [PostCard.jsx:207](src/components/PostCard.jsx#L207).
- **5C:** nút "❤️ Đã thích" ([xuLyBaiViet.js:16](src/tienIch/xuLyBaiViet.js#L16)) → `locTheoBoLoc` giữ bài `daThich` ([xuLyBaiViet.js:40-41](src/tienIch/xuLyBaiViet.js#L40-L41)). Kết hợp với chủ đề: chọn "Công nghệ" + "Đã thích" thì chỉ còn bài **vừa** Công nghệ **vừa** đã thích.

### 7.7. Bài tập nâng cao

- **Nút Xóa bộ lọc:** hàm [App.jsx:249-252](src/App.jsx#L249-L252) `xoaBoLoc` đưa `chuDeDangChon` về "Tất cả" và `boLoc` về "tatCa" (tương ứng `likedOnly = false` của thầy).
- **Chỉ hiện khi có bộ lọc đang bật:** [NewsFeed.jsx:32](src/components/NewsFeed.jsx#L32) `dangBatBoLoc = chuDeDangChon !== "Tất cả" || boLoc !== "tatCa"` (dữ liệu dẫn xuất), rồi [NewsFeed.jsx:82-86](src/components/NewsFeed.jsx#L82-L86) `{dangBatBoLoc && <button>✕ Xóa bộ lọc</button>}`.
- **Bộ đếm:** [NewsFeed.jsx:90-94](src/components/NewsFeed.jsx#L90-L94). Đang tìm kiếm thì "🔍 Tìm thấy X / Y", không thì "Đang hiển thị X / Y bài viết" (`? :`). X là `posts.length` (đã lọc), Y là `tongSoBaiViet` (tất cả).

### 7.8. Góp ý ở Footer (Buổi 6)

Dự án chưa có phần này nên mình bổ sung ở [Footer.jsx](src/components/Footer.jsx#L9). *(Nếu bài Buổi 6 của thầy có yêu cầu khác thì bạn đối chiếu lại nhé.)*
- 3 state cục bộ: [Footer.jsx:10-12](src/components/Footer.jsx#L10-L12) `gopY` (chữ đang gõ), `loi` (câu báo lỗi), `soLanGop` (đã gửi mấy lần).
- Validation từng trường hợp: [Footer.jsx:19-26](src/components/Footer.jsx#L19-L26). Rỗng → "Vui lòng nhập góp ý"; ít hơn 10 ký tự → "cần ít nhất 10 ký tự". Mỗi trường hợp sai đều `return` để dừng.
- Hiển thị: [Footer.jsx:55-58](src/components/Footer.jsx#L55-L58). Có lỗi thì hiện lỗi (`&&`); đã gửi và không lỗi thì hiện lời cảm ơn (`&&` với 2 điều kiện).

### 7.9. Trả lời câu hỏi củng cố của thầy

**❓ Khi nào nên dùng `if` trước `return` thay vì toán tử ba ngôi?**
Khi trường hợp đặc biệt làm **cả giao diện khác hẳn**, không cần vẽ phần còn lại. Ví dụ bảng tin trống thì chỉ cần một câu thông báo, không cần `map` ([DanhSachBaiViet.jsx:11-13](src/components/DanhSachBaiViet.jsx#L11-L13)). Viết `if` cho từng trường hợp thì dễ đọc hơn so với lồng nhiều `? :` vào nhau. Còn `? :` hợp với chỗ **nhỏ bên trong JSX** cần chọn một trong hai, ví dụ chữ trên nút ([App.jsx:311](src/App.jsx#L311)). Lưu ý: bên trong `{ }` của JSX **không viết `if` được**, vì `if` là câu lệnh, không phải biểu thức; `? :` và `&&` là biểu thức nên viết được.

**❓ Tại sao `showForm && <CreatePostForm />` lại ẩn được Form?**
Toán tử `&&` trong JavaScript: vế trái **sai** thì trả về luôn vế trái (`false`) và không xét vế phải; vế trái **đúng** thì trả về vế phải. Vậy `hienKhungDangBai` là `false` thì biểu thức ra `false`, mà React **không vẽ gì** với `false`, `null`, `undefined`. `true` thì ra `<KhungDangBai />` và React vẽ nó ([App.jsx:313-315](src/App.jsx#L313-L315)). Form không phải bị "ẩn bằng CSS" mà **bị gỡ khỏi trang** (unmount), nên state bên trong nó (chữ đang gõ) cũng mất. Cẩn thận: nếu vế trái là số `0` thì React vẽ ra số 0, nên viết `posts.length > 0 && ...` chứ không viết `posts.length && ...`.

**❓ Tại sao lọc bài đã thích cần trạng thái `liked` ở App?**
Vì việc lọc diễn ra ở `App` ([App.jsx:52](src/App.jsx#L52)) trên **toàn bộ danh sách** `posts`. Nếu `daThich` là state riêng trong từng `PostCard` thì `App` không biết bài nào đã thích, nên không lọc được. Hơn nữa, `PostCard` bị lọc mất thì bị unmount, và state bên trong nó cũng mất theo. Vì vậy `daThich` phải là một thuộc tính của từng bài trong state `posts` ở `App`, và được đổi bằng `handleLike` ([App.jsx:68-79](src/App.jsx#L68-L79)). Đây là **Lifting State Up**.

**❓ Khi reload trình duyệt, dữ liệu mới đăng còn không? Vì sao?**
**Trong dự án này: còn.** Bình thường state chỉ nằm trong bộ nhớ của trang, F5 là chạy lại từ đầu với `useState(initialPosts)` nên mất hết. Nhưng dự án dùng custom hook `useLuuTru` ([App.jsx:24](src/App.jsx#L24)): mỗi lần `posts` đổi thì ghi vào localStorage ([useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30)), và lần tải trang sau thì đọc lại làm giá trị ban đầu ([useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20)). Ngược lại, các state không lưu như `hienKhungDangBai`, `chuDeDangChon`, `moRong` sẽ **về mặc định** sau F5. Góp ý ở Footer cũng không lưu.

### 7.10. Thầy bảo sửa: bài tập Buổi 7

| Thầy yêu cầu | Sửa dòng nào | Code mới |
|---|---|---|
| Mở trang là thấy form luôn | [App.jsx:36](src/App.jsx#L36) | `useState(true)` |
| Đăng xong tự đóng form | trong `xuLyDangBai`, sau [App.jsx:129](src/App.jsx#L129) | thêm `setHienKhungDangBai(false);` |
| Rút gọn ở 50 ký tự | [PostCard.jsx:15](src/components/PostCard.jsx#L15) | `const SO_KY_TU_RUT_GON = 50;` |
| Bỏ ngoại lệ "đang tìm kiếm" (đúng như bài thầy) | [PostCard.jsx:56](src/components/PostCard.jsx#L56), [PostCard.jsx:189](src/components/PostCard.jsx#L189) | `hienDayDu = moRong \|\| !laBaiDai`; `{laBaiDai && (` |
| Thêm chủ đề "Giải trí" | [xuLyBaiViet.js:58](src/tienIch/xuLyBaiViet.js#L58) | thêm `"Giải trí"` vào mảng: cả ô lọc lẫn ô đăng bài tự có (vì đều `map` từ mảng này) |
| Dùng checkbox "Chỉ xem bài đã thích" như bài thầy | thêm state ở [App.jsx:37](src/App.jsx#L37), lọc ở [App.jsx:52](src/App.jsx#L52) | `const [chiXemDaThich, setChiXemDaThich] = useState(false);` rồi `.filter(bv => !chiXemDaThich \|\| bv.daThich)`; truyền `checked` + `onChange={e => setChiXemDaThich(e.target.checked)}` xuống NewsFeed |
| Thông báo bảng tin trống viết bằng `? :` thay vì `if` | [NewsFeed.jsx:97-103](src/components/NewsFeed.jsx#L97-L103) | `{posts.length === 0 ? <p className="empty-feed">...</p> : posts.map(...)}` |
| Validation: bài phải có ít nhất 10 ký tự | sau [KhungDangBai.jsx:37](src/components/KhungDangBai.jsx#L37) | `if (noiDungGon.length < 10) { setLoi("⚠️ Bài viết cần ít nhất 10 ký tự."); return; }` |

---

## Phần 8. Chức năng mạng xã hội: cảm xúc, ảnh, lưu bài, theo dõi, trả lời bình luận

### 8.0. Bản đồ: dữ liệu nằm ở đâu, file nào làm gì

| Chức năng | Dữ liệu lưu ở đâu | Hàm đổi dữ liệu (App) | Component hiển thị / bấm | Hàm tiện ích |
|---|---|---|---|---|
| 😆 Cảm xúc | Trong mỗi bài: `likes`, `daThich`, `camXuc` | `handleLike` [App.jsx:68](src/App.jsx#L68), `xuLyCamXuc` [App.jsx:82](src/App.jsx#L82) | `NutCamXuc` [NutCamXuc.jsx:11](src/components/NutCamXuc.jsx#L11) | [camXuc.js](src/tienIch/camXuc.js#L8) |
| 🖼️ Ảnh | Trong mỗi bài: `anh` (tên tệp hoặc chuỗi data URL) | `xuLyDangBai` [App.jsx:115](src/App.jsx#L115) | `KhungDangBai` (chọn), `PostCard` (hiện), `XemAnhLon` (phóng to) | [anh.js](src/tienIch/anh.js#L7) |
| 🔖 Lưu bài | Trong mỗi bài: `daLuu` | `xuLyLuuBai` [App.jsx:99](src/App.jsx#L99) | Nút trong `PostCard` [PostCard.jsx:222-230](src/components/PostCard.jsx#L222-L230), menu `LeftSidebar` | `locTheoBoLoc` [xuLyBaiViet.js:46-48](src/tienIch/xuLyBaiViet.js#L46-L48) |
| 👥 Theo dõi | **State riêng** ở App: mảng `dangTheoDoi` [App.jsx:27](src/App.jsx#L27) | `xuLyTheoDoi` [App.jsx:106](src/App.jsx#L106) | `NutTheoDoi` trong `TrangThanhVien`, `TrangCaNhan` | `locTheoBoLoc` [xuLyBaiViet.js:49-52](src/tienIch/xuLyBaiViet.js#L49-L52) |
| 💬 Trả lời, thích bình luận | Trong mỗi bình luận: `luotThich`, `daThich`, `traLoi` (mảng) | `xuLyBinhLuan` [App.jsx:151](src/App.jsx#L151), `xuLyThichBinhLuan` [App.jsx:180](src/App.jsx#L180) | `KhungBinhLuan` → `BinhLuan` → `ONhapBinhLuan` | [binhLuan.js](src/tienIch/binhLuan.js#L11) |

**Vì sao "đã lưu" nằm trong bài, còn "đang theo dõi" là state riêng?** "Đã lưu" là thông tin **của một bài**, nên gắn vào bài (giống `daThich`). "Đang theo dõi" là thông tin **về người**, không thuộc bài nào; một người có thể chưa có bài viết nào. Vì vậy nó là một mảng tên đăng nhập riêng, ví dụ `["minhanh", "quocbao"]`, và cũng được lưu localStorage bằng `useLuuTru` ([App.jsx:27](src/App.jsx#L27)).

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
6. `App.xuLyCamXuc` ([App.jsx:82-96](src/App.jsx#L82-L96)) có **3 trường hợp**:
   - Chọn lại đúng cảm xúc đang có → bỏ cảm xúc, `likes - 1` ([dòng 86-88](src/App.jsx#L86-L88)).
   - Đang có cảm xúc khác → chỉ đổi `camXuc`, tổng số giữ nguyên ([dòng 90-92](src/App.jsx#L90-L92)).
   - Chưa có → `daThich: true`, `likes + 1` ([dòng 94](src/App.jsx#L94)).
7. `posts` đổi → React vẽ lại → nút hiện "😆 Haha" ([NutCamXuc.jsx:91](src/components/NutCamXuc.jsx#L91)), dòng tóm tắt hiện "😆 Bạn và 3 người khác" ([PostCard.jsx:208](src/components/PostCard.jsx#L208), câu chữ do `moTaCamXuc` ở [camXuc.js:23-29](src/tienIch/camXuc.js#L23-L29) tạo ra).

**Bấm thẳng nút Thích** (không chọn cảm xúc) vẫn chạy `handleLike` cũ ([App.jsx:68-79](src/App.jsx#L68-L79)), chỉ thêm `camXuc: post.daThich ? null : "thich"` ([dòng 75](src/App.jsx#L75)). Vì vậy câu hỏi buổi 5 và bài 5 buổi 7 vẫn đúng.

**Kỹ thuật dùng:**
| Kỹ thuật | Ở đâu |
|---|---|
| `useState` cục bộ (thanh mở hay đóng: chỉ nút này cần biết) | [NutCamXuc.jsx:12](src/components/NutCamXuc.jsx#L12) |
| `useRef` giữ mã hẹn giờ (đổi không cần vẽ lại) | [NutCamXuc.jsx:15-18](src/components/NutCamXuc.jsx#L15-L18) |
| Tái sử dụng custom hook `useBamRaNgoai`: bấm ra ngoài thì đóng thanh | [NutCamXuc.jsx:21](src/components/NutCamXuc.jsx#L21) |
| `useEffect` cleanup: gỡ component thì hủy hẹn giờ | [NutCamXuc.jsx:24](src/components/NutCamXuc.jsx#L24) |
| Callback báo lên cha: `khiBamThich`, `khiChonCamXuc` | [NutCamXuc.jsx:32](src/components/NutCamXuc.jsx#L32), [dòng 42](src/components/NutCamXuc.jsx#L42) |
| Cập nhật bất biến có điều kiện (3 nhánh `if`) | [App.jsx:82-96](src/App.jsx#L82-L96) |
| Thuộc tính `data-cam-xuc` để CSS tô màu theo cảm xúc | [NutCamXuc.jsx:76](src/components/NutCamXuc.jsx#L76) |

### 8.2. 🖼️ Đăng ảnh kèm bài viết

**Luồng đi:**
1. Thẻ `<input type="file" accept="image/*">` thật bị ẩn ([KhungDangBai.jsx:118-124](src/components/KhungDangBai.jsx#L118-L124)). Nút "🖼️ Ảnh" đẹp hơn bấm hộ nó qua **ref**: `oChonTep.current.click()` ([KhungDangBai.jsx:128](src/components/KhungDangBai.jsx#L128)). Ref khai báo ở [dòng 24](src/components/KhungDangBai.jsx#L24).
2. Chọn tệp xong → `xuLyChonAnh` ([KhungDangBai.jsx:45-65](src/components/KhungDangBai.jsx#L45-L65)):
   - Không phải ảnh thì báo lỗi rồi `return`.
   - `await thuNhoAnh(tepAnh)` ([dòng 57](src/components/KhungDangBai.jsx#L57)): **chờ** thu nhỏ xong rồi `setAnh(chuoiAnh)`. Trong lúc chờ, `dangXuLyAnh = true` làm nút hiện "⏳ Đang xử lý...".
3. `thuNhoAnh` ([anh.js:16-45](src/tienIch/anh.js#L16-L45)) làm 3 bước: `FileReader` đọc tệp → `Image` tải ảnh → vẽ lại lên `canvas` với cạnh dài nhất 900px → xuất JPEG. Ảnh 2400×1600 nặng vài MB còn khoảng 10–100 KB. **Lý do:** localStorage chỉ chứa được khoảng 5 MB cho cả trang.
4. Có ảnh thì hiện xem trước + nút ✕ bỏ ảnh: `{anh && ...}` ([KhungDangBai.jsx:101-108](src/components/KhungDangBai.jsx#L101-L108)).
5. Validation mới: **có chữ HOẶC có ảnh** là đăng được ([KhungDangBai.jsx:28](src/components/KhungDangBai.jsx#L28)).
6. Đăng → `khiDangBai(noiDungGon, chuDe, anh)` ([dòng 38](src/components/KhungDangBai.jsx#L38)) → `App.xuLyDangBai` lưu vào bài: `anh,` ([App.jsx:124](src/App.jsx#L124)).
7. `PostCard` hiện ảnh nếu có: `{post.anh && ...}` ([PostCard.jsx:198-202](src/components/PostCard.jsx#L198-L202)). `layDuongDanAnh` ([anh.js:7-9](src/tienIch/anh.js#L7-L9)) phân biệt ảnh mẫu (tên tệp) và ảnh tải lên (chuỗi `data:`).
8. Bấm ảnh → `setXemAnhLon(true)` → `{xemAnhLon && <XemAnhLon />}` ([PostCard.jsx:203](src/components/PostCard.jsx#L203)). `XemAnhLon` ([XemAnhLon.jsx:7-27](src/components/XemAnhLon.jsx#L7-L27)) phủ tối màn hình:
   - `useEffect` lắng nghe phím **Esc** trên cả trang, có cleanup ([dòng 9-15](src/components/XemAnhLon.jsx#L9-L15)).
   - Bấm vùng tối thì đóng; bấm vào ảnh thì **không** đóng nhờ `stopPropagation()` ([dòng 23](src/components/XemAnhLon.jsx#L23)): chặn sự kiện click lan ra thẻ cha.

### 8.3. 🔖 Lưu bài viết

1. Nút ở [PostCard.jsx:222-230](src/components/PostCard.jsx#L222-L230): chữ đổi theo `post.daLuu` (`? :`), bấm thì `onLuuBai(post.id)`.
2. `App.xuLyLuuBai` ([App.jsx:99-103](src/App.jsx#L99-L103)): `{ ...post, daLuu: !post.daLuu }`, cùng kiểu bật/tắt như `handleLike`.
3. Xem bài đã lưu, 2 cách:
   - Nút lọc "🔖 Đã lưu" (thêm 1 dòng vào mảng [xuLyBaiViet.js:18](src/tienIch/xuLyBaiViet.js#L18), lọc ở [xuLyBaiViet.js:46-48](src/tienIch/xuLyBaiViet.js#L46-L48)).
   - Menu trái "🔖 Đã lưu" ([LeftSidebar.jsx:56-61](src/components/LeftSidebar.jsx#L56-L61)) gọi `moBaiDaLuu` ([App.jsx:239-246](src/App.jsx#L239-L246)): về bảng tin, bỏ tìm kiếm và chủ đề, rồi `setBoLoc("daLuu")`.
4. Menu trái biết đang ở mục "Đã lưu" nhờ `boLoc` App truyền xuống ([App.jsx:289](src/App.jsx#L289)): `dangXemBaiDaLuu` là dữ liệu dẫn xuất ([LeftSidebar.jsx:5](src/components/LeftSidebar.jsx#L5)).

### 8.4. 👥 Theo dõi thành viên

1. **State:** `dangTheoDoi` ở App, lưu localStorage ([App.jsx:27](src/App.jsx#L27)).
2. **Đổi state:** `xuLyTheoDoi` ([App.jsx:106-112](src/App.jsx#L106-L112)). Đang có trong mảng thì `filter` bỏ ra; chưa có thì `[...prev, tenDangNhap]` thêm vào **mảng mới**.
3. **Nút dùng lại ở 2 nơi:** `NutTheoDoi` ([NutTheoDoi.jsx:6-18](src/components/NutTheoDoi.jsx#L6-L18)) **không có state**, chỉ nhận `dangTheoDoi` (true/false) và `khiBam` qua props.
   - Trang Thành viên: [TrangThanhVien.jsx:47-52](src/components/TrangThanhVien.jsx#L47-L52). `dangTheoDoi.includes(...)` trả về true/false. Không hiện nút ở thẻ của chính mình.
   - Trang cá nhân: [TrangCaNhan.jsx:67-69](src/components/TrangCaNhan.jsx#L67-L69). Trang của mình thì thay bằng ô thống kê "Đang theo dõi" ([dòng 84-89](src/components/TrangCaNhan.jsx#L84-L89)).
4. **Truyền xuống:** [App.jsx:340-341](src/App.jsx#L340-L341) (Thành viên), [App.jsx:351-352](src/App.jsx#L351-L352) (Trang cá nhân).
5. **Lọc bảng tin "👥 Đang theo dõi":** `locTheoBoLoc` nhận thêm tham số `dangTheoDoi` ([xuLyBaiViet.js:39](src/tienIch/xuLyBaiViet.js#L39)), giữ bài có `username` nằm trong mảng ([dòng 49-52](src/tienIch/xuLyBaiViet.js#L49-L52)). App truyền vào ở [App.jsx:52](src/App.jsx#L52).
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
4. Gửi → `guiTraLoi` → `khiGuiBinhLuan(noiDung, idCha)` ([KhungBinhLuan.jsx:22-25](src/components/KhungBinhLuan.jsx#L22-L25)) → `PostCard` gắn `post.id` ([PostCard.jsx:246](src/components/PostCard.jsx#L246)) → `App.xuLyBinhLuan(idBaiViet, noiDung, idBinhLuanCha)` ([App.jsx:151-177](src/App.jsx#L151-L177)):
   - `idBinhLuanCha === null` → bình luận mới, thêm vào cuối mảng ([dòng 165-167](src/App.jsx#L165-L167)).
   - Có id cha → dùng `doiBinhLuan` tìm bình luận cha, tạo **mảng `traLoi` mới** có thêm câu trả lời ([dòng 169-175](src/App.jsx#L169-L175)).

**Thích bình luận:** nút "Thích" ([BinhLuan.jsx:32-38](src/components/BinhLuan.jsx#L32-L38)) → `khiThich(binhLuan.id)` → [PostCard.jsx:247](src/components/PostCard.jsx#L247) → `App.xuLyThichBinhLuan` ([App.jsx:180-193](src/App.jsx#L180-L193)) đảo `daThich`, cộng/trừ `luotThich`. Có lượt thích thì hiện huy hiệu "❤️ 2" ([BinhLuan.jsx:26](src/components/BinhLuan.jsx#L26)).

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
Đọc tệp và vẽ ảnh tốn thời gian, trình duyệt làm việc này **bất đồng bộ** (không chờ). `thuNhoAnh` trả về một **Promise** (lời hứa sẽ có kết quả). `await` nghĩa là "chờ lời hứa xong rồi mới chạy dòng tiếp" ([KhungDangBai.jsx:57](src/components/KhungDangBai.jsx#L57)). Hàm có `await` phải khai báo `async`. `try / catch` bắt lỗi khi ảnh hỏng.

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
| Đổi cảm xúc thì **không** cho, phải bỏ rồi chọn lại | xóa [App.jsx:90-92](src/App.jsx#L90-L92) | (khi đó đang có cảm xúc mà chọn cái khác sẽ rơi xuống nhánh 3, làm `likes + 1` sai) → phải thêm `if (post.daThich) return post;` |
| Ảnh nhỏ hơn nữa (cạnh dài 600px) | [KhungDangBai.jsx:57](src/components/KhungDangBai.jsx#L57) | `await thuNhoAnh(tepAnh, 600)` |
| Bắt buộc có chữ, ảnh chỉ là thêm | [KhungDangBai.jsx:28](src/components/KhungDangBai.jsx#L28) | `const coTheDang = noiDungGon !== "";` |
| Bấm ảnh **không** phóng to | xóa [PostCard.jsx:203](src/components/PostCard.jsx#L203) và `onClick` ở [PostCard.jsx:199](src/components/PostCard.jsx#L199) | |
| Lưu bài xong tự chuyển sang mục Đã lưu | trong `xuLyLuuBai` [App.jsx:99-103](src/App.jsx#L99-L103) | thêm `setBoLoc("daLuu");` |
| Theo dõi tối đa 3 người | đầu hàm `xuLyTheoDoi`, trước [App.jsx:107](src/App.jsx#L107) | `if (!dangTheoDoi.includes(tenDangNhap) && dangTheoDoi.length >= 3) { alert("Chỉ theo dõi tối đa 3 người"); return; }` |
| Cho trả lời lồng nhiều tầng | [BinhLuan.jsx:46](src/components/BinhLuan.jsx#L46) và [KhungBinhLuan.jsx:40](src/components/KhungBinhLuan.jsx#L40) | bỏ `!laTraLoi &&`; trả lời gắn vào chính bình luận được bấm: `batDauTraLoi(blDuocBam, blDuocBam.id)` (phải đưa ô trả lời vào trong `BinhLuan`) |
| Bình luận chỉ đếm bình luận gốc | [binhLuan.js:25](src/tienIch/binhLuan.js#L25) | `(tong, binhLuan) => tong + 1` (hoặc `return baiViet.binhLuan.length`) |
