# 📖 Ôn tập vấn đáp: Letters Social Mini

Tài liệu này giải thích **bằng lời văn dễ hiểu** toàn bộ những gì dự án đang dùng: cái nào là hàm của React, cái nào là hàm tự viết, và các khái niệm Props, State, Lifting State Up...

📍 Mỗi chỗ nhắc tới code đều có link **tên file:số dòng**, ví dụ [App.jsx:23](src/App.jsx#L23). Bấm vào là nhảy thẳng tới dòng đó: trong VS Code (khi xem trước Markdown, bấm vào link) và trên GitHub.

> ⚠️ Số dòng đúng với code hiện tại. Nếu sau này sửa code thêm hoặc bớt dòng thì số dòng sẽ lệch, khi đó cần cập nhật lại.

---

## ⚡ Bảng tra nhanh: thầy cô hỏi gì thì mở dòng nào

| Câu hỏi / khái niệm | Mở ở đâu |
|---|---|
| `useState` là gì | [App.jsx:29](src/App.jsx#L29) (từ khóa tìm kiếm), [PostCard.jsx:19-21](src/components/PostCard.jsx#L19-L21) (state cục bộ) |
| `useEffect` + cleanup | [useDongHo.js:11-17](src/tienIch/useDongHo.js#L11-L17), [useBamRaNgoai.js:11-25](src/tienIch/useBamRaNgoai.js#L11-L25) |
| `useEffect` đồng bộ tiêu đề tab | [App.jsx:54-56](src/App.jsx#L54-L56) |
| `useRef` | [ThanhTimKiem.jsx:18-19](src/components/ThanhTimKiem.jsx#L18-L19) |
| Props: cha truyền xuống | [App.jsx:232-245](src/App.jsx#L232-L245) (App → NewsFeed) |
| Props: con nhận | [PostCard.jsx:17](src/components/PostCard.jsx#L17) |
| Callback: con báo lên cha | [PostCard.jsx:197](src/components/PostCard.jsx#L197) → [App.jsx:65](src/App.jsx#L65) |
| **Lifting State Up** | [App.jsx:29](src/App.jsx#L29) → [App.jsx:189](src/App.jsx#L189) → [DauTrang.jsx:94-99](src/components/DauTrang.jsx#L94-L99) → [ThanhTimKiem.jsx:60-61](src/components/ThanhTimKiem.jsx#L60-L61) |
| Controlled input | [KhungBinhLuan.jsx:55-56](src/components/KhungBinhLuan.jsx#L55-L56) |
| Dữ liệu dẫn xuất | [App.jsx:46-50](src/App.jsx#L46-L50) |
| Cập nhật bất biến (immutable) | [App.jsx:65-71](src/App.jsx#L65-L71), [App.jsx:119](src/App.jsx#L119), [App.jsx:131](src/App.jsx#L131) |
| Conditional rendering | [PostCard.jsx:139](src/components/PostCard.jsx#L139), [PostCard.jsx:142](src/components/PostCard.jsx#L142), [App.jsx:208](src/App.jsx#L208) |
| `map()` + `key` | [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38) |
| Custom hook | [useLuuTru.js:10](src/tienIch/useLuuTru.js#L10), [useDongHo.js:8](src/tienIch/useDongHo.js#L8), [useBamRaNgoai.js:10](src/tienIch/useBamRaNgoai.js#L10) |
| localStorage | [useLuuTru.js:13-30](src/tienIch/useLuuTru.js#L13-L30), được dùng ở [App.jsx:23-24](src/App.jsx#L23-L24) |
| Rest / spread props | [App.jsx:174-182](src/App.jsx#L174-L182), [NewsFeed.jsx:23](src/components/NewsFeed.jsx#L23), [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38) |
| Chuyển màn hình bằng state | [App.jsx:36](src/App.jsx#L36), [App.jsx:208-262](src/App.jsx#L208-L262) |
| Bỏ dấu tiếng Việt | [xuLyChuoi.js:10-18](src/tienIch/xuLyChuoi.js#L10-L18) |
| Đăng bài viết | [KhungDangBai.jsx:25-40](src/components/KhungDangBai.jsx#L25-L40) → [App.jsx:74-95](src/App.jsx#L74-L95) |
| Danh sách thành viên | [thanhVien.js:6](src/data/thanhVien.js#L6), [xuLyChuoi.js:50-62](src/tienIch/xuLyChuoi.js#L50-L62) |
| **Hashtag: bấm thì chạy đi đâu** | [NoiDungBaiViet.jsx:24](src/components/NoiDungBaiViet.jsx#L24) → [PostCard.jsx:166](src/components/PostCard.jsx#L166) → [App.jsx:180](src/App.jsx#L180) → [App.jsx:160-165](src/App.jsx#L160-L165) (xem mục "#️⃣ Hashtag" ở Phần 4) |
| Hashtag nổi bật (dữ liệu dẫn xuất) | [App.jsx:51](src/App.jsx#L51) → [hashtag.js:33-49](src/tienIch/hashtag.js#L33-L49) → [RightSidebar.jsx:83-100](src/components/RightSidebar.jsx#L83-L100) |
| **Buổi 7: if / && / ? :** | [Phần 7](#phần-7-buổi-7-conditional-rendering): [DanhSachBaiViet.jsx:11-13](src/components/DanhSachBaiViet.jsx#L11-L13), [App.jsx:225-229](src/App.jsx#L225-L229), [PostCard.jsx:169-173](src/components/PostCard.jsx#L169-L173) |
| Thầy bảo "xóa dòng này, code trường hợp khác" | [Phần 6](#phần-6-thầy-bảo-xóa-dòng-này-code-trường-hợp-khác) |

---

## Phần 1. Bức tranh tổng thể

Hãy tưởng tượng ứng dụng như **một cái cây**. `App` ([App.jsx:20](src/App.jsx#L20)) là gốc cây, các component khác là cành và lá:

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
| `useState` | Tạo một "ô nhớ" cho component. Khi giá trị đổi, React tự vẽ lại giao diện. | [App.jsx:26-36](src/App.jsx#L26-L36), [PostCard.jsx:19-21](src/components/PostCard.jsx#L19-L21), [KhungBinhLuan.jsx:12](src/components/KhungBinhLuan.jsx#L12), [DauTrang.jsx:33-34](src/components/DauTrang.jsx#L33-L34) |
| `useEffect` | Chạy code **sau khi** giao diện hiện ra, để đồng bộ với thứ **nằm ngoài React**. | [App.jsx:54](src/App.jsx#L54), [App.jsx:59](src/App.jsx#L59), [NewsFeed.jsx:25](src/components/NewsFeed.jsx#L25), [useLuuTru.js:24](src/tienIch/useLuuTru.js#L24), [useDongHo.js:11](src/tienIch/useDongHo.js#L11), [useBamRaNgoai.js:11](src/tienIch/useBamRaNgoai.js#L11) |
| `useRef` | Tạo một cái "móc" để nắm lấy một thẻ HTML thật trên trang. | [ThanhTimKiem.jsx:18](src/components/ThanhTimKiem.jsx#L18), [DauTrang.jsx:36](src/components/DauTrang.jsx#L36), [MenuTuyChon.jsx:12](src/components/MenuTuyChon.jsx#L12), [App.jsx:42](src/App.jsx#L42) |

Ngoài ra còn những thứ của React có sẵn từ đầu dự án: `createRoot` và `StrictMode` ([main.jsx:1-2](src/main.jsx#L1-L2)), cú pháp JSX, thẻ rỗng `<>...</>` (Fragment), và thuộc tính `key`.

### 2.2. Hàm có sẵn của JavaScript / trình duyệt (không phải React, cũng không phải tự viết)

Những hàm này dùng được ở mọi trang web, kể cả không có React:

- **Hàm của mảng:**
  - `map`: biến mỗi phần tử thành cái khác ([App.jsx:66](src/App.jsx#L66))
  - `filter`: giữ lại phần tử thỏa điều kiện ([App.jsx:131](src/App.jsx#L131))
  - `sort`: sắp xếp ([xuLyBaiViet.js:26](src/tienIch/xuLyBaiViet.js#L26))
  - `find`: tìm 1 phần tử ([TrangCaNhan.jsx:14](src/components/TrangCaNhan.jsx#L14))
  - `reduce`: cộng dồn ([TrangCaNhan.jsx:32](src/components/TrangCaNhan.jsx#L32))
  - `slice`: cắt 1 đoạn ([DauTrang.jsx:40](src/components/DauTrang.jsx#L40))
- **Hàm của chuỗi:** `normalize` ([xuLyChuoi.js:12-13](src/tienIch/xuLyChuoi.js#L12-L13)), `includes`, `replace`, `toLowerCase`, `trim`, `startsWith` ([PostCard.jsx:29](src/components/PostCard.jsx#L29)), `indexOf`
- **Của trình duyệt:**
  - `localStorage`: bộ nhớ lâu dài ([useLuuTru.js:15](src/tienIch/useLuuTru.js#L15), [useLuuTru.js:26](src/tienIch/useLuuTru.js#L26))
  - `setTimeout`: chạy một việc **một lần** sau một khoảng thời gian ([App.jsx:102](src/App.jsx#L102))
  - `focus()` / `scrollIntoView()`: đưa con trỏ vào ô nhập / cuộn tới ô nhập ([App.jsx:103-104](src/App.jsx#L103-L104))
  - `setInterval` / `clearInterval`: hẹn giờ lặp lại ([useDongHo.js:13](src/tienIch/useDongHo.js#L13), [useDongHo.js:16](src/tienIch/useDongHo.js#L16))
  - `addEventListener` / `removeEventListener`: nghe sự kiện ([useBamRaNgoai.js:21](src/tienIch/useBamRaNgoai.js#L21), [useBamRaNgoai.js:24](src/tienIch/useBamRaNgoai.js#L24))
  - `window.confirm`: hộp hỏi OK/Hủy ([PostCard.jsx:56](src/components/PostCard.jsx#L56))
  - `document.title`: tiêu đề tab ([App.jsx:55](src/App.jsx#L55))
- **Khác:** `Date.now()` (giờ hiện tại), `JSON.stringify` / `JSON.parse` (đổi object ↔ chuỗi)

### 2.3. Hàm tự viết (mình đặt tên)

**Component** (tên viết hoa chữ đầu, trả về JSX):

| Component | Dòng khai báo |
|---|---|
| `App` | [App.jsx:20](src/App.jsx#L20) |
| `DauTrang` | [DauTrang.jsx:18](src/components/DauTrang.jsx#L18) |
| `ThanhTimKiem` | [ThanhTimKiem.jsx:13](src/components/ThanhTimKiem.jsx#L13) |
| `ToSangTuKhoa` | [ToSangTuKhoa.jsx:8](src/components/ToSangTuKhoa.jsx#L8) |
| `KhungDangBai` | [KhungDangBai.jsx:15](src/components/KhungDangBai.jsx#L15) |
| `NewsFeed` | [NewsFeed.jsx:11](src/components/NewsFeed.jsx#L11) |
| `DanhSachBaiViet` | [DanhSachBaiViet.jsx:9](src/components/DanhSachBaiViet.jsx#L9) |
| `PostCard` | [PostCard.jsx:17](src/components/PostCard.jsx#L17) |
| `NoiDungBaiViet` | [NoiDungBaiViet.jsx:11](src/components/NoiDungBaiViet.jsx#L11) |
| `KhungBinhLuan` | [KhungBinhLuan.jsx:10](src/components/KhungBinhLuan.jsx#L10) |
| `MenuTuyChon` | [MenuTuyChon.jsx:8](src/components/MenuTuyChon.jsx#L8) |
| `TrangThanhVien` | [TrangThanhVien.jsx:8](src/components/TrangThanhVien.jsx#L8) |
| `TrangCaNhan` | [TrangCaNhan.jsx:10](src/components/TrangCaNhan.jsx#L10) |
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
| `sapXepBaiViet` | Sắp xếp mới nhất / nhiều thích / nhiều bình luận | [xuLyBaiViet.js:22](src/tienIch/xuLyBaiViet.js#L22) |
| `locTheoBoLoc` | Lọc Tất cả / Đã thích / Bài của tôi | [xuLyBaiViet.js:36](src/tienIch/xuLyBaiViet.js#L36) |
| `locTheoChuDe` | Lọc theo chủ đề (Học tập / Công nghệ / Chia sẻ) | [xuLyBaiViet.js:51](src/tienIch/xuLyBaiViet.js#L51) |
| `truocDay` | Tạo mốc thời gian "x giờ trước" cho dữ liệu mẫu | [thoiGian.js:13](src/tienIch/thoiGian.js#L13) |
| `thoiGianTuongDoi` | Đổi mốc thời gian thành "5 phút trước" | [thoiGian.js:18](src/tienIch/thoiGian.js#L18) |
| `thoiGianDayDu` | Ngày giờ đầy đủ (hiện khi rê chuột) | [thoiGian.js:31](src/tienIch/thoiGian.js#L31) |
| `layHashtag` | "Học #React và #props" → `["#react", "#props"]` | [hashtag.js:26](src/tienIch/hashtag.js#L26) |
| `demHashtag` | Đếm mỗi hashtag có trong bao nhiêu bài, lấy top 5 | [hashtag.js:33](src/tienIch/hashtag.js#L33) |

**Hàm xử lý sự kiện** (viết bên trong component):

| Hàm | Làm gì | Dòng |
|---|---|---|
| `handleLike` | Thích / bỏ thích | [App.jsx:65](src/App.jsx#L65) |
| `xuLyBinhLuan` | Thêm bình luận | [App.jsx:108](src/App.jsx#L108) |
| `xuLySuaBaiViet` | Lưu nội dung đã sửa | [App.jsx:124](src/App.jsx#L124) |
| `xuLyXoaBaiViet` | Xóa bài | [App.jsx:130](src/App.jsx#L130) |
| `khoiPhucDuLieuMau` | Về dữ liệu ban đầu | [App.jsx:134](src/App.jsx#L134) |
| `chuyenManHinh` | Đổi màn hình | [App.jsx:140](src/App.jsx#L140) |
| `moTrangCaNhan` | Mở trang cá nhân | [App.jsx:145](src/App.jsx#L145) |
| `xuLyDoiTuKhoa` | Khi gõ tìm kiếm | [App.jsx:149](src/App.jsx#L149) |
| `xuLyDangBai` | Thêm bài viết mới vào đầu danh sách | [App.jsx:74](src/App.jsx#L74) |
| `moKhungDangBai` | Bấm "✏️ Đăng bài" ở menu trái: về bảng tin, đưa con trỏ vào ô nhập | [App.jsx:98](src/App.jsx#L98) |
| `xuLyBamHashtag` | Bấm 1 hashtag: lọc bảng tin theo hashtag đó | [App.jsx:160](src/App.jsx#L160) |
| `xoaBoLoc` | Đưa chủ đề và nút lọc về "Tất cả" | [App.jsx:168](src/App.jsx#L168) |
| `xuLyNhap` | Gõ vào ô đăng bài, đồng thời xóa lỗi | [KhungDangBai.jsx:37](src/components/KhungDangBai.jsx#L37) |
| `xuLyGui` (Footer) | Gửi góp ý, có validation | [Footer.jsx:14](src/components/Footer.jsx#L14) |
| `batDauSua` / `luuChinhSua` / `xoaBaiViet` | Sửa, xóa trong thẻ bài viết | [PostCard.jsx:42](src/components/PostCard.jsx#L42) / [47](src/components/PostCard.jsx#L47) / [55](src/components/PostCard.jsx#L55) |
| `xuLyGui` | Gửi bình luận | [KhungBinhLuan.jsx:16](src/components/KhungBinhLuan.jsx#L16) |
| `xuLyDang`, `xuLyBanPhim` | Đăng bài (bấm nút hoặc Ctrl + Enter) | [KhungDangBai.jsx:25](src/components/KhungDangBai.jsx#L25), [KhungDangBai.jsx:43](src/components/KhungDangBai.jsx#L43) |
| `xuLyNhap`, `chonNguoiDung`, `xoaTuKhoa`, `xuLyBanPhim` | Ô tìm kiếm | [ThanhTimKiem.jsx:25-50](src/components/ThanhTimKiem.jsx#L25-L50) |
| `batTatMenu`, `chonMuc` | Mở/đóng menu header | [DauTrang.jsx:43-54](src/components/DauTrang.jsx#L43-L54) |

### 2.4. Mẹo nhận biết qua cách đặt tên

- Tên bắt đầu bằng **`set`** (`setPosts`, `setTuKhoaTimKiem`) → hàm cập nhật state do `useState` trả về, **của React**.
- Tên bắt đầu bằng **`use`** → hook. Nếu import từ `"react"` thì là của React; nếu import từ `./tienIch/` thì là **tự viết** (xem [App.jsx:17-18](src/App.jsx#L17-L18)).
- Tên bắt đầu bằng **`on...` hoặc `khi...`** (`onLike`, `khiDoiTuKhoa`) → **props dạng hàm (callback)** do cha truyền xuống.
- Tên bắt đầu bằng **`xuLy...`** hoặc **`handle...`** → **hàm xử lý sự kiện tự viết**.

> 💡 **Lưu ý:** một số tên cũ từ các buổi trước vẫn để tiếng Anh (`posts`, `handleLike`, `onLike`, `showFeed`) vì câu hỏi ôn tập buổi 5 trong `RightSidebar.jsx` đang trích dẫn đúng những tên này. Code viết mới đều đặt tên tiếng Việt.

---

## Phần 3. Các khái niệm React (giải thích bằng lời)

### 3.1. Component

Component là **một hàm JavaScript trả về giao diện (JSX)**. Mỗi component giống một miếng Lego: viết một lần, dùng nhiều chỗ. Ví dụ `PostCard` được dùng ở cả bảng tin ([DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38)) lẫn trang cá nhân ([TrangCaNhan.jsx:82](src/components/TrangCaNhan.jsx#L82)) mà không phải viết lại. Tên component **bắt buộc viết hoa chữ cái đầu**, để React phân biệt với thẻ HTML thường như `<div>`.

### 3.2. Props: dữ liệu cha truyền cho con

Props giống **tham số của hàm**:

- **Cha truyền:** [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38): `<PostCard key={post.id} post={post} tuKhoa={tuKhoa} ... />`
- **Con nhận:** [PostCard.jsx:17](src/components/PostCard.jsx#L17): `function PostCard({ post, tuKhoa = "", bayGio, onLike, ... })`

Có hai điều cần nhớ:

1. **Props là chỉ đọc.** Con không được sửa props. Muốn đổi thì phải nhờ cha.
2. **Props có thể là hàm.** Khi cha truyền một hàm xuống (gọi là **callback**), con có thể gọi hàm đó để "báo cáo" lên cha.

📍 *Theo dấu đường đi của `onLike`:*
1. [App.jsx:65](src/App.jsx#L65): `App` viết hàm `handleLike`.
2. [App.jsx:175](src/App.jsx#L175): gói vào `hanhDongBaiViet` với tên `onLike`.
3. [App.jsx:244](src/App.jsx#L244): truyền xuống `NewsFeed`.
4. [NewsFeed.jsx:102](src/components/NewsFeed.jsx#L102) chuyển tiếp xuống `DanhSachBaiViet`, rồi [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38) chuyển tiếp xuống `PostCard`.
5. [PostCard.jsx:197](src/components/PostCard.jsx#L197): `PostCard` gọi `onClick={() => onLike(post.id)}`, và hàm `handleLike` ở `App` chạy.

### 3.3. State: bộ nhớ của component

State là **dữ liệu có thể thay đổi theo thời gian**, và mỗi lần thay đổi thì giao diện tự cập nhật theo. Ta tạo state bằng `useState`, ví dụ [App.jsx:29](src/App.jsx#L29):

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
1. [App.jsx:29](src/App.jsx#L29): state đặt ở `App`.
2. [App.jsx:188-189](src/App.jsx#L188-L189): truyền giá trị và hàm `xuLyDoiTuKhoa` xuống `DauTrang`.
3. [DauTrang.jsx:94-99](src/components/DauTrang.jsx#L94-L99): `DauTrang` chuyển tiếp xuống `ThanhTimKiem`.
4. [ThanhTimKiem.jsx:60-61](src/components/ThanhTimKiem.jsx#L60-L61): ô nhập dùng `value={tuKhoa}` và `onChange={xuLyNhap}`.
5. [ThanhTimKiem.jsx:26](src/components/ThanhTimKiem.jsx#L26): khi gõ, gọi `khiDoiTuKhoa(...)` để báo ngược lên `App`.
6. [App.jsx:149-156](src/App.jsx#L149-L156): `App` cập nhật state.
7. [App.jsx:47](src/App.jsx#L47): `App` lọc lại bài viết → [App.jsx:232-234](src/App.jsx#L232-L234) truyền kết quả xuống `NewsFeed`.

**Ví dụ thứ hai:** state `posts` ([App.jsx:23](src/App.jsx#L23)) nằm ở `App`, vì rất nhiều nơi cần đến nó: bảng tin, trang cá nhân, trang thành viên, thông báo, gợi ý tìm kiếm. Mọi thay đổi (thích, bình luận, sửa, xóa) đều đi qua các hàm ở [App.jsx:65-138](src/App.jsx#L65-L138).

### 3.5. Đặt state ở đâu? State chung và state cục bộ

Quy tắc: **đặt state ở chỗ thấp nhất mà mọi nơi cần nó đều với tới được.**

- Dữ liệu **nhiều nơi cần** → đặt ở cha chung `App` ([App.jsx:23-36](src/App.jsx#L23-L36)). Ví dụ: `posts`, `tuKhoaTimKiem`, `manHinh`, `cheDoToi`.
- Dữ liệu **chỉ một component cần** → để ngay trong component đó (state cục bộ):
  - [PostCard.jsx:19-21](src/components/PostCard.jsx#L19-L21): `dangSua`, `dangMoBinhLuan`. Mở bình luận ở bài này không ảnh hưởng bài khác.
  - [KhungBinhLuan.jsx:12](src/components/KhungBinhLuan.jsx#L12): `noiDungMoi`, chữ đang gõ dở, chưa gửi.
  - [ThanhTimKiem.jsx:15](src/components/ThanhTimKiem.jsx#L15): `dangMoGoiY`. [MenuTuyChon.jsx:9](src/components/MenuTuyChon.jsx#L9): `dangMo`.
  - [KhungDangBai.jsx:16](src/components/KhungDangBai.jsx#L16): `noiDung`, chữ đang gõ trong khung đăng bài, chưa đăng.

Mỗi `PostCard` có **bộ state riêng của nó**, nên 7 bài viết là 7 bộ `dangSua` độc lập với nhau.

### 3.6. Controlled Input: ô nhập do React kiểm soát

Ô nhập được gọi là "controlled" khi giá trị của nó **lấy từ state**, và mỗi lần gõ thì **cập nhật state**. Ví dụ [KhungBinhLuan.jsx:55-56](src/components/KhungBinhLuan.jsx#L55-L56):

```jsx
value={noiDungMoi}
onChange={(suKien) => setNoiDungMoi(suKien.target.value)}
```

Nhờ vậy state luôn là "nguồn sự thật duy nhất": muốn xóa trắng ô nhập chỉ cần `setNoiDungMoi("")` ([KhungBinhLuan.jsx:20](src/components/KhungBinhLuan.jsx#L20)).

Các ô nhập khác dùng cùng kiểu này:
- Ô tìm kiếm: [ThanhTimKiem.jsx:60-61](src/components/ThanhTimKiem.jsx#L60-L61)
- Ô sửa bài: [PostCard.jsx:145-146](src/components/PostCard.jsx#L145-L146)
- Ô chọn sắp xếp: [NewsFeed.jsx:54-55](src/components/NewsFeed.jsx#L54-L55)

### 3.7. Derived Data: dữ liệu dẫn xuất (tính ra, không cần lưu) ⭐

Xem [App.jsx:46-50](src/App.jsx#L46-L50):

```js
const baiVietSauTimKiem = locBaiViet(posts, tuKhoaTimKiem);
const baiVietSauLoc = locTheoBoLoc(baiVietSauTimKiem, boLoc, ...);
const baiVietHienThi = sapXepBaiViet(baiVietSauLoc, kieuSapXep);
```

Danh sách bài viết hiển thị **không phải là state**. Nó được **tính ra từ các state có sẵn** mỗi lần render.

**Tại sao không lưu thành state riêng?** Nếu lưu thì có hai bản dữ liệu, và phải tự giữ cho chúng khớp nhau. Lỡ quên là lỗi: ví dụ bấm Thích xong mà danh sách đã lọc vẫn hiện số like cũ. Tính trực tiếp thì luôn đúng.

> **Quy tắc:** cái gì tính được từ state hoặc props có sẵn thì **không cần** tạo state, và **không cần** `useEffect`.

Những chỗ khác cũng dùng kiểu này:
- `danhSachNguoiDung`: [App.jsx:46](src/App.jsx#L46)
- `danhSachThongBao`: [DauTrang.jsx:40](src/components/DauTrang.jsx#L40)
- `laBaiCuaToi`: [PostCard.jsx:25](src/components/PostCard.jsx#L25)
- `danhSachGoiY`: [ThanhTimKiem.jsx:22](src/components/ThanhTimKiem.jsx#L22)

### 3.8. Cập nhật state bất biến (immutable): không sửa trực tiếp

React so sánh **object cũ với object mới** để biết có gì thay đổi. Nếu sửa thẳng vào object cũ (`post.likes++`) thì object vẫn là object cũ, React tưởng không có gì đổi nên không vẽ lại.

Vì vậy luôn **tạo bản sao mới**:

| Việc cần làm | Cách viết | Dòng |
|---|---|---|
| Sửa 1 bài (thích) | `prev.map(post => post.id === id ? { ...post, daThich: ..., likes: ... } : post)` | [App.jsx:66-70](src/App.jsx#L66-L70) |
| Thêm bình luận | `{ ...post, binhLuan: [...post.binhLuan, binhLuanMoi] }` | [App.jsx:119](src/App.jsx#L119) |
| Sửa nội dung | `{ ...post, content: noiDungMoi, daChinhSua: true }` | [App.jsx:126](src/App.jsx#L126) |
| Xóa 1 bài | `prev.filter(post => post.id !== id)` | [App.jsx:131](src/App.jsx#L131) |
| Sắp xếp | `[...danhSach].sort(...)`, vì `sort()` sửa luôn mảng gốc nên phải sao chép trước | [xuLyBaiViet.js:23](src/tienIch/xuLyBaiViet.js#L23) |

Dấu `...` (spread) nghĩa là "chép hết các thuộc tính cũ sang, rồi ghi đè phần thay đổi".

**`setPosts(prev => ...)` là gì?** Đây là cách cập nhật dựa trên **giá trị mới nhất** của state (functional update). Nó an toàn khi giá trị mới phụ thuộc vào giá trị cũ.

### 3.9. Conditional Rendering: hiển thị có điều kiện

Có ba cách viết (Buổi 7 học đủ cả ba, xem thêm [Phần 7](#phần-7-buổi-7-conditional-rendering)):

- `if (...) return ...` **trước** `return` chính: trường hợp đặc biệt thì trả về sớm, không chạy phần dưới.
  - [DanhSachBaiViet.jsx:11-13](src/components/DanhSachBaiViet.jsx#L11-L13): chưa có bài nào thì return câu thông báo.

- `{dieuKien && <ThanhPhan />}`: đúng thì hiện, sai thì thôi.
  - [PostCard.jsx:139](src/components/PostCard.jsx#L139): `{laBaiCuaToi && <MenuTuyChon />}`, chỉ bài của mình mới có nút "⋯".
  - [PostCard.jsx:205](src/components/PostCard.jsx#L205): `{dangMoBinhLuan && <KhungBinhLuan />}`.
- `{dieuKien ? <A /> : <B />}`: chọn một trong hai.
  - [PostCard.jsx:142](src/components/PostCard.jsx#L142): đang sửa thì hiện ô sửa, không thì hiện nội dung bài.
  - [PostCard.jsx:196](src/components/PostCard.jsx#L196): đổi class nút Thích theo `post.daThich`.

Chuyển màn hình cũng là conditional rendering: [App.jsx:208](src/App.jsx#L208), [App.jsx:250](src/App.jsx#L250), [App.jsx:254](src/App.jsx#L254).

### 3.10. Danh sách và `key`

Dùng `map()` để biến mảng dữ liệu thành mảng giao diện. Mỗi phần tử cần một `key` **duy nhất và ổn định** (thường là `id`), để khi thêm, xóa hay sắp xếp, React biết thẻ nào ứng với dữ liệu nào. Ví dụ [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38): `key={post.id}`.

Khi đổi sắp xếp sang "Nhiều lượt thích", các `PostCard` đổi chỗ nhưng mỗi thẻ vẫn giữ đúng state riêng (đang mở bình luận...) nhờ `key={post.id}`. Nếu dùng chỉ số (index) làm key thì state sẽ bị gán nhầm sang bài khác.

Các chỗ khác có `key`: [KhungBinhLuan.jsx:33](src/components/KhungBinhLuan.jsx#L33), [ThanhTimKiem.jsx:87](src/components/ThanhTimKiem.jsx#L87), [TrangThanhVien.jsx:25](src/components/TrangThanhVien.jsx#L25).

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
| [App.jsx:54-56](src/App.jsx#L54-L56) | Tiêu đề tab trình duyệt (`document.title`) |
| [App.jsx:59-61](src/App.jsx#L59-L61) | Thuộc tính `data-giao-dien` trên thẻ `<html>` (để CSS đổi sáng/tối) |
| [useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30) | `localStorage`: state đổi thì ghi lại |
| [useDongHo.js:11-17](src/tienIch/useDongHo.js#L11-L17) | Hẹn giờ `setInterval`. Cleanup bằng `clearInterval` ở dòng 16 |
| [useBamRaNgoai.js:11-25](src/tienIch/useBamRaNgoai.js#L11-L25) | Sự kiện bấm chuột trên `document`. Cleanup bằng `removeEventListener` ở dòng 24 |
| [NewsFeed.jsx:25-28](src/components/NewsFeed.jsx#L25-L28) | In log setup/cleanup để quan sát mount/unmount (bài buổi 5) |

**Các chỗ dự án KHÔNG dùng `useEffect` (cũng là đúng):**
- **Lọc, sắp xếp bài viết** → tính trực tiếp khi render ([App.jsx:46-50](src/App.jsx#L46-L50)).
- **Bấm Thích, gửi bình luận, chuyển màn hình** → xử lý ngay trong hàm `onClick` / `onSubmit` ([App.jsx:65-156](src/App.jsx#L65-L156)).

**Tại sao phải có cleanup?** Nếu không gỡ hẹn giờ hay gỡ sự kiện khi component biến mất, chúng vẫn chạy ngầm mãi: tốn bộ nhớ và có thể gây lỗi.

### 3.12. `useRef`: móc vào thẻ HTML thật

Xem [ThanhTimKiem.jsx:18](src/components/ThanhTimKiem.jsx#L18): `const khungTimKiem = useRef(null)`, rồi gắn vào thẻ bằng `ref={khungTimKiem}`. Sau đó `khungTimKiem.current` chính là thẻ `<div>` thật trên trang.

Dự án dùng nó để kiểm tra "chỗ vừa bấm có nằm **bên trong** khung không" ([useBamRaNgoai.js:15](src/tienIch/useBamRaNgoai.js#L15): `phanTu.contains(suKien.target)`). Nếu không thì đóng menu.

Khác với state, thay đổi `ref.current` **không** làm giao diện vẽ lại.

**Ví dụ thứ hai: ref truyền qua props.** `App` tạo ref ở [App.jsx:42](src/App.jsx#L42) rồi truyền xuống `KhungDangBai` với tên `thamChieuONhap` ([App.jsx:228](src/App.jsx#L228)). `KhungDangBai` gắn nó vào ô nhập ở [KhungDangBai.jsx:59](src/components/KhungDangBai.jsx#L59). Nhờ vậy khi bấm "✏️ Đăng bài" ở menu trái, `App` gọi được `oNhapDangBai.current.focus()` để đưa con trỏ chuột vào ô nhập ([App.jsx:103](src/App.jsx#L103)).

### 3.13. Custom Hook: tự đóng gói logic để dùng lại

Khi một đoạn logic có dùng hook (useState, useEffect...) được lặp lại ở nhiều nơi, ta gom nó thành **một hàm tên bắt đầu bằng `use`**. Ví dụ:

- `useBamRaNgoai` được dùng lại ở **3 chỗ**:
  - Ô gợi ý tìm kiếm: [ThanhTimKiem.jsx:19](src/components/ThanhTimKiem.jsx#L19)
  - Menu header: [DauTrang.jsx:37](src/components/DauTrang.jsx#L37)
  - Menu "⋯": [MenuTuyChon.jsx:13](src/components/MenuTuyChon.jsx#L13)
- `useLuuTru` được dùng **2 lần**: [App.jsx:23](src/App.jsx#L23) cho `posts` và [App.jsx:24](src/App.jsx#L24) cho `cheDoToi`.
- `useDongHo` được dùng ở [App.jsx:39](src/App.jsx#L39).

Tên bắt buộc bắt đầu bằng `use` để React (và ESLint) biết đây là hook, và kiểm tra luật của hook (chỉ gọi ở cấp cao nhất của component, không gọi trong `if` hay vòng lặp).

### 3.14. Lazy initializer: giá trị ban đầu tính một lần

Xem [useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20): `useState(() => { ...đọc localStorage... })`. Khi truyền **một hàm** vào `useState`, React chỉ chạy hàm đó **ở lần render đầu tiên**. Nhờ vậy không phải đọc localStorage lại mỗi lần render.

### 3.15. Rest / Spread props: gom và chuyển tiếp props

Có ba bước:

1. [App.jsx:174-182](src/App.jsx#L174-L182): `App` gom các props mà mọi `PostCard` đều cần vào một object `hanhDongBaiViet`.
2. [App.jsx:244](src/App.jsx#L244): rải ra bằng `{...hanhDongBaiViet}` (spread), tức là biến object thành từng props riêng.
3. [NewsFeed.jsx:23](src/components/NewsFeed.jsx#L23): `...hanhDongBaiViet` (rest), tức là "gom tất cả props còn lại vào một object". Sau đó [NewsFeed.jsx:102](src/components/NewsFeed.jsx#L102) chuyển tiếp xuống `DanhSachBaiViet`, và [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38) chuyển tiếp xuống `PostCard`.

Cách này giúp không phải viết lại 6 props ở mỗi tầng. `TrangCaNhan` cũng làm y như vậy ([TrangCaNhan.jsx:10](src/components/TrangCaNhan.jsx#L10), [TrangCaNhan.jsx:82](src/components/TrangCaNhan.jsx#L82)).

> Truyền props qua nhiều tầng như vậy gọi là **prop drilling**. Khi dự án lớn hơn có thể thay bằng **React Context**. Dự án này chưa cần.

---

## Phần 4. Từng chức năng chạy như thế nào

### 🔍 Tìm kiếm (phần 2)
1. Người dùng gõ vào ô → [ThanhTimKiem.jsx:25-28](src/components/ThanhTimKiem.jsx#L25-L28) gọi `khiDoiTuKhoa(chữ vừa gõ)`.
2. Hàm đó chính là `xuLyDoiTuKhoa` của `App` ([App.jsx:149-156](src/App.jsx#L149-L156)) → `setTuKhoaTimKiem(...)`, đồng thời chuyển về bảng tin và hiện bảng tin nếu đang ẩn.
3. `App` render lại → `locBaiViet(posts, tuKhoaTimKiem)` ([App.jsx:47](src/App.jsx#L47)) tính ra danh sách mới → truyền xuống `NewsFeed`.
4. `locBaiViet` ([xuLyChuoi.js:24-44](src/tienIch/xuLyChuoi.js#L24-L44)) gọi `boDauTiengViet` ([xuLyChuoi.js:10-18](src/tienIch/xuLyChuoi.js#L10-L18)) để tìm không cần gõ dấu. `normalize("NFD")` tách "ọ" thành "o" + dấu, rồi xóa phần dấu; "đ" đổi riêng thành "d".
5. Gõ bắt đầu bằng `@` thì chỉ tìm theo username ([xuLyChuoi.js:31-35](src/tienIch/xuLyChuoi.js#L31-L35)).
6. `ToSangTuKhoa` ([ToSangTuKhoa.jsx:8-42](src/components/ToSangTuKhoa.jsx#L8-L42)) tìm vị trí từ khóa trong bản không dấu, rồi bọc đúng đoạn đó của bản gốc trong thẻ `<mark>` (tô vàng) ở dòng 31.
7. Ô gợi ý hiện tối đa 5 người dùng ([xuLyChuoi.js:65](src/tienIch/xuLyChuoi.js#L65)). Bấm vào một người → [ThanhTimKiem.jsx:30-34](src/components/ThanhTimKiem.jsx#L30-L34) mở trang cá nhân người đó.

### 📌 Header (phần 1)
- Thanh công cụ dùng CSS `position: sticky; top: 0` ([index.css:756-757](src/index.css#L756-L757)) nên dính trên cùng khi cuộn.
- Thông báo và menu tài khoản dùng **một state** `menuDangMo` ([DauTrang.jsx:33](src/components/DauTrang.jsx#L33)) nhận giá trị `null`, `"thongBao"` hoặc `"taiKhoan"`, thay vì hai biến true/false. Nhờ vậy chắc chắn chỉ một menu mở tại một thời điểm. Hàm bật/tắt ở [DauTrang.jsx:43-48](src/components/DauTrang.jsx#L43-L48).
- Bấm ra ngoài thì đóng menu nhờ `useBamRaNgoai` ([DauTrang.jsx:37](src/components/DauTrang.jsx#L37)).

### 👍 Thích dạng bật / tắt
Mỗi bài có thêm trường `daThich` ([posts.js:18](src/data/posts.js#L18)). Hàm `handleLike` ([App.jsx:65-71](src/App.jsx#L65-L71)) đảo ngược nó (`!post.daThich`): đang thích thì trừ 1 like, chưa thích thì cộng 1. Nút đổi chữ và đổi màu dựa vào `post.daThich` ([PostCard.jsx:194-201](src/components/PostCard.jsx#L194-L201)).

### 💬 Bình luận
1. Bấm "💬 Bình luận" để mở hoặc đóng ([PostCard.jsx:187](src/components/PostCard.jsx#L187)).
2. Gõ chữ: `KhungBinhLuan` giữ chữ đang gõ trong state `noiDungMoi` ([KhungBinhLuan.jsx:12](src/components/KhungBinhLuan.jsx#L12)).
3. Khi gửi, `preventDefault()` chặn form tải lại trang ([KhungBinhLuan.jsx:17](src/components/KhungBinhLuan.jsx#L17)), rồi gọi `khiGuiBinhLuan(...)`.
4. Callback đi ngược lên:
   - [KhungBinhLuan.jsx:19](src/components/KhungBinhLuan.jsx#L19): `KhungBinhLuan` gọi callback.
   - [PostCard.jsx:209](src/components/PostCard.jsx#L209): `PostCard` gắn thêm `post.id`.
   - [App.jsx:108-122](src/App.jsx#L108-L122): `App.xuLyBinhLuan` tạo bình luận mới và thêm vào mảng `binhLuan` (bản sao mới).

### ✏️ Sửa / 🗑️ Xóa bài của mình
- Kiểm tra bài của mình: [PostCard.jsx:25](src/components/PostCard.jsx#L25). Chỉ khi đúng mới hiện nút "⋯" ([PostCard.jsx:139](src/components/PostCard.jsx#L139)).
- **Sửa:**
  1. [PostCard.jsx:42-45](src/components/PostCard.jsx#L42-L45): bật chế độ sửa.
  2. [PostCard.jsx:142-161](src/components/PostCard.jsx#L142-L161): hiện ô sửa.
  3. [PostCard.jsx:47-53](src/components/PostCard.jsx#L47-L53): lưu, gọi `onSua`.
  4. [App.jsx:124-128](src/App.jsx#L124-L128): `App` cập nhật nội dung và gắn `daChinhSua: true`, nên bài hiện chữ "Đã chỉnh sửa" ([PostCard.jsx:129](src/components/PostCard.jsx#L129)).
- **Xóa:** [PostCard.jsx:55-59](src/components/PostCard.jsx#L55-L59) hỏi `window.confirm` trước, rồi gọi `onXoa(id)` → [App.jsx:130-132](src/App.jsx#L130-L132) dùng `filter` bỏ bài đó.

### 🕒 Thời gian "5 phút trước"
- Mỗi bài lưu `thoiGianDang` dạng số mili giây ([posts.js:126](src/data/posts.js#L126)).
- `thoiGianTuongDoi` ([thoiGian.js:18-28](src/tienIch/thoiGian.js#L18-L28)) lấy giờ hiện tại trừ đi giờ đăng → "Vừa xong", "x phút trước", "x giờ trước", "Hôm qua"...
- `useDongHo` ([useDongHo.js:8-20](src/tienIch/useDongHo.js#L8-L20)) cập nhật `bayGio` mỗi 60 giây → `App` render lại → chữ tự đổi mà không cần F5.
- Hiển thị ở [PostCard.jsx:96-98](src/components/PostCard.jsx#L96-L98). Rê chuột vào để xem ngày giờ đầy đủ (thuộc tính `title`).

### ✏️ Đăng bài viết
1. **Gõ nội dung:** `KhungDangBai` giữ chữ đang gõ trong state cục bộ `noiDung` ([KhungDangBai.jsx:16](src/components/KhungDangBai.jsx#L16)). Ô nhập là controlled input ([KhungDangBai.jsx:60-61](src/components/KhungDangBai.jsx#L60-L61)). Có bộ đếm ký tự tối đa 500 ký tự.
2. **Validation (ô trống thì báo lỗi):** `coTheDang` là dữ liệu dẫn xuất ([KhungDangBai.jsx:22](src/components/KhungDangBai.jsx#L22)). Bấm Đăng khi ô trống thì [KhungDangBai.jsx:28-31](src/components/KhungDangBai.jsx#L28-L31) gọi `setLoi("⚠️ Vui lòng nhập...")` rồi `return` (dừng, không đăng). Dòng lỗi chỉ hiện khi có lỗi: `{loi && <p>...}` ([KhungDangBai.jsx:71](src/components/KhungDangBai.jsx#L71)). Gõ lại thì `xuLyNhap` xóa lỗi ([KhungDangBai.jsx:37-40](src/components/KhungDangBai.jsx#L37-L40)).
3. **Bấm "📤 Đăng bài" hoặc Ctrl + Enter:** `xuLyDang` ([KhungDangBai.jsx:25-35](src/components/KhungDangBai.jsx#L25-L35)) chặn form tải lại trang, gọi callback `khiDangBai(noiDung, chuDe)` báo lên App (kèm chủ đề chọn ở [KhungDangBai.jsx:77-86](src/components/KhungDangBai.jsx#L77-L86)), rồi xóa trắng ô nhập.
4. **App tạo bài viết mới** trong `xuLyDangBai` ([App.jsx:74-95](src/App.jsx#L74-L95)):
   - Lấy tên, tên đăng nhập, ảnh từ `nguoiDungHienTai`.
   - `id` và `thoiGianDang` dùng `Date.now()` (số mili giây hiện tại, không bao giờ trùng).
   - `likes: 0`, `daThich: false`, `binhLuan: []`.
5. **Thêm vào đầu danh sách** bằng mảng mới: `setPosts(prev => [baiVietMoi, ...prev])` ([App.jsx:87](src/App.jsx#L87)). Đây là cập nhật bất biến: không dùng `push` vì `push` sửa mảng cũ.
6. **Bỏ tìm kiếm và bộ lọc** ([App.jsx:90-94](src/App.jsx#L90-L94)) để chắc chắn thấy ngay bài vừa đăng ở đầu bảng tin.
7. Bài mới **tự lưu vào localStorage** (nhờ `useLuuTru`), có nút "⋯" để sửa/xóa vì là bài của mình, và thời gian hiện "Vừa xong".

**Nút "✏️ Đăng bài" ở menu trái** ([LeftSidebar.jsx:43](src/components/LeftSidebar.jsx#L43)) gọi `moKhungDangBai` ([App.jsx:98-106](src/App.jsx#L98-L106)): chuyển về màn hình bảng tin, rồi dùng `setTimeout` đợi React vẽ xong khung đăng bài mới đưa con trỏ vào ô nhập.

### #️⃣ Hashtag: luồng đi từ A đến Z

**Chức năng:** trong bài viết có `#react` thì chữ đó tự thành màu xanh và bấm được. Bấm vào thì bảng tin chỉ còn các bài có `#react`. Bên phải có ô "🔥 Hashtag nổi bật" xếp hạng 5 hashtag có nhiều bài nhất, và bấm vào đó cũng lọc như vậy.

**Ý tưởng chính:** bấm hashtag **coi như gõ "#react" vào ô tìm kiếm**. Vì vậy mình **tái sử dụng** toàn bộ chức năng tìm kiếm đã có, không phải viết thêm bộ lọc mới.

#### Bản đồ file: hashtag nằm ở đâu, file nào chứa gì

| Thứ tự | File | Chứa gì | Dòng |
|---|---|---|---|
| 1. Dữ liệu | `data/posts.js` | Hashtag chỉ là **chữ** trong `content`, không có trường riêng | [posts.js:15](src/data/posts.js#L15), [36](src/data/posts.js#L36), [65](src/data/posts.js#L65), [77](src/data/posts.js#L77), [99](src/data/posts.js#L99), [113](src/data/posts.js#L113), [128](src/data/posts.js#L128) |
| 2. Công cụ (hàm thuần) | `tienIch/hashtag.js` | Regex nhận ra hashtag, `layHashtag`, `demHashtag` | [hashtag.js:16-49](src/tienIch/hashtag.js#L16-L49) |
| 3. Nơi giữ state + hàm xử lý | `App.jsx` | Import `demHashtag`, tính `hashtagNoiBat`, hàm `xuLyBamHashtag`, truyền props | [App.jsx:16](src/App.jsx#L16), [51](src/App.jsx#L51), [160-165](src/App.jsx#L160-L165), [180](src/App.jsx#L180), [265-267](src/App.jsx#L265-L267) |
| 4. Trạm trung chuyển | `NewsFeed.jsx`, `DanhSachBaiViet.jsx` | Không xử lý gì, chỉ chuyển `onBamHashtag` xuống bằng `...hanhDongBaiViet` | [NewsFeed.jsx:23](src/components/NewsFeed.jsx#L23), [102](src/components/NewsFeed.jsx#L102), [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38) |
| 5. Thẻ bài viết | `PostCard.jsx` | Nhận `onBamHashtag`, đưa tiếp cho `NoiDungBaiViet` | [PostCard.jsx:17](src/components/PostCard.jsx#L17), [163-167](src/components/PostCard.jsx#L163-L167) |
| 6. Biến chữ thành nút | `NoiDungBaiViet.jsx` | `split` tách hashtag, vẽ `<button>`, `onClick` gọi callback | [NoiDungBaiViet.jsx:14-31](src/components/NoiDungBaiViet.jsx#L14-L31) |
| 7. Ô xếp hạng | `RightSidebar.jsx` | Vẽ top 5, tô màu cái đang chọn, bấm thì gọi callback | [RightSidebar.jsx:75-102](src/components/RightSidebar.jsx#L75-L102) |
| 8. Lọc bài (dùng lại) | `tienIch/xuLyChuoi.js` | `locBaiViet` tìm "#react" trong `content`, không viết riêng cho hashtag | [xuLyChuoi.js:42](src/tienIch/xuLyChuoi.js#L42) |
| 9. Gợi ý cho người dùng | `KhungDangBai.jsx` | Dòng chữ "Gõ #chủđề để gắn hashtag" | [KhungDangBai.jsx:87](src/components/KhungDangBai.jsx#L87) |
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
Hashtag chỉ là chữ nằm trong `content` của bài viết, ví dụ [posts.js:15](src/data/posts.js#L15): `"Hôm nay bắt đầu học React! #react #hocreact"`. **Không cần thêm trường mới** vào object bài viết. Bài đăng mới cũng vậy: gõ `#chủđề` vào ô đăng bài là xong (gợi ý ở [KhungDangBai.jsx:87](src/components/KhungDangBai.jsx#L87)).

#### Bước 2: Nhận ra hashtag trong chữ (hàm thuần, không phải React)
- [hashtag.js:16](src/tienIch/hashtag.js#L16) `MAU_HASHTAG = /#[\p{L}\p{M}\p{N}_]+/gu`: regex nghĩa là "dấu `#`, sau đó là 1 hoặc nhiều chữ cái / số / gạch dưới". `\p{L}` hiểu cả chữ có dấu như "giáng".
- [hashtag.js:22](src/tienIch/hashtag.js#L22) `TACH_HASHTAG`: cùng mẫu nhưng có ngoặc `( )`. Nhờ ngoặc mà `split()` **giữ lại** hashtag trong kết quả.
- [hashtag.js:26-29](src/tienIch/hashtag.js#L26-L29) `layHashtag`: `match` lấy hết hashtag (không có thì `match` trả `null`, nên `?? []` đổi thành mảng rỗng), rồi `map` đổi chữ thường.

#### Bước 3: Vẽ hashtag thành nút bấm (component `NoiDungBaiViet`)
- [PostCard.jsx:163-167](src/components/PostCard.jsx#L163-L167): `PostCard` không tự vẽ nội dung nữa mà giao cho con `NoiDungBaiViet`, truyền 3 props: `noiDung`, `tuKhoa` (để tô vàng), và **hàm** `khiBamHashtag={onBamHashtag}`.
- [NoiDungBaiViet.jsx:14](src/components/NoiDungBaiViet.jsx#L14): `noiDung.split(TACH_HASHTAG)` cắt `"Học #react vui"` thành `["Học ", "#react", " vui"]`. **Vị trí lẻ (1, 3, 5…) luôn là hashtag.**
- [NoiDungBaiViet.jsx:18-31](src/components/NoiDungBaiViet.jsx#L18-L31): `map` qua từng đoạn. Đoạn lẻ (`viTri % 2 === 1`) thì vẽ `<button className="hashtag">`, đoạn chẵn thì vẽ chữ thường. Đây là **conditional rendering** (toán tử `? :`) bên trong **`map` + `key`**.

#### Bước 4: Bấm hashtag trong bài viết → con báo lên cha (callback đi ngược lên)
1. [NoiDungBaiViet.jsx:24](src/components/NoiDungBaiViet.jsx#L24): `onClick={() => khiBamHashtag(doan.toLowerCase())}`. Con **gọi hàm của cha**, gửi kèm dữ liệu `"#react"`.
2. `khiBamHashtag` chính là `onBamHashtag` mà `PostCard` nhận ([PostCard.jsx:17](src/components/PostCard.jsx#L17)) và chuyển tiếp xuống ([PostCard.jsx:166](src/components/PostCard.jsx#L166)).
3. `onBamHashtag` lại chính là `xuLyBamHashtag` của App, được gói trong object `hanhDongBaiViet` ([App.jsx:180](src/App.jsx#L180)), rồi đi qua `NewsFeed` bằng **rest/spread props** ([App.jsx:244](src/App.jsx#L244) → [NewsFeed.jsx:23](src/components/NewsFeed.jsx#L23) → [DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38)).
4. Kết quả: bấm ở tận cháu chắt `NoiDungBaiViet` nhưng **hàm chạy là của `App`**. Đây là cách **con đưa dữ liệu lại cho cha**.

> 💡 Một hàm đi qua 5 tầng và đổi 2 lần tên: `xuLyBamHashtag` (App) → `onBamHashtag` (NewsFeed, DanhSachBaiViet, PostCard) → `khiBamHashtag` (NoiDungBaiViet). Tên prop do **người nhận** tự đặt, còn **giá trị bên trong vẫn là cùng một hàm**.

#### Bước 5: App xử lý (state đổi ở cha)
[App.jsx:160-165](src/App.jsx#L160-L165):
```js
function xuLyBamHashtag(hashtag) {
  xuLyDoiTuKhoa(hashtag);   // dòng 161: tái sử dụng hàm tìm kiếm có sẵn
  setBoLoc("tatCa");         // dòng 162: bỏ bộ lọc "Đã thích"/"Bài của tôi" để không sót bài
  setChuDeDangChon(TAT_CA_CHU_DE); // dòng 163: bỏ lọc chủ đề (Buổi 7)
  window.scrollTo({ top: 0, behavior: "smooth" }); // dòng 164: cuộn lên đầu trang
}
```
`xuLyDoiTuKhoa` ([App.jsx:149-156](src/App.jsx#L149-L156)) làm 3 việc: `setTuKhoaTimKiem("#react")`, `setShowFeed(true)` (bảng tin đang ẩn thì hiện lại), `setManHinh({ loai: "bangTin" })` (đang ở trang cá nhân thì quay về bảng tin).

#### Bước 6: State đổi → React vẽ lại → mọi nơi tự cập nhật (**Lifting State Up**)
Chỉ **một** state `tuKhoaTimKiem` ([App.jsx:29](src/App.jsx#L29)) đổi, nhưng 4 chỗ cùng đổi theo vì đều nhận nó qua props:
| Chỗ | Nhận `tuKhoaTimKiem` thế nào | Thấy gì |
|---|---|---|
| Ô tìm kiếm trên header | [App.jsx:188](src/App.jsx#L188) | Ô hiện chữ `#react` |
| Danh sách bài | `locBaiViet(posts, tuKhoaTimKiem)` [App.jsx:47](src/App.jsx#L47), lọc theo nội dung ở [xuLyChuoi.js:38-43](src/tienIch/xuLyChuoi.js#L38-L43) | Chỉ còn 3/7 bài |
| Chữ trong bài | `tuKhoa={tuKhoaTimKiem}` [App.jsx:234](src/App.jsx#L234) | `#react` được tô vàng |
| Ô Hashtag nổi bật | [App.jsx:266](src/App.jsx#L266) → so sánh ở [RightSidebar.jsx:88](src/components/RightSidebar.jsx#L88) | Dòng `#react` đổi sang màu xanh (`dang-chon`) |

Đây chính là lý do state phải đặt ở `App`: `ThanhTimKiem`, `NewsFeed`, `RightSidebar` là **anh em**, không phải cha con, nên state phải nằm ở **cha chung** là `App`.

#### Bước 7: Ô "🔥 Hashtag nổi bật" (dữ liệu dẫn xuất)
- [App.jsx:51](src/App.jsx#L51): `const hashtagNoiBat = demHashtag(posts);`. **Không phải state**: nó được tính lại mỗi lần render từ `posts`. Vì vậy đăng bài mới có `#react` thì số đếm tự tăng, xóa bài thì tự giảm, không cần `useEffect` hay `setHashtag...` gì cả.
- [hashtag.js:33-49](src/tienIch/hashtag.js#L33-L49) `demHashtag` làm 4 bước:
  1. Dòng 36-43: đi qua từng bài, lấy hashtag của bài, `new Set(...)` để **bỏ trùng** (1 bài ghi `#react` 2 lần vẫn tính 1 bài), rồi cộng vào `bangDem`, ví dụ `{ "#react": 3, "#props": 2 }`.
  2. Dòng 45-46: `Object.entries` đổi object thành mảng `[["#react", 3], ...]`, `map` đổi thành `{ hashtag, soBai }`.
  3. Dòng 47: `sort` theo số bài giảm dần; bằng nhau thì xếp theo ABC (`localeCompare`).
  4. Dòng 48: `slice(0, 5)` lấy 5 cái đầu.
- [App.jsx:264-268](src/App.jsx#L264-L268): App truyền xuống `RightSidebar` 3 props: dữ liệu `hashtagNoiBat`, dữ liệu `tuKhoaTimKiem`, hàm `khiBamHashtag={xuLyBamHashtag}`.
- [RightSidebar.jsx:79-101](src/components/RightSidebar.jsx#L79-L101): chưa có hashtag thì hiện câu nhắc (conditional rendering), có thì `map` ra danh sách. [RightSidebar.jsx:92](src/components/RightSidebar.jsx#L92): `onClick={() => khiBamHashtag(muc.hashtag)}` gọi **đúng hàm** `xuLyBamHashtag` như ở bước 4. **Hai nút khác nhau, cùng một hàm xử lý.**

#### Bảng tóm tắt kỹ thuật từng bước
| Việc | Kỹ thuật | Dòng |
|---|---|---|
| Hashtag nằm trong nội dung, không thêm trường | Dữ liệu tối thiểu | [posts.js:15](src/data/posts.js#L15) |
| Tìm hashtag trong chữ | Regex + `match` / `split` (JavaScript) | [hashtag.js:16-29](src/tienIch/hashtag.js#L16-L29) |
| Đếm top hashtag | Dữ liệu dẫn xuất, hàm thuần | [App.jsx:51](src/App.jsx#L51), [hashtag.js:33-49](src/tienIch/hashtag.js#L33-L49) |
| App đưa hàm xuống con | Props (callback) + rest/spread | [App.jsx:180](src/App.jsx#L180), [App.jsx:267](src/App.jsx#L267) |
| Con bấm → báo lên App | Gọi callback, kèm dữ liệu `"#react"` | [NoiDungBaiViet.jsx:24](src/components/NoiDungBaiViet.jsx#L24), [RightSidebar.jsx:92](src/components/RightSidebar.jsx#L92) |
| App đổi state | `useState` / hàm `set...` | [App.jsx:160-165](src/App.jsx#L160-L165) |
| Nhiều anh em cùng thấy thay đổi | **Lifting State Up** | [App.jsx:29](src/App.jsx#L29) |
| Tô màu hashtag đang chọn | So sánh props → đổi `className` | [RightSidebar.jsx:87-91](src/components/RightSidebar.jsx#L87-L91) |
| Màu sắc | CSS | [index.css:1699-1782](src/index.css#L1699-L1782) |

### 👥 Trang Thành viên và 👤 Trang cá nhân
- Dự án **không dùng thư viện react-router** mà dùng **một state** `manHinh` ([App.jsx:36](src/App.jsx#L36)):
  - `{ loai: "bangTin" }`: bảng tin
  - `{ loai: "thanhVien" }`: danh sách thành viên
  - `{ loai: "caNhan", tenDangNhap: "minhanh" }`: trang cá nhân của một người
- `App` dùng conditional rendering để hiện đúng màn hình ([App.jsx:208-262](src/App.jsx#L208-L262)). Mọi nút điều hướng đều gọi `chuyenManHinh(...)` ([App.jsx:140-143](src/App.jsx#L140-L143)).
- **Danh sách thành viên có file riêng:** [thanhVien.js:6](src/data/thanhVien.js#L6) khai báo 7 thành viên (tên, tên đăng nhập, ảnh, lời giới thiệu). Thành viên **không phụ thuộc vào bài viết**, nên xóa hết bài thì người đó vẫn còn trong danh sách.
- **Thống kê là dữ liệu dẫn xuất:** `layDanhSachNguoiDung(danhSachThanhVien, posts)` ([xuLyChuoi.js:50-62](src/tienIch/xuLyChuoi.js#L50-L62)) đi qua từng thành viên, dùng `filter` lấy bài của người đó, rồi đếm số bài và dùng `reduce` cộng tổng lượt thích. Được gọi ở [App.jsx:46](src/App.jsx#L46).
- `TrangCaNhan` **tái sử dụng** `PostCard` ([TrangCaNhan.jsx:82](src/components/TrangCaNhan.jsx#L82)), nên ở trang cá nhân vẫn thích, bình luận, sửa, xóa được như ở bảng tin.

### 💾 Lưu dữ liệu (localStorage)
- [App.jsx:23](src/App.jsx#L23): `useLuuTru("letters-social:bai-viet", initialPosts)` thay cho `useState(initialPosts)`.
- **Lần đầu tải trang:** [useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20) đọc localStorage. Có dữ liệu thì dùng, không có thì dùng dữ liệu mẫu.
- **Mỗi lần `posts` đổi:** [useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30) ghi lại bằng `JSON.stringify` (localStorage chỉ lưu được chuỗi).
- Nút **"🔄 Khôi phục dữ liệu mẫu"** gọi [App.jsx:134-138](src/App.jsx#L134-L138).
- **Xem bằng F12:** tab **Application** → **Local storage** → chọn địa chỉ trang → xem 2 dòng `letters-social:bai-viet` và `letters-social:che-do-toi`.

### 🗂️ Lọc và sắp xếp
- State `boLoc` và `kieuSapXep` nằm ở `App` ([App.jsx:30-31](src/App.jsx#L30-L31)).
- **Vì sao để ở `App` mà không để trong `NewsFeed`?** Vì nút "Ẩn bảng tin" làm `NewsFeed` bị **unmount** (gỡ khỏi trang), và state bên trong nó sẽ mất theo. Để ở `App` thì ẩn rồi hiện lại vẫn giữ lựa chọn cũ (liên hệ câu 4 buổi 5).
- Thứ tự xử lý: tìm kiếm → chủ đề → lọc → sắp xếp ([App.jsx:47-50](src/App.jsx#L47-L50)). Hàm sắp xếp ở [xuLyBaiViet.js:22-33](src/tienIch/xuLyBaiViet.js#L22-L33), hàm lọc ở [xuLyBaiViet.js:36-44](src/tienIch/xuLyBaiViet.js#L36-L44).

### 🌙 Giao diện sáng / tối
- State `cheDoToi` ([App.jsx:24](src/App.jsx#L24), cũng lưu localStorage) → `useEffect` gắn `data-giao-dien="toi"` lên thẻ `<html>` ([App.jsx:59-61](src/App.jsx#L59-L61)).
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
Props là dữ liệu cha truyền cho con, con chỉ được đọc ([PostCard.jsx:17](src/components/PostCard.jsx#L17)). State là dữ liệu riêng của component, thay đổi bằng hàm `set...` và mỗi lần đổi thì giao diện vẽ lại ([PostCard.jsx:19](src/components/PostCard.jsx#L19)).

**❓ Lifting State Up là gì? Cho ví dụ trong dự án.**
Là đưa state lên component cha chung khi nhiều component con cần dùng chung. Ví dụ: `tuKhoaTimKiem` đặt ở `App` ([App.jsx:29](src/App.jsx#L29)) vì `ThanhTimKiem` cần để nhập còn `NewsFeed` cần để hiển thị kết quả, mà hai component này không phải cha con với nhau.

**❓ Con muốn thay đổi dữ liệu của cha thì làm sao?**
Cha truyền xuống một hàm (callback) qua props. Con gọi hàm đó, kèm dữ liệu cần thiết. Ví dụ `PostCard` gọi `onLike(post.id)` ([PostCard.jsx:197](src/components/PostCard.jsx#L197)), thực chất là chạy `handleLike` của `App` ([App.jsx:65](src/App.jsx#L65)).

**❓ Tại sao danh sách bài viết đã lọc không phải là state?**
Vì nó tính được từ `posts` và `tuKhoaTimKiem` ([App.jsx:46-50](src/App.jsx#L46-L50)). Lưu thêm state thì phải tự đồng bộ hai bản dữ liệu, rất dễ sai lệch. Tính trực tiếp khi render thì luôn đúng.

**❓ Tại sao phải viết `{ ...post, likes: ... }` mà không sửa thẳng `post.likes++`?**
Vì React so sánh tham chiếu: object cũ bị sửa vẫn là object cũ, React không nhận ra thay đổi nên không render lại. Phải tạo object mới ([App.jsx:68](src/App.jsx#L68)).

**❓ Tại sao phải `[...danhSach].sort()` mà không `danhSach.sort()`?**
Vì `sort()` sửa luôn mảng gốc, mà mảng gốc là state. Không được sửa state trực tiếp, nên phải sao chép trước ([xuLyBaiViet.js:23](src/tienIch/xuLyBaiViet.js#L23)).

**❓ `useEffect` dùng khi nào? Chỗ nào trong dự án không cần `useEffect`?**
Dùng để đồng bộ với thứ ngoài React: tiêu đề tab ([App.jsx:54](src/App.jsx#L54)), localStorage ([useLuuTru.js:24](src/tienIch/useLuuTru.js#L24)), hẹn giờ ([useDongHo.js:11](src/tienIch/useDongHo.js#L11)), sự kiện trên `document` ([useBamRaNgoai.js:11](src/tienIch/useBamRaNgoai.js#L11)). Không cần cho việc tính toán dữ liệu (lọc, sắp xếp) hay xử lý click; những việc đó làm trong lúc render hoặc trong event handler.

**❓ Cleanup trong `useEffect` để làm gì? Cho ví dụ.**
Để dọn dẹp khi component bị gỡ, tránh chạy ngầm và rò rỉ bộ nhớ. Ví dụ `clearInterval` ([useDongHo.js:16](src/tienIch/useDongHo.js#L16)), `removeEventListener` ([useBamRaNgoai.js:24](src/tienIch/useBamRaNgoai.js#L24)).

**❓ Custom hook là gì? Dự án có những hook nào?**
Là hàm tự viết, tên bắt đầu bằng `use`, bên trong dùng các hook của React, để đóng gói logic dùng lại nhiều nơi. Dự án có `useLuuTru` ([useLuuTru.js:10](src/tienIch/useLuuTru.js#L10)), `useDongHo` ([useDongHo.js:8](src/tienIch/useDongHo.js#L8)), `useBamRaNgoai` ([useBamRaNgoai.js:10](src/tienIch/useBamRaNgoai.js#L10)).

**❓ `useRef` khác `useState` thế nào?**
Cả hai đều giữ giá trị giữa các lần render. Nhưng đổi state thì giao diện vẽ lại, còn đổi ref thì không. Dự án dùng ref để nắm thẻ HTML thật ([ThanhTimKiem.jsx:18](src/components/ThanhTimKiem.jsx#L18)), nhằm kiểm tra có bấm ra ngoài menu hay không.

**❓ Tại sao cần `key` khi dùng `map()`?**
Để React nhận ra phần tử nào là phần tử nào khi danh sách thay đổi (thêm, xóa, sắp xếp lại), nhờ đó giữ đúng state cho từng thẻ ([DanhSachBaiViet.jsx:38](src/components/DanhSachBaiViet.jsx#L38)). Key nên là `id` duy nhất, không nên dùng index.

**❓ Chuyển trang không dùng react-router thì làm thế nào?**
Dùng một state `manHinh` ở `App` ([App.jsx:36](src/App.jsx#L36)) để ghi nhớ đang xem màn hình nào, rồi dùng conditional rendering để hiện component tương ứng ([App.jsx:208-262](src/App.jsx#L208-L262)). Nhược điểm là không có đường dẫn URL riêng cho từng trang, nên không bấm nút Back của trình duyệt được.

**❓ Tại sao F5 không mất dữ liệu?**
Vì `useLuuTru` lưu `posts` vào localStorage mỗi khi nó thay đổi ([useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30)), và lần tải trang sau thì đọc lại từ localStorage làm giá trị ban đầu ([useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20)).

**❓ Vì sao xóa hết bài viết mà người đó vẫn còn trong danh sách thành viên?**
Vì danh sách thành viên nằm ở file riêng [thanhVien.js:6](src/data/thanhVien.js#L6), không tính ra từ bài viết. Chỉ có phần thống kê (số bài, lượt thích) là tính từ bài viết ([xuLyChuoi.js:50-62](src/tienIch/xuLyChuoi.js#L50-L62)), nên xóa hết bài thì người đó vẫn còn, chỉ là 0 bài viết.

**❓ Đăng bài chạy thế nào?**
`KhungDangBai` giữ chữ đang gõ trong state cục bộ. Khi bấm Đăng, nó gọi callback `khiDangBai` báo lên `App`. `App` tạo object bài viết mới rồi gọi `setPosts(prev => [baiVietMoi, ...prev])` để thêm vào đầu danh sách bằng một mảng mới ([App.jsx:74-95](src/App.jsx#L74-L95)).

**❓ Sao không dùng `posts.push(baiVietMoi)`?**
Vì `push` sửa trực tiếp mảng cũ (state), React không nhận ra thay đổi. Phải tạo mảng mới bằng spread `[baiVietMoi, ...prev]`.

**❓ Controlled input là gì?**
Là ô nhập có `value` lấy từ state và `onChange` cập nhật state ([KhungBinhLuan.jsx:55-56](src/components/KhungBinhLuan.jsx#L55-L56)). Nhờ đó React kiểm soát hoàn toàn nội dung ô nhập, ví dụ muốn xóa trắng chỉ cần set state về chuỗi rỗng.

**❓ Bấm hashtag thì chạy thế nào? Dùng kỹ thuật gì?**
Nút hashtag nằm trong `NoiDungBaiViet`, là cháu của `App`. `App` truyền hàm `xuLyBamHashtag` xuống qua props (đổi tên thành `onBamHashtag` rồi `khiBamHashtag`). Khi bấm, con gọi `khiBamHashtag("#react")` ([NoiDungBaiViet.jsx:24](src/components/NoiDungBaiViet.jsx#L24)), tức là chạy hàm của `App` ([App.jsx:160-165](src/App.jsx#L160-L165)). Hàm này đổi state `tuKhoaTimKiem`, nên bảng tin, ô tìm kiếm và ô Hashtag nổi bật cùng cập nhật. Kỹ thuật: **props truyền hàm xuống, callback báo lên, Lifting State Up**.

**❓ Sao không tạo state riêng cho hashtag đang chọn?**
Vì bấm hashtag về bản chất là tìm kiếm theo chữ `#react`. Dùng lại `tuKhoaTimKiem` thì có sẵn ô tìm kiếm hiện chữ, nút ✕ để bỏ lọc, tô vàng, đếm "Tìm thấy 3/7". Thêm state mới thì phải viết lại tất cả những thứ đó (cách làm nếu thầy yêu cầu: [Bài 9 ở Phần 6](#bài-9-dùng-state-riêng-hashtagdangchon-không-đụng-vào-ô-tìm-kiếm)).

**❓ `hashtagNoiBat` có phải state không? Sao không dùng `useEffect` để đếm?**
Không. Nó là dữ liệu dẫn xuất, tính từ `posts` mỗi lần render ([App.jsx:51](src/App.jsx#L51)). `posts` đổi thì nó tự đúng. Dùng `useState` + `useEffect` để đếm là thừa: vừa render 2 lần, vừa có lúc dữ liệu lệch nhau.

**❓ `new Set()` ở [hashtag.js:38](src/tienIch/hashtag.js#L38) để làm gì?**
`Set` là tập hợp không chứa phần tử trùng. Một bài ghi `#react #react` thì chỉ tính 1 bài. Bỏ `new Set` thì sẽ thành đếm **số lần xuất hiện** chứ không phải **số bài**.

**❓ Sao `split` lại cho ra hashtag ở vị trí lẻ?**
Vì regex có ngoặc `( )` ([hashtag.js:22](src/tienIch/hashtag.js#L22)), `split` sẽ chèn phần khớp vào giữa các đoạn: `[chữ, hashtag, chữ, hashtag, chữ]`. Chữ luôn ở vị trí chẵn (kể cả chuỗi rỗng `""` nếu bài bắt đầu bằng hashtag), hashtag luôn ở vị trí lẻ.

---

## Phần 6. Thầy bảo "xóa dòng này, code trường hợp khác"

### 6.1. Cách làm chung (4 câu hỏi tự hỏi trước khi sửa)

Khi thầy chỉ vào một dòng và bảo sửa, đừng sửa ngay. Hãy trả lời 4 câu này, mỗi câu tương ứng một chỗ trong code:

1. **Dữ liệu nằm ở đâu?** Tìm `useState` / `useLuuTru`. Gần như mọi dữ liệu dùng chung đều nằm ở [App.jsx:23-36](src/App.jsx#L23-L36). Dữ liệu riêng một thẻ thì nằm trong component đó (ví dụ [PostCard.jsx:19-21](src/components/PostCard.jsx#L19-L21)).
2. **Ai đổi dữ liệu đó?** Tìm hàm có gọi `set...`. Ví dụ đổi lượt thích là `handleLike` ([App.jsx:65-71](src/App.jsx#L65-L71)). Muốn đổi **cách xử lý** thì sửa ở đây.
3. **Dữ liệu được tính thêm gì?** Tìm phần dữ liệu dẫn xuất ([App.jsx:46-51](src/App.jsx#L46-L51)) và các hàm trong `tienIch/`. Muốn đổi **cách lọc / đếm / sắp xếp** thì sửa ở đây.
4. **Ai hiển thị, ai bấm?** Theo props từ `App` xuống con (`<NewsFeed ...>`, `<RightSidebar ...>`). Muốn đổi **giao diện** hoặc **nút bấm** thì sửa ở component con. Nếu con cần thêm dữ liệu hay hàm mới thì phải **thêm prop ở cả 2 đầu**: chỗ cha truyền và chỗ con nhận (trong `function Con({ ... })`).

> 🧭 **Mẹo nhớ:** sửa **giao diện** → sửa ở con. Sửa **dữ liệu / cách xử lý** → sửa ở `App` hoặc `tienIch`. Con cần thứ cha có → **thêm prop**. Con cần báo cho cha → **truyền hàm xuống, con gọi hàm**.

### 6.2. Bài tập về hashtag (có lời giải)

#### Bài 1: Chỉ hiện top 3 thay vì top 5
- **Sửa ở:** [App.jsx:51](src/App.jsx#L51). Hàm `demHashtag` đã có tham số thứ hai `soLuongToiDa` ([hashtag.js:33](src/tienIch/hashtag.js#L33)), nên chỉ cần truyền thêm số.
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
- **Sửa ở:** [App.jsx:160-165](src/App.jsx#L160-L165). Thêm `if` ở đầu hàm: hashtag bấm vào trùng với từ khóa đang tìm thì xóa từ khóa.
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
- **Xóa** [App.jsx:164](src/App.jsx#L164) (`window.scrollTo(...)`). Xong.

#### Bài 5: Bấm hashtag nhưng giữ nguyên bộ lọc "Đã thích" / "Bài của tôi"
- **Xóa** [App.jsx:162](src/App.jsx#L162) (`setBoLoc("tatCa")`).
- Giải thích kết quả: vì thứ tự xử lý là tìm kiếm → chủ đề → lọc → sắp xếp ([App.jsx:47-50](src/App.jsx#L47-L50)), nên đang ở "Đã thích" mà bấm `#react` thì chỉ thấy **những bài vừa có #react vừa đã thích**.

#### Bài 6: Bắt buộc bài viết phải có ít nhất 1 hashtag mới cho đăng
- **Sửa ở:** [KhungDangBai.jsx:22](src/components/KhungDangBai.jsx#L22) (dữ liệu dẫn xuất `coTheDang`). Hàm `xuLyDang` kiểm tra biến này ở [KhungDangBai.jsx:28](src/components/KhungDangBai.jsx#L28), nên **chỉ sửa 1 dòng** là không đăng được nữa. Nhớ đổi câu báo lỗi ở [KhungDangBai.jsx:29](src/components/KhungDangBai.jsx#L29) cho đúng.
```js
// dòng 1-3: thêm import
import { layHashtag } from "../tienIch/hashtag";

// dòng 22: đổi điều kiện
const coTheDang = noiDungGon !== "" && layHashtag(noiDungGon).length > 0;
```
- Đổi câu gợi ý ở [KhungDangBai.jsx:87](src/components/KhungDangBai.jsx#L87) thành "Bài viết cần ít nhất 1 #hashtag".

#### Bài 7: Mỗi bài tối đa 3 hashtag
- Cũng sửa [KhungDangBai.jsx:22](src/components/KhungDangBai.jsx#L22) (nhớ thêm import như bài 6):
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
- Ô Hashtag nổi bật bên phải vẫn bấm được, vì nó gọi hàm qua đường khác ([App.jsx:267](src/App.jsx#L267)).
- Muốn dọn sạch: xóa prop `khiBamHashtag` ở [NoiDungBaiViet.jsx:11](src/components/NoiDungBaiViet.jsx#L11) và [PostCard.jsx:166](src/components/PostCard.jsx#L166). Đây là ví dụ "**thêm prop thì sửa 2 đầu, xóa prop cũng xóa 2 đầu**".

#### Bài 9: Dùng state riêng `hashtagDangChon`, không đụng vào ô tìm kiếm
Đây là bài khó nhất, vì phải **thêm state mới** và **thêm prop mới**. Làm theo đúng 4 câu hỏi ở 6.1:
1. **Dữ liệu ở đâu?** Thêm state ở `App`, gần [App.jsx:29](src/App.jsx#L29):
   ```js
   const [hashtagDangChon, setHashtagDangChon] = useState("");
   ```
2. **Dữ liệu tính thêm gì?** Thêm một bước lọc vào giữa tìm kiếm và bộ lọc ([App.jsx:47-49](src/App.jsx#L47-L49)). Nhớ import `layHashtag` ở [App.jsx:16](src/App.jsx#L16):
   ```js
   const baiVietSauTimKiem = locBaiViet(posts, tuKhoaTimKiem);
   const baiVietSauHashtag = hashtagDangChon === ""
     ? baiVietSauTimKiem
     : baiVietSauTimKiem.filter(bv => layHashtag(bv.content).includes(hashtagDangChon));
   const baiVietSauChuDe = locTheoChuDe(baiVietSauHashtag, chuDeDangChon);
   const baiVietSauLoc = locTheoBoLoc(baiVietSauChuDe, boLoc, nguoiDungHienTai.tenDangNhap);
   ```
3. **Ai đổi dữ liệu?** Viết lại [App.jsx:160-165](src/App.jsx#L160-L165):
   ```js
   function xuLyBamHashtag(hashtag) {
     setHashtagDangChon(cu => (cu === hashtag ? "" : hashtag)); // bấm lại thì bỏ chọn
     setManHinh({ loai: "bangTin" });
     setShowFeed(true);
   }
   ```
4. **Ai hiển thị?** Ô bên phải phải biết hashtag nào đang chọn. Đổi prop ở [App.jsx:266](src/App.jsx#L266) thành `hashtagDangChon={hashtagDangChon}`, rồi ở `RightSidebar` đổi tên prop nhận ([RightSidebar.jsx:51](src/components/RightSidebar.jsx#L51)) và đổi điều kiện ở [RightSidebar.jsx:88](src/components/RightSidebar.jsx#L88) thành `hashtagDangChon === muc.hashtag`.

#### Bài 10: Chuyển ô "Hashtag nổi bật" từ cột phải sang đầu bảng tin
- `App` vẫn giữ dữ liệu và hàm, **chỉ đổi người nhận props**: bỏ 3 props ở [App.jsx:265-267](src/App.jsx#L265-L267), truyền chúng cho `<NewsFeed ...>` ([App.jsx:232-245](src/App.jsx#L232-L245)).
- Cắt khối `<section className="panel hashtag-card">` ([RightSidebar.jsx:75-102](src/components/RightSidebar.jsx#L75-L102)) dán vào `NewsFeed`, rồi thêm 3 prop đó vào danh sách nhận ở [NewsFeed.jsx:11-24](src/components/NewsFeed.jsx#L11-L24) (đặt **trước** `...hanhDongBaiViet`).
- Ý nghĩa: state đặt ở cha chung `App` nên muốn hiện ở đâu cũng được, chỉ cần truyền props tới đó.

### 6.3. Bài tập về các chức năng khác (cùng cách nghĩ)

| Thầy yêu cầu | Sửa dòng nào | Code mới |
|---|---|---|
| Bài mới đăng nằm **cuối** danh sách | [App.jsx:87](src/App.jsx#L87) | `setPosts(prev => [...prev, baiVietMoi]);` |
| Đăng bài xong **giữ nguyên** từ khóa tìm kiếm | Xóa [App.jsx:90](src/App.jsx#L90) | (xóa dòng `setTuKhoaTimKiem("")`) |
| Nút Thích chỉ thích được, **không bỏ thích** | [App.jsx:68](src/App.jsx#L68) | `? (post.daThich ? post : { ...post, daThich: true, likes: post.likes + 1 })` |
| Thích tăng **2** lượt thay vì 1 | [App.jsx:68](src/App.jsx#L68) | đổi `post.likes + 1` → `post.likes + 2`, `post.likes - 1` → `post.likes - 2` |
| Bình luận mới hiện **trên cùng** | [App.jsx:119](src/App.jsx#L119) | `binhLuan: [binhLuanMoi, ...post.binhLuan]` |
| Xóa bài **không hỏi** xác nhận | [PostCard.jsx:55-59](src/components/PostCard.jsx#L55-L59) | bỏ `window.confirm(...)`, gọi thẳng `onXoa(post.id)` |
| Tìm kiếm **chỉ theo nội dung**, không theo tên | [xuLyChuoi.js:40-41](src/tienIch/xuLyChuoi.js#L40-L41) | xóa 2 dòng `author` và `username` (và dấu `\|\|` thừa) |
| Bài viết tối đa **200** ký tự | [KhungDangBai.jsx:5](src/components/KhungDangBai.jsx#L5) | `const SO_KY_TU_TOI_DA = 200;` |
| Thêm bộ lọc "Có hashtag" | [xuLyBaiViet.js:36-44](src/tienIch/xuLyBaiViet.js#L36-L44) + nút trong NewsFeed | thêm `if (boLoc === "coHashtag") return danhSach.filter(bv => layHashtag(bv.content).length > 0);` |

> ✅ **Cách trình bày khi vấn đáp:** "Dữ liệu này nằm ở state … trong `App` dòng …. Hàm đổi nó là … dòng …. Em sửa dòng … thành …. Vì `App` truyền xuống con qua props nên con tự cập nhật, không phải sửa con." Nói đủ 4 ý này là thầy thấy mình hiểu luồng dữ liệu.

---

## Phần 7. Buổi 7: Conditional Rendering

### 7.1. Đối chiếu bài của thầy với dự án

Thầy có ghi: *"Nếu tên hàm/đường dẫn thực tế khác, giữ nguyên logic cũ và điều chỉnh tên tương ứng"*. Dự án mình đặt tên tiếng Việt, nên đây là bảng đổi tên:

| Tên trong bài của thầy | Tên trong dự án | Ở đâu |
|---|---|---|
| `CreatePostForm`, `onAddPost`, `handleAddPost` | `KhungDangBai`, `khiDangBai`, `xuLyDangBai` | [KhungDangBai.jsx:15](src/components/KhungDangBai.jsx#L15), [App.jsx:74](src/App.jsx#L74) |
| `showForm`, `setShowForm` | `hienKhungDangBai`, `setHienKhungDangBai` | [App.jsx:33](src/App.jsx#L33) |
| `expanded`, `isLongPost` | `moRong`, `laBaiDai` | [PostCard.jsx:22](src/components/PostCard.jsx#L22), [PostCard.jsx:34](src/components/PostCard.jsx#L34) |
| `post.topic`, `selectedTopic` | `post.chuDe`, `chuDeDangChon` | [posts.js:16](src/data/posts.js#L16), [App.jsx:34](src/App.jsx#L34) |
| `filteredPosts` | `baiVietHienThi` (qua 4 bước lọc) | [App.jsx:47-50](src/App.jsx#L47-L50) |
| `post.liked` | `post.daThich` | [posts.js:18](src/data/posts.js#L18) |
| `likedOnly` (checkbox) | `boLoc === "daThich"` (nút "❤️ Đã thích") | [xuLyBaiViet.js:37-38](src/tienIch/xuLyBaiViet.js#L37-L38) |

| Yêu cầu | Trước buổi 7 | Đã làm thêm |
|---|---|---|
| Bài 1: bảng tin trống (if) | Có thông báo, nhưng viết bằng `&&` | Tách component `DanhSachBaiViet` dùng **if trước return** |
| Bài 2: ẩn/hiện form | Khung đăng bài luôn hiện | State `hienKhungDangBai` + nút `? :` + `&&` |
| Validation | Nút Đăng bị khóa, không có câu báo lỗi | Bấm Đăng khi trống thì hiện "⚠️ Vui lòng nhập nội dung bài viết." |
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

- **State:** [App.jsx:33](src/App.jsx#L33) `const [hienKhungDangBai, setHienKhungDangBai] = useState(false)`, mặc định ẩn.
- **Nút:** [App.jsx:219-226](src/App.jsx#L219-L226). Bấm thì `setHienKhungDangBai(dangHien => !dangHien)` ([dòng 223](src/App.jsx#L223)): đang `true` thành `false` và ngược lại (functional update).
- **`? :` chọn chữ trên nút:** [App.jsx:225](src/App.jsx#L225) `{hienKhungDangBai ? "✕ Đóng biểu mẫu" : "✏️ Tạo bài viết"}`. Lúc nào cũng có chữ, chỉ là chữ nào.
- **`&&` quyết định có vẽ form hay không:** [App.jsx:227-229](src/App.jsx#L227-L229) `{hienKhungDangBai && <KhungDangBai ... />}`. `false` thì React **không vẽ gì cả** (KhungDangBai bị unmount).
- **Chức năng cũ vẫn chạy:** callback `khiDangBai={xuLyDangBai}` giữ nguyên ([App.jsx:228](src/App.jsx#L228)). Nút "✏️ Đăng bài" ở menu trái gọi `moKhungDangBai`, giờ có thêm `setHienKhungDangBai(true)` ([App.jsx:100](src/App.jsx#L100)) để mở khung ra trước khi đưa con trỏ vào.

**Validation khi đăng** (yêu cầu "Form rỗng báo lỗi"):
- State lỗi: [KhungDangBai.jsx:18](src/components/KhungDangBai.jsx#L18) `const [loi, setLoi] = useState("")`.
- Kiểm tra: [KhungDangBai.jsx:28-31](src/components/KhungDangBai.jsx#L28-L31). Ô trống thì `setLoi(...)` và `return` (không đăng).
- Hiện lỗi: [KhungDangBai.jsx:71](src/components/KhungDangBai.jsx#L71) `{loi && <p className="loi-form">{loi}</p>}`. Chuỗi rỗng `""` là falsy nên không hiện gì.
- Gõ lại thì hết lỗi: [KhungDangBai.jsx:37-40](src/components/KhungDangBai.jsx#L37-L40).

> ⚠️ **Lưu ý:** state `noiDung` và `loi` nằm trong `KhungDangBai`. Đóng biểu mẫu thì component bị unmount, nên **chữ đang gõ dở bị mất**. Muốn giữ lại thì phải đưa `noiDung` lên `App` (lifting state up), giống lý do `boLoc` nằm ở `App`.

### 7.4. Bài 3: Xem thêm / Thu gọn

- [PostCard.jsx:10](src/components/PostCard.jsx#L10): hằng số `SO_KY_TU_RUT_GON = 120`.
- [PostCard.jsx:22](src/components/PostCard.jsx#L22): state cục bộ `moRong`. Mỗi bài có `moRong` riêng, mở bài này không ảnh hưởng bài khác. Vì chỉ thẻ đó cần, nên để trong `PostCard`, không cần đưa lên `App`.
- [PostCard.jsx:34-39](src/components/PostCard.jsx#L34-L39): dữ liệu dẫn xuất.
  - `laBaiDai = post.content.length > 120`.
  - `hienDayDu = moRong || !laBaiDai || dangTimKiem`: hiện đủ khi đã bấm Xem thêm, **hoặc** bài ngắn, **hoặc** đang tìm kiếm.
  - `noiDungHienThi = hienDayDu ? post.content : post.content.slice(0, 120) + "..."` (`? :`).
- [PostCard.jsx:163-167](src/components/PostCard.jsx#L163-L167): truyền `noiDungHienThi` (thay cho `post.content`) xuống `NoiDungBaiViet`, nên hashtag vẫn bấm được.
- [PostCard.jsx:169-173](src/components/PostCard.jsx#L169-L173): `{laBaiDai && !dangTimKiem && <button>...}`: chỉ bài dài mới có nút (`&&`); chữ trên nút `{moRong ? "Thu gọn" : "Xem thêm"}` (`? :`).
- **Khác bài của thầy ở chỗ `dangTimKiem`:** đang tìm kiếm thì luôn hiện đủ. Nếu không, tìm `#lettersocial` (hashtag nằm cuối bài dài) sẽ ra 1 bài nhưng chữ khớp lại bị `...` che mất.
- **Bài mẫu dài:** bài số 5 ([posts.js:98-99](src/data/posts.js#L98-L99)) có hơn 120 ký tự để thử.

### 7.5. Bài 4: Lọc theo chủ đề

1. **Dữ liệu:** mỗi bài có thêm `chuDe`, ví dụ [posts.js:16](src/data/posts.js#L16) `chuDe: "Học tập"`. Danh sách chủ đề ở [xuLyBaiViet.js:47-48](src/tienIch/xuLyBaiViet.js#L47-L48).
2. **Hàm lọc:** [xuLyBaiViet.js:51-55](src/tienIch/xuLyBaiViet.js#L51-L55) `locTheoChuDe`, giống y code của thầy: `chuDeDangChon === "Tất cả" || baiViet.chuDe === chuDeDangChon`.
3. **State ở App:** [App.jsx:34](src/App.jsx#L34) `chuDeDangChon`. Đặt ở `App` vì `App` là nơi tính danh sách bài để hiển thị.
4. **Dữ liệu dẫn xuất:** [App.jsx:48](src/App.jsx#L48) `baiVietSauChuDe = locTheoChuDe(baiVietSauTimKiem, chuDeDangChon)`. Thứ tự lọc: tìm kiếm → chủ đề → nút lọc → sắp xếp ([App.jsx:47-50](src/App.jsx#L47-L50)). Thầy dặn *"không dán trùng hai khai báo filteredPosts"*: mỗi bước lọc mình đặt **một tên khác nhau**.
5. **Ô chọn (controlled input):** [NewsFeed.jsx:69-79](src/components/NewsFeed.jsx#L69-L79). `value={chuDeDangChon}` lấy từ props, `onChange` gọi `khiDoiChuDe(...)` báo lên `App`. `App` truyền xuống ở [App.jsx:241-242](src/App.jsx#L241-L242): `khiDoiChuDe={setChuDeDangChon}` (truyền thẳng hàm `set` làm callback).
6. **Bài mới có chủ đề:** chọn ở [KhungDangBai.jsx:77-86](src/components/KhungDangBai.jsx#L77-L86), gửi lên App qua `khiDangBai(noiDungGon, chuDe)` ([KhungDangBai.jsx:32](src/components/KhungDangBai.jsx#L32)), App lưu vào bài ở [App.jsx:82](src/App.jsx#L82).
7. **Hiện nhãn chủ đề trên bài:** [PostCard.jsx:122-127](src/components/PostCard.jsx#L122-L127) `{post.chuDe && (...)}`. Bài cũ trong localStorage chưa có `chuDe` thì không hiện, nên không bị lỗi `undefined`.
8. Chọn chủ đề không có bài nào thì thấy thông báo rỗng của Bài 1, đúng như thầy yêu cầu.

### 7.6. Bài 5: Thích bật/tắt và lọc bài đã thích (đã có từ trước)

- **5A:** [App.jsx:65-71](src/App.jsx#L65-L71) `handleLike` đã là bật/tắt: `daThich: !post.daThich`, và `likes` cộng hoặc trừ 1 tùy `post.daThich` ([dòng 68](src/App.jsx#L68)). Giống code của thầy, chỉ khác tên `liked` → `daThich`.
- **5B:** [PostCard.jsx:200](src/components/PostCard.jsx#L200) `{post.daThich ? "❤️ Đã thích" : "👍 Thích"}`, và đổi màu bằng `className` ở [PostCard.jsx:196](src/components/PostCard.jsx#L196). Số lượt thích hiện riêng ở [PostCard.jsx:179](src/components/PostCard.jsx#L179).
- **5C:** nút "❤️ Đã thích" ([xuLyBaiViet.js:15](src/tienIch/xuLyBaiViet.js#L15)) → `locTheoBoLoc` giữ bài `daThich` ([xuLyBaiViet.js:37-38](src/tienIch/xuLyBaiViet.js#L37-L38)). Kết hợp với chủ đề: chọn "Công nghệ" + "Đã thích" thì chỉ còn bài **vừa** Công nghệ **vừa** đã thích.

### 7.7. Bài tập nâng cao

- **Nút Xóa bộ lọc:** hàm [App.jsx:168-171](src/App.jsx#L168-L171) `xoaBoLoc` đưa `chuDeDangChon` về "Tất cả" và `boLoc` về "tatCa" (tương ứng `likedOnly = false` của thầy).
- **Chỉ hiện khi có bộ lọc đang bật:** [NewsFeed.jsx:32](src/components/NewsFeed.jsx#L32) `dangBatBoLoc = chuDeDangChon !== "Tất cả" || boLoc !== "tatCa"` (dữ liệu dẫn xuất), rồi [NewsFeed.jsx:82-86](src/components/NewsFeed.jsx#L82-L86) `{dangBatBoLoc && <button>✕ Xóa bộ lọc</button>}`.
- **Bộ đếm:** [NewsFeed.jsx:90-94](src/components/NewsFeed.jsx#L90-L94). Đang tìm kiếm thì "🔍 Tìm thấy X / Y", không thì "Đang hiển thị X / Y bài viết" (`? :`). X là `posts.length` (đã lọc), Y là `tongSoBaiViet` (tất cả).

### 7.8. Góp ý ở Footer (Buổi 6)

Dự án chưa có phần này nên mình bổ sung ở [Footer.jsx](src/components/Footer.jsx#L9). *(Nếu bài Buổi 6 của thầy có yêu cầu khác thì bạn đối chiếu lại nhé.)*
- 3 state cục bộ: [Footer.jsx:10-12](src/components/Footer.jsx#L10-L12) `gopY` (chữ đang gõ), `loi` (câu báo lỗi), `soLanGop` (đã gửi mấy lần).
- Validation từng trường hợp: [Footer.jsx:19-26](src/components/Footer.jsx#L19-L26). Rỗng → "Vui lòng nhập góp ý"; ít hơn 10 ký tự → "cần ít nhất 10 ký tự". Mỗi trường hợp sai đều `return` để dừng.
- Hiển thị: [Footer.jsx:55-58](src/components/Footer.jsx#L55-L58). Có lỗi thì hiện lỗi (`&&`); đã gửi và không lỗi thì hiện lời cảm ơn (`&&` với 2 điều kiện).

### 7.9. Trả lời câu hỏi củng cố của thầy

**❓ Khi nào nên dùng `if` trước `return` thay vì toán tử ba ngôi?**
Khi trường hợp đặc biệt làm **cả giao diện khác hẳn**, không cần vẽ phần còn lại. Ví dụ bảng tin trống thì chỉ cần một câu thông báo, không cần `map` ([DanhSachBaiViet.jsx:11-13](src/components/DanhSachBaiViet.jsx#L11-L13)). Viết `if` cho từng trường hợp thì dễ đọc hơn so với lồng nhiều `? :` vào nhau. Còn `? :` hợp với chỗ **nhỏ bên trong JSX** cần chọn một trong hai, ví dụ chữ trên nút ([App.jsx:225](src/App.jsx#L225)). Lưu ý: bên trong `{ }` của JSX **không viết `if` được**, vì `if` là câu lệnh, không phải biểu thức; `? :` và `&&` là biểu thức nên viết được.

**❓ Tại sao `showForm && <CreatePostForm />` lại ẩn được Form?**
Toán tử `&&` trong JavaScript: vế trái **sai** thì trả về luôn vế trái (`false`) và không xét vế phải; vế trái **đúng** thì trả về vế phải. Vậy `hienKhungDangBai` là `false` thì biểu thức ra `false`, mà React **không vẽ gì** với `false`, `null`, `undefined`. `true` thì ra `<KhungDangBai />` và React vẽ nó ([App.jsx:227-229](src/App.jsx#L227-L229)). Form không phải bị "ẩn bằng CSS" mà **bị gỡ khỏi trang** (unmount), nên state bên trong nó (chữ đang gõ) cũng mất. Cẩn thận: nếu vế trái là số `0` thì React vẽ ra số 0, nên viết `posts.length > 0 && ...` chứ không viết `posts.length && ...`.

**❓ Tại sao lọc bài đã thích cần trạng thái `liked` ở App?**
Vì việc lọc diễn ra ở `App` ([App.jsx:49](src/App.jsx#L49)) trên **toàn bộ danh sách** `posts`. Nếu `daThich` là state riêng trong từng `PostCard` thì `App` không biết bài nào đã thích, nên không lọc được. Hơn nữa, `PostCard` bị lọc mất thì bị unmount, và state bên trong nó cũng mất theo. Vì vậy `daThich` phải là một thuộc tính của từng bài trong state `posts` ở `App`, và được đổi bằng `handleLike` ([App.jsx:65-71](src/App.jsx#L65-L71)). Đây là **Lifting State Up**.

**❓ Khi reload trình duyệt, dữ liệu mới đăng còn không? Vì sao?**
**Trong dự án này: còn.** Bình thường state chỉ nằm trong bộ nhớ của trang, F5 là chạy lại từ đầu với `useState(initialPosts)` nên mất hết. Nhưng dự án dùng custom hook `useLuuTru` ([App.jsx:23](src/App.jsx#L23)): mỗi lần `posts` đổi thì ghi vào localStorage ([useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30)), và lần tải trang sau thì đọc lại làm giá trị ban đầu ([useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20)). Ngược lại, các state không lưu như `hienKhungDangBai`, `chuDeDangChon`, `moRong` sẽ **về mặc định** sau F5. Góp ý ở Footer cũng không lưu.

### 7.10. Thầy bảo sửa: bài tập Buổi 7

| Thầy yêu cầu | Sửa dòng nào | Code mới |
|---|---|---|
| Mở trang là thấy form luôn | [App.jsx:33](src/App.jsx#L33) | `useState(true)` |
| Đăng xong tự đóng form | trong `xuLyDangBai`, sau [App.jsx:87](src/App.jsx#L87) | thêm `setHienKhungDangBai(false);` |
| Rút gọn ở 50 ký tự | [PostCard.jsx:10](src/components/PostCard.jsx#L10) | `const SO_KY_TU_RUT_GON = 50;` |
| Bỏ ngoại lệ "đang tìm kiếm" (đúng như bài thầy) | [PostCard.jsx:36](src/components/PostCard.jsx#L36), [PostCard.jsx:169](src/components/PostCard.jsx#L169) | `hienDayDu = moRong \|\| !laBaiDai`; `{laBaiDai && (` |
| Thêm chủ đề "Giải trí" | [xuLyBaiViet.js:48](src/tienIch/xuLyBaiViet.js#L48) | thêm `"Giải trí"` vào mảng: cả ô lọc lẫn ô đăng bài tự có (vì đều `map` từ mảng này) |
| Dùng checkbox "Chỉ xem bài đã thích" như bài thầy | thêm state ở [App.jsx:34](src/App.jsx#L34), lọc ở [App.jsx:49](src/App.jsx#L49) | `const [chiXemDaThich, setChiXemDaThich] = useState(false);` rồi `.filter(bv => !chiXemDaThich \|\| bv.daThich)`; truyền `checked` + `onChange={e => setChiXemDaThich(e.target.checked)}` xuống NewsFeed |
| Thông báo bảng tin trống viết bằng `? :` thay vì `if` | [NewsFeed.jsx:97-103](src/components/NewsFeed.jsx#L97-L103) | `{posts.length === 0 ? <p className="empty-feed">...</p> : posts.map(...)}` |
| Validation: bài phải có ít nhất 10 ký tự | sau [KhungDangBai.jsx:31](src/components/KhungDangBai.jsx#L31) | `if (noiDungGon.length < 10) { setLoi("⚠️ Bài viết cần ít nhất 10 ký tự."); return; }` |
