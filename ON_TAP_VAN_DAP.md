# 📖 Ôn tập vấn đáp: Letters Social Mini

Tài liệu này giải thích **bằng lời văn dễ hiểu** toàn bộ những gì dự án đang dùng: cái nào là hàm của React, cái nào là hàm tự viết, và các khái niệm Props, State, Lifting State Up...

📍 Mỗi chỗ nhắc tới code đều có link **tên file:số dòng**, ví dụ [App.jsx:23](src/App.jsx#L23). Bấm vào là nhảy thẳng tới dòng đó: trong VS Code (khi xem trước Markdown, bấm vào link) và trên GitHub.

> ⚠️ Số dòng đúng với code hiện tại. Nếu sau này sửa code thêm hoặc bớt dòng thì số dòng sẽ lệch, khi đó cần cập nhật lại.

---

## ⚡ Bảng tra nhanh: thầy cô hỏi gì thì mở dòng nào

| Câu hỏi / khái niệm | Mở ở đâu |
|---|---|
| `useState` là gì | [App.jsx:29](src/App.jsx#L29) (từ khóa tìm kiếm), [PostCard.jsx:16-18](src/components/PostCard.jsx#L16-L18) (state cục bộ) |
| `useEffect` + cleanup | [useDongHo.js:11-17](src/tienIch/useDongHo.js#L11-L17), [useBamRaNgoai.js:11-25](src/tienIch/useBamRaNgoai.js#L11-L25) |
| `useEffect` đồng bộ tiêu đề tab | [App.jsx:50-52](src/App.jsx#L50-L52) |
| `useRef` | [ThanhTimKiem.jsx:18-19](src/components/ThanhTimKiem.jsx#L18-L19) |
| Props: cha truyền xuống | [App.jsx:205-215](src/App.jsx#L205-L215) (App → NewsFeed) |
| Props: con nhận | [PostCard.jsx:14](src/components/PostCard.jsx#L14) |
| Callback: con báo lên cha | [PostCard.jsx:168](src/components/PostCard.jsx#L168) → [App.jsx:61](src/App.jsx#L61) |
| **Lifting State Up** | [App.jsx:29](src/App.jsx#L29) → [App.jsx:175](src/App.jsx#L175) → [DauTrang.jsx:94-99](src/components/DauTrang.jsx#L94-L99) → [ThanhTimKiem.jsx:60-61](src/components/ThanhTimKiem.jsx#L60-L61) |
| Controlled input | [KhungBinhLuan.jsx:55-56](src/components/KhungBinhLuan.jsx#L55-L56) |
| Dữ liệu dẫn xuất | [App.jsx:43-46](src/App.jsx#L43-L46) |
| Cập nhật bất biến (immutable) | [App.jsx:61-67](src/App.jsx#L61-L67), [App.jsx:112](src/App.jsx#L112), [App.jsx:124](src/App.jsx#L124) |
| Conditional rendering | [PostCard.jsx:118](src/components/PostCard.jsx#L118), [PostCard.jsx:121](src/components/PostCard.jsx#L121), [App.jsx:194](src/App.jsx#L194) |
| `map()` + `key` | [NewsFeed.jsx:85](src/components/NewsFeed.jsx#L85) |
| Custom hook | [useLuuTru.js:10](src/tienIch/useLuuTru.js#L10), [useDongHo.js:8](src/tienIch/useDongHo.js#L8), [useBamRaNgoai.js:10](src/tienIch/useBamRaNgoai.js#L10) |
| localStorage | [useLuuTru.js:13-30](src/tienIch/useLuuTru.js#L13-L30), được dùng ở [App.jsx:23-24](src/App.jsx#L23-L24) |
| Rest / spread props | [App.jsx:160-168](src/App.jsx#L160-L168), [NewsFeed.jsx:20](src/components/NewsFeed.jsx#L20), [NewsFeed.jsx:85](src/components/NewsFeed.jsx#L85) |
| Chuyển màn hình bằng state | [App.jsx:33](src/App.jsx#L33), [App.jsx:194-232](src/App.jsx#L194-L232) |
| Bỏ dấu tiếng Việt | [xuLyChuoi.js:10-18](src/tienIch/xuLyChuoi.js#L10-L18) |
| Đăng bài viết | [KhungDangBai.jsx:22-27](src/components/KhungDangBai.jsx#L22-L27) → [App.jsx:70-89](src/App.jsx#L70-L89) |
| Danh sách thành viên | [thanhVien.js:6](src/data/thanhVien.js#L6), [xuLyChuoi.js:50-62](src/tienIch/xuLyChuoi.js#L50-L62) |
| **Hashtag: bấm thì chạy đi đâu** | [NoiDungBaiViet.jsx:24](src/components/NoiDungBaiViet.jsx#L24) → [PostCard.jsx:144](src/components/PostCard.jsx#L144) → [App.jsx:166](src/App.jsx#L166) → [App.jsx:153-157](src/App.jsx#L153-L157) (xem mục "#️⃣ Hashtag" ở Phần 4) |
| Hashtag nổi bật (dữ liệu dẫn xuất) | [App.jsx:47](src/App.jsx#L47) → [hashtag.js:33-49](src/tienIch/hashtag.js#L33-L49) → [RightSidebar.jsx:83-100](src/components/RightSidebar.jsx#L83-L100) |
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
| `useState` | Tạo một "ô nhớ" cho component. Khi giá trị đổi, React tự vẽ lại giao diện. | [App.jsx:26-33](src/App.jsx#L26-L33), [PostCard.jsx:16-18](src/components/PostCard.jsx#L16-L18), [KhungBinhLuan.jsx:12](src/components/KhungBinhLuan.jsx#L12), [DauTrang.jsx:33-34](src/components/DauTrang.jsx#L33-L34) |
| `useEffect` | Chạy code **sau khi** giao diện hiện ra, để đồng bộ với thứ **nằm ngoài React**. | [App.jsx:50](src/App.jsx#L50), [App.jsx:55](src/App.jsx#L55), [NewsFeed.jsx:22](src/components/NewsFeed.jsx#L22), [useLuuTru.js:24](src/tienIch/useLuuTru.js#L24), [useDongHo.js:11](src/tienIch/useDongHo.js#L11), [useBamRaNgoai.js:11](src/tienIch/useBamRaNgoai.js#L11) |
| `useRef` | Tạo một cái "móc" để nắm lấy một thẻ HTML thật trên trang. | [ThanhTimKiem.jsx:18](src/components/ThanhTimKiem.jsx#L18), [DauTrang.jsx:36](src/components/DauTrang.jsx#L36), [MenuTuyChon.jsx:12](src/components/MenuTuyChon.jsx#L12), [App.jsx:39](src/App.jsx#L39) |

Ngoài ra còn những thứ của React có sẵn từ đầu dự án: `createRoot` và `StrictMode` ([main.jsx:1-2](src/main.jsx#L1-L2)), cú pháp JSX, thẻ rỗng `<>...</>` (Fragment), và thuộc tính `key`.

### 2.2. Hàm có sẵn của JavaScript / trình duyệt (không phải React, cũng không phải tự viết)

Những hàm này dùng được ở mọi trang web, kể cả không có React:

- **Hàm của mảng:**
  - `map`: biến mỗi phần tử thành cái khác ([App.jsx:62](src/App.jsx#L62))
  - `filter`: giữ lại phần tử thỏa điều kiện ([App.jsx:124](src/App.jsx#L124))
  - `sort`: sắp xếp ([xuLyBaiViet.js:26](src/tienIch/xuLyBaiViet.js#L26))
  - `find`: tìm 1 phần tử ([TrangCaNhan.jsx:14](src/components/TrangCaNhan.jsx#L14))
  - `reduce`: cộng dồn ([TrangCaNhan.jsx:32](src/components/TrangCaNhan.jsx#L32))
  - `slice`: cắt 1 đoạn ([DauTrang.jsx:40](src/components/DauTrang.jsx#L40))
- **Hàm của chuỗi:** `normalize` ([xuLyChuoi.js:12-13](src/tienIch/xuLyChuoi.js#L12-L13)), `includes`, `replace`, `toLowerCase`, `trim`, `startsWith` ([PostCard.jsx:25](src/components/PostCard.jsx#L25)), `indexOf`
- **Của trình duyệt:**
  - `localStorage`: bộ nhớ lâu dài ([useLuuTru.js:15](src/tienIch/useLuuTru.js#L15), [useLuuTru.js:26](src/tienIch/useLuuTru.js#L26))
  - `setTimeout`: chạy một việc **một lần** sau một khoảng thời gian ([App.jsx:95](src/App.jsx#L95))
  - `focus()` / `scrollIntoView()`: đưa con trỏ vào ô nhập / cuộn tới ô nhập ([App.jsx:96-97](src/App.jsx#L96-L97))
  - `setInterval` / `clearInterval`: hẹn giờ lặp lại ([useDongHo.js:13](src/tienIch/useDongHo.js#L13), [useDongHo.js:16](src/tienIch/useDongHo.js#L16))
  - `addEventListener` / `removeEventListener`: nghe sự kiện ([useBamRaNgoai.js:21](src/tienIch/useBamRaNgoai.js#L21), [useBamRaNgoai.js:24](src/tienIch/useBamRaNgoai.js#L24))
  - `window.confirm`: hộp hỏi OK/Hủy ([PostCard.jsx:43](src/components/PostCard.jsx#L43))
  - `document.title`: tiêu đề tab ([App.jsx:51](src/App.jsx#L51))
- **Khác:** `Date.now()` (giờ hiện tại), `JSON.stringify` / `JSON.parse` (đổi object ↔ chuỗi)

### 2.3. Hàm tự viết (mình đặt tên)

**Component** (tên viết hoa chữ đầu, trả về JSX):

| Component | Dòng khai báo |
|---|---|
| `App` | [App.jsx:20](src/App.jsx#L20) |
| `DauTrang` | [DauTrang.jsx:18](src/components/DauTrang.jsx#L18) |
| `ThanhTimKiem` | [ThanhTimKiem.jsx:13](src/components/ThanhTimKiem.jsx#L13) |
| `ToSangTuKhoa` | [ToSangTuKhoa.jsx:8](src/components/ToSangTuKhoa.jsx#L8) |
| `KhungDangBai` | [KhungDangBai.jsx:14](src/components/KhungDangBai.jsx#L14) |
| `NewsFeed` | [NewsFeed.jsx:11](src/components/NewsFeed.jsx#L11) |
| `PostCard` | [PostCard.jsx:14](src/components/PostCard.jsx#L14) |
| `NoiDungBaiViet` | [NoiDungBaiViet.jsx:11](src/components/NoiDungBaiViet.jsx#L11) |
| `KhungBinhLuan` | [KhungBinhLuan.jsx:10](src/components/KhungBinhLuan.jsx#L10) |
| `MenuTuyChon` | [MenuTuyChon.jsx:8](src/components/MenuTuyChon.jsx#L8) |
| `TrangThanhVien` | [TrangThanhVien.jsx:8](src/components/TrangThanhVien.jsx#L8) |
| `TrangCaNhan` | [TrangCaNhan.jsx:10](src/components/TrangCaNhan.jsx#L10) |
| `ThanhDieuHuongDuoi` | [ThanhDieuHuongDuoi.jsx:8](src/components/ThanhDieuHuongDuoi.jsx#L8) |
| `LeftSidebar` | [LeftSidebar.jsx:4](src/components/LeftSidebar.jsx#L4) |
| `RightSidebar` | [RightSidebar.jsx:51](src/components/RightSidebar.jsx#L51) |
| `Footer` | [Footer.jsx:1](src/components/Footer.jsx#L1) |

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
| `truocDay` | Tạo mốc thời gian "x giờ trước" cho dữ liệu mẫu | [thoiGian.js:13](src/tienIch/thoiGian.js#L13) |
| `thoiGianTuongDoi` | Đổi mốc thời gian thành "5 phút trước" | [thoiGian.js:18](src/tienIch/thoiGian.js#L18) |
| `thoiGianDayDu` | Ngày giờ đầy đủ (hiện khi rê chuột) | [thoiGian.js:31](src/tienIch/thoiGian.js#L31) |
| `layHashtag` | "Học #React và #props" → `["#react", "#props"]` | [hashtag.js:26](src/tienIch/hashtag.js#L26) |
| `demHashtag` | Đếm mỗi hashtag có trong bao nhiêu bài, lấy top 5 | [hashtag.js:33](src/tienIch/hashtag.js#L33) |

**Hàm xử lý sự kiện** (viết bên trong component):

| Hàm | Làm gì | Dòng |
|---|---|---|
| `handleLike` | Thích / bỏ thích | [App.jsx:61](src/App.jsx#L61) |
| `xuLyBinhLuan` | Thêm bình luận | [App.jsx:101](src/App.jsx#L101) |
| `xuLySuaBaiViet` | Lưu nội dung đã sửa | [App.jsx:117](src/App.jsx#L117) |
| `xuLyXoaBaiViet` | Xóa bài | [App.jsx:123](src/App.jsx#L123) |
| `khoiPhucDuLieuMau` | Về dữ liệu ban đầu | [App.jsx:127](src/App.jsx#L127) |
| `chuyenManHinh` | Đổi màn hình | [App.jsx:133](src/App.jsx#L133) |
| `moTrangCaNhan` | Mở trang cá nhân | [App.jsx:138](src/App.jsx#L138) |
| `xuLyDoiTuKhoa` | Khi gõ tìm kiếm | [App.jsx:142](src/App.jsx#L142) |
| `xuLyDangBai` | Thêm bài viết mới vào đầu danh sách | [App.jsx:70](src/App.jsx#L70) |
| `moKhungDangBai` | Bấm "✏️ Đăng bài" ở menu trái: về bảng tin, đưa con trỏ vào ô nhập | [App.jsx:92](src/App.jsx#L92) |
| `xuLyBamHashtag` | Bấm 1 hashtag: lọc bảng tin theo hashtag đó | [App.jsx:153](src/App.jsx#L153) |
| `batDauSua` / `luuChinhSua` / `xoaBaiViet` | Sửa, xóa trong thẻ bài viết | [PostCard.jsx:29](src/components/PostCard.jsx#L29) / [34](src/components/PostCard.jsx#L34) / [42](src/components/PostCard.jsx#L42) |
| `xuLyGui` | Gửi bình luận | [KhungBinhLuan.jsx:16](src/components/KhungBinhLuan.jsx#L16) |
| `xuLyDang`, `xuLyBanPhim` | Đăng bài (bấm nút hoặc Ctrl + Enter) | [KhungDangBai.jsx:22](src/components/KhungDangBai.jsx#L22), [KhungDangBai.jsx:30](src/components/KhungDangBai.jsx#L30) |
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

Component là **một hàm JavaScript trả về giao diện (JSX)**. Mỗi component giống một miếng Lego: viết một lần, dùng nhiều chỗ. Ví dụ `PostCard` được dùng ở cả bảng tin ([NewsFeed.jsx:85](src/components/NewsFeed.jsx#L85)) lẫn trang cá nhân ([TrangCaNhan.jsx:82](src/components/TrangCaNhan.jsx#L82)) mà không phải viết lại. Tên component **bắt buộc viết hoa chữ cái đầu**, để React phân biệt với thẻ HTML thường như `<div>`.

### 3.2. Props: dữ liệu cha truyền cho con

Props giống **tham số của hàm**:

- **Cha truyền:** [NewsFeed.jsx:85](src/components/NewsFeed.jsx#L85): `<PostCard key={post.id} post={post} tuKhoa={tuKhoa} ... />`
- **Con nhận:** [PostCard.jsx:14](src/components/PostCard.jsx#L14): `function PostCard({ post, tuKhoa = "", bayGio, onLike, ... })`

Có hai điều cần nhớ:

1. **Props là chỉ đọc.** Con không được sửa props. Muốn đổi thì phải nhờ cha.
2. **Props có thể là hàm.** Khi cha truyền một hàm xuống (gọi là **callback**), con có thể gọi hàm đó để "báo cáo" lên cha.

📍 *Theo dấu đường đi của `onLike`:*
1. [App.jsx:61](src/App.jsx#L61): `App` viết hàm `handleLike`.
2. [App.jsx:161](src/App.jsx#L161): gói vào `hanhDongBaiViet` với tên `onLike`.
3. [App.jsx:214](src/App.jsx#L214): truyền xuống `NewsFeed`.
4. [NewsFeed.jsx:85](src/components/NewsFeed.jsx#L85): `NewsFeed` chuyển tiếp xuống `PostCard`.
5. [PostCard.jsx:168](src/components/PostCard.jsx#L168): `PostCard` gọi `onClick={() => onLike(post.id)}`, và hàm `handleLike` ở `App` chạy.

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
2. [App.jsx:174-175](src/App.jsx#L174-L175): truyền giá trị và hàm `xuLyDoiTuKhoa` xuống `DauTrang`.
3. [DauTrang.jsx:94-99](src/components/DauTrang.jsx#L94-L99): `DauTrang` chuyển tiếp xuống `ThanhTimKiem`.
4. [ThanhTimKiem.jsx:60-61](src/components/ThanhTimKiem.jsx#L60-L61): ô nhập dùng `value={tuKhoa}` và `onChange={xuLyNhap}`.
5. [ThanhTimKiem.jsx:26](src/components/ThanhTimKiem.jsx#L26): khi gõ, gọi `khiDoiTuKhoa(...)` để báo ngược lên `App`.
6. [App.jsx:142-149](src/App.jsx#L142-L149): `App` cập nhật state.
7. [App.jsx:44](src/App.jsx#L44): `App` lọc lại bài viết → [App.jsx:205-207](src/App.jsx#L205-L207) truyền kết quả xuống `NewsFeed`.

**Ví dụ thứ hai:** state `posts` ([App.jsx:23](src/App.jsx#L23)) nằm ở `App`, vì rất nhiều nơi cần đến nó: bảng tin, trang cá nhân, trang thành viên, thông báo, gợi ý tìm kiếm. Mọi thay đổi (thích, bình luận, sửa, xóa) đều đi qua các hàm ở [App.jsx:61-131](src/App.jsx#L61-L131).

### 3.5. Đặt state ở đâu? State chung và state cục bộ

Quy tắc: **đặt state ở chỗ thấp nhất mà mọi nơi cần nó đều với tới được.**

- Dữ liệu **nhiều nơi cần** → đặt ở cha chung `App` ([App.jsx:23-33](src/App.jsx#L23-L33)). Ví dụ: `posts`, `tuKhoaTimKiem`, `manHinh`, `cheDoToi`.
- Dữ liệu **chỉ một component cần** → để ngay trong component đó (state cục bộ):
  - [PostCard.jsx:16-18](src/components/PostCard.jsx#L16-L18): `dangSua`, `dangMoBinhLuan`. Mở bình luận ở bài này không ảnh hưởng bài khác.
  - [KhungBinhLuan.jsx:12](src/components/KhungBinhLuan.jsx#L12): `noiDungMoi`, chữ đang gõ dở, chưa gửi.
  - [ThanhTimKiem.jsx:15](src/components/ThanhTimKiem.jsx#L15): `dangMoGoiY`. [MenuTuyChon.jsx:9](src/components/MenuTuyChon.jsx#L9): `dangMo`.
  - [KhungDangBai.jsx:15](src/components/KhungDangBai.jsx#L15): `noiDung`, chữ đang gõ trong khung đăng bài, chưa đăng.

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
- Ô sửa bài: [PostCard.jsx:124-125](src/components/PostCard.jsx#L124-L125)
- Ô chọn sắp xếp: [NewsFeed.jsx:49-50](src/components/NewsFeed.jsx#L49-L50)

### 3.7. Derived Data: dữ liệu dẫn xuất (tính ra, không cần lưu) ⭐

Xem [App.jsx:43-46](src/App.jsx#L43-L46):

```js
const baiVietSauTimKiem = locBaiViet(posts, tuKhoaTimKiem);
const baiVietSauLoc = locTheoBoLoc(baiVietSauTimKiem, boLoc, ...);
const baiVietHienThi = sapXepBaiViet(baiVietSauLoc, kieuSapXep);
```

Danh sách bài viết hiển thị **không phải là state**. Nó được **tính ra từ các state có sẵn** mỗi lần render.

**Tại sao không lưu thành state riêng?** Nếu lưu thì có hai bản dữ liệu, và phải tự giữ cho chúng khớp nhau. Lỡ quên là lỗi: ví dụ bấm Thích xong mà danh sách đã lọc vẫn hiện số like cũ. Tính trực tiếp thì luôn đúng.

> **Quy tắc:** cái gì tính được từ state hoặc props có sẵn thì **không cần** tạo state, và **không cần** `useEffect`.

Những chỗ khác cũng dùng kiểu này:
- `danhSachNguoiDung`: [App.jsx:43](src/App.jsx#L43)
- `danhSachThongBao`: [DauTrang.jsx:40](src/components/DauTrang.jsx#L40)
- `laBaiCuaToi`: [PostCard.jsx:21](src/components/PostCard.jsx#L21)
- `danhSachGoiY`: [ThanhTimKiem.jsx:22](src/components/ThanhTimKiem.jsx#L22)

### 3.8. Cập nhật state bất biến (immutable): không sửa trực tiếp

React so sánh **object cũ với object mới** để biết có gì thay đổi. Nếu sửa thẳng vào object cũ (`post.likes++`) thì object vẫn là object cũ, React tưởng không có gì đổi nên không vẽ lại.

Vì vậy luôn **tạo bản sao mới**:

| Việc cần làm | Cách viết | Dòng |
|---|---|---|
| Sửa 1 bài (thích) | `prev.map(post => post.id === id ? { ...post, daThich: ..., likes: ... } : post)` | [App.jsx:62-66](src/App.jsx#L62-L66) |
| Thêm bình luận | `{ ...post, binhLuan: [...post.binhLuan, binhLuanMoi] }` | [App.jsx:112](src/App.jsx#L112) |
| Sửa nội dung | `{ ...post, content: noiDungMoi, daChinhSua: true }` | [App.jsx:119](src/App.jsx#L119) |
| Xóa 1 bài | `prev.filter(post => post.id !== id)` | [App.jsx:124](src/App.jsx#L124) |
| Sắp xếp | `[...danhSach].sort(...)`, vì `sort()` sửa luôn mảng gốc nên phải sao chép trước | [xuLyBaiViet.js:23](src/tienIch/xuLyBaiViet.js#L23) |

Dấu `...` (spread) nghĩa là "chép hết các thuộc tính cũ sang, rồi ghi đè phần thay đổi".

**`setPosts(prev => ...)` là gì?** Đây là cách cập nhật dựa trên **giá trị mới nhất** của state (functional update). Nó an toàn khi giá trị mới phụ thuộc vào giá trị cũ.

### 3.9. Conditional Rendering: hiển thị có điều kiện

Có hai cách viết:

- `{dieuKien && <ThanhPhan />}`: đúng thì hiện, sai thì thôi.
  - [PostCard.jsx:118](src/components/PostCard.jsx#L118): `{laBaiCuaToi && <MenuTuyChon />}`, chỉ bài của mình mới có nút "⋯".
  - [PostCard.jsx:176](src/components/PostCard.jsx#L176): `{dangMoBinhLuan && <KhungBinhLuan />}`.
- `{dieuKien ? <A /> : <B />}`: chọn một trong hai.
  - [PostCard.jsx:121](src/components/PostCard.jsx#L121): đang sửa thì hiện ô sửa, không thì hiện nội dung bài.
  - [PostCard.jsx:167](src/components/PostCard.jsx#L167): đổi class nút Thích theo `post.daThich`.

Chuyển màn hình cũng là conditional rendering: [App.jsx:194](src/App.jsx#L194), [App.jsx:220](src/App.jsx#L220), [App.jsx:224](src/App.jsx#L224).

### 3.10. Danh sách và `key`

Dùng `map()` để biến mảng dữ liệu thành mảng giao diện. Mỗi phần tử cần một `key` **duy nhất và ổn định** (thường là `id`), để khi thêm, xóa hay sắp xếp, React biết thẻ nào ứng với dữ liệu nào. Ví dụ [NewsFeed.jsx:85](src/components/NewsFeed.jsx#L85): `key={post.id}`.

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
| [App.jsx:50-52](src/App.jsx#L50-L52) | Tiêu đề tab trình duyệt (`document.title`) |
| [App.jsx:55-57](src/App.jsx#L55-L57) | Thuộc tính `data-giao-dien` trên thẻ `<html>` (để CSS đổi sáng/tối) |
| [useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30) | `localStorage`: state đổi thì ghi lại |
| [useDongHo.js:11-17](src/tienIch/useDongHo.js#L11-L17) | Hẹn giờ `setInterval`. Cleanup bằng `clearInterval` ở dòng 16 |
| [useBamRaNgoai.js:11-25](src/tienIch/useBamRaNgoai.js#L11-L25) | Sự kiện bấm chuột trên `document`. Cleanup bằng `removeEventListener` ở dòng 24 |
| [NewsFeed.jsx:22-25](src/components/NewsFeed.jsx#L22-L25) | In log setup/cleanup để quan sát mount/unmount (bài buổi 5) |

**Các chỗ dự án KHÔNG dùng `useEffect` (cũng là đúng):**
- **Lọc, sắp xếp bài viết** → tính trực tiếp khi render ([App.jsx:43-46](src/App.jsx#L43-L46)).
- **Bấm Thích, gửi bình luận, chuyển màn hình** → xử lý ngay trong hàm `onClick` / `onSubmit` ([App.jsx:61-149](src/App.jsx#L61-L149)).

**Tại sao phải có cleanup?** Nếu không gỡ hẹn giờ hay gỡ sự kiện khi component biến mất, chúng vẫn chạy ngầm mãi: tốn bộ nhớ và có thể gây lỗi.

### 3.12. `useRef`: móc vào thẻ HTML thật

Xem [ThanhTimKiem.jsx:18](src/components/ThanhTimKiem.jsx#L18): `const khungTimKiem = useRef(null)`, rồi gắn vào thẻ bằng `ref={khungTimKiem}`. Sau đó `khungTimKiem.current` chính là thẻ `<div>` thật trên trang.

Dự án dùng nó để kiểm tra "chỗ vừa bấm có nằm **bên trong** khung không" ([useBamRaNgoai.js:15](src/tienIch/useBamRaNgoai.js#L15): `phanTu.contains(suKien.target)`). Nếu không thì đóng menu.

Khác với state, thay đổi `ref.current` **không** làm giao diện vẽ lại.

**Ví dụ thứ hai: ref truyền qua props.** `App` tạo ref ở [App.jsx:39](src/App.jsx#L39) rồi truyền xuống `KhungDangBai` với tên `thamChieuONhap` ([App.jsx:203](src/App.jsx#L203)). `KhungDangBai` gắn nó vào ô nhập ở [KhungDangBai.jsx:46](src/components/KhungDangBai.jsx#L46). Nhờ vậy khi bấm "✏️ Đăng bài" ở menu trái, `App` gọi được `oNhapDangBai.current.focus()` để đưa con trỏ chuột vào ô nhập ([App.jsx:96](src/App.jsx#L96)).

### 3.13. Custom Hook: tự đóng gói logic để dùng lại

Khi một đoạn logic có dùng hook (useState, useEffect...) được lặp lại ở nhiều nơi, ta gom nó thành **một hàm tên bắt đầu bằng `use`**. Ví dụ:

- `useBamRaNgoai` được dùng lại ở **3 chỗ**:
  - Ô gợi ý tìm kiếm: [ThanhTimKiem.jsx:19](src/components/ThanhTimKiem.jsx#L19)
  - Menu header: [DauTrang.jsx:37](src/components/DauTrang.jsx#L37)
  - Menu "⋯": [MenuTuyChon.jsx:13](src/components/MenuTuyChon.jsx#L13)
- `useLuuTru` được dùng **2 lần**: [App.jsx:23](src/App.jsx#L23) cho `posts` và [App.jsx:24](src/App.jsx#L24) cho `cheDoToi`.
- `useDongHo` được dùng ở [App.jsx:36](src/App.jsx#L36).

Tên bắt buộc bắt đầu bằng `use` để React (và ESLint) biết đây là hook, và kiểm tra luật của hook (chỉ gọi ở cấp cao nhất của component, không gọi trong `if` hay vòng lặp).

### 3.14. Lazy initializer: giá trị ban đầu tính một lần

Xem [useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20): `useState(() => { ...đọc localStorage... })`. Khi truyền **một hàm** vào `useState`, React chỉ chạy hàm đó **ở lần render đầu tiên**. Nhờ vậy không phải đọc localStorage lại mỗi lần render.

### 3.15. Rest / Spread props: gom và chuyển tiếp props

Có ba bước:

1. [App.jsx:160-168](src/App.jsx#L160-L168): `App` gom các props mà mọi `PostCard` đều cần vào một object `hanhDongBaiViet`.
2. [App.jsx:214](src/App.jsx#L214): rải ra bằng `{...hanhDongBaiViet}` (spread), tức là biến object thành từng props riêng.
3. [NewsFeed.jsx:20](src/components/NewsFeed.jsx#L20): `...hanhDongBaiViet` (rest), tức là "gom tất cả props còn lại vào một object". Sau đó [NewsFeed.jsx:85](src/components/NewsFeed.jsx#L85) chuyển tiếp xuống `PostCard`.

Cách này giúp không phải viết lại 6 props ở mỗi tầng. `TrangCaNhan` cũng làm y như vậy ([TrangCaNhan.jsx:10](src/components/TrangCaNhan.jsx#L10), [TrangCaNhan.jsx:82](src/components/TrangCaNhan.jsx#L82)).

> Truyền props qua nhiều tầng như vậy gọi là **prop drilling**. Khi dự án lớn hơn có thể thay bằng **React Context**. Dự án này chưa cần.

---

## Phần 4. Từng chức năng chạy như thế nào

### 🔍 Tìm kiếm (phần 2)
1. Người dùng gõ vào ô → [ThanhTimKiem.jsx:25-28](src/components/ThanhTimKiem.jsx#L25-L28) gọi `khiDoiTuKhoa(chữ vừa gõ)`.
2. Hàm đó chính là `xuLyDoiTuKhoa` của `App` ([App.jsx:142-149](src/App.jsx#L142-L149)) → `setTuKhoaTimKiem(...)`, đồng thời chuyển về bảng tin và hiện bảng tin nếu đang ẩn.
3. `App` render lại → `locBaiViet(posts, tuKhoaTimKiem)` ([App.jsx:44](src/App.jsx#L44)) tính ra danh sách mới → truyền xuống `NewsFeed`.
4. `locBaiViet` ([xuLyChuoi.js:24-44](src/tienIch/xuLyChuoi.js#L24-L44)) gọi `boDauTiengViet` ([xuLyChuoi.js:10-18](src/tienIch/xuLyChuoi.js#L10-L18)) để tìm không cần gõ dấu. `normalize("NFD")` tách "ọ" thành "o" + dấu, rồi xóa phần dấu; "đ" đổi riêng thành "d".
5. Gõ bắt đầu bằng `@` thì chỉ tìm theo username ([xuLyChuoi.js:31-35](src/tienIch/xuLyChuoi.js#L31-L35)).
6. `ToSangTuKhoa` ([ToSangTuKhoa.jsx:8-42](src/components/ToSangTuKhoa.jsx#L8-L42)) tìm vị trí từ khóa trong bản không dấu, rồi bọc đúng đoạn đó của bản gốc trong thẻ `<mark>` (tô vàng) ở dòng 31.
7. Ô gợi ý hiện tối đa 5 người dùng ([xuLyChuoi.js:65](src/tienIch/xuLyChuoi.js#L65)). Bấm vào một người → [ThanhTimKiem.jsx:30-34](src/components/ThanhTimKiem.jsx#L30-L34) mở trang cá nhân người đó.

### 📌 Header (phần 1)
- Thanh công cụ dùng CSS `position: sticky; top: 0` ([index.css:756-757](src/index.css#L756-L757)) nên dính trên cùng khi cuộn.
- Thông báo và menu tài khoản dùng **một state** `menuDangMo` ([DauTrang.jsx:33](src/components/DauTrang.jsx#L33)) nhận giá trị `null`, `"thongBao"` hoặc `"taiKhoan"`, thay vì hai biến true/false. Nhờ vậy chắc chắn chỉ một menu mở tại một thời điểm. Hàm bật/tắt ở [DauTrang.jsx:43-48](src/components/DauTrang.jsx#L43-L48).
- Bấm ra ngoài thì đóng menu nhờ `useBamRaNgoai` ([DauTrang.jsx:37](src/components/DauTrang.jsx#L37)).

### 👍 Thích dạng bật / tắt
Mỗi bài có thêm trường `daThich` ([posts.js:16](src/data/posts.js#L16)). Hàm `handleLike` ([App.jsx:61-67](src/App.jsx#L61-L67)) đảo ngược nó (`!post.daThich`): đang thích thì trừ 1 like, chưa thích thì cộng 1. Nút đổi chữ và đổi màu dựa vào `post.daThich` ([PostCard.jsx:165-172](src/components/PostCard.jsx#L165-L172)).

### 💬 Bình luận
1. Bấm "💬 Bình luận" để mở hoặc đóng ([PostCard.jsx:158](src/components/PostCard.jsx#L158)).
2. Gõ chữ: `KhungBinhLuan` giữ chữ đang gõ trong state `noiDungMoi` ([KhungBinhLuan.jsx:12](src/components/KhungBinhLuan.jsx#L12)).
3. Khi gửi, `preventDefault()` chặn form tải lại trang ([KhungBinhLuan.jsx:17](src/components/KhungBinhLuan.jsx#L17)), rồi gọi `khiGuiBinhLuan(...)`.
4. Callback đi ngược lên:
   - [KhungBinhLuan.jsx:19](src/components/KhungBinhLuan.jsx#L19): `KhungBinhLuan` gọi callback.
   - [PostCard.jsx:180](src/components/PostCard.jsx#L180): `PostCard` gắn thêm `post.id`.
   - [App.jsx:101-115](src/App.jsx#L101-L115): `App.xuLyBinhLuan` tạo bình luận mới và thêm vào mảng `binhLuan` (bản sao mới).

### ✏️ Sửa / 🗑️ Xóa bài của mình
- Kiểm tra bài của mình: [PostCard.jsx:21](src/components/PostCard.jsx#L21). Chỉ khi đúng mới hiện nút "⋯" ([PostCard.jsx:118](src/components/PostCard.jsx#L118)).
- **Sửa:**
  1. [PostCard.jsx:29-32](src/components/PostCard.jsx#L29-L32): bật chế độ sửa.
  2. [PostCard.jsx:121-140](src/components/PostCard.jsx#L121-L140): hiện ô sửa.
  3. [PostCard.jsx:34-40](src/components/PostCard.jsx#L34-L40): lưu, gọi `onSua`.
  4. [App.jsx:117-121](src/App.jsx#L117-L121): `App` cập nhật nội dung và gắn `daChinhSua: true`, nên bài hiện chữ "Đã chỉnh sửa" ([PostCard.jsx:108](src/components/PostCard.jsx#L108)).
- **Xóa:** [PostCard.jsx:42-46](src/components/PostCard.jsx#L42-L46) hỏi `window.confirm` trước, rồi gọi `onXoa(id)` → [App.jsx:123-125](src/App.jsx#L123-L125) dùng `filter` bỏ bài đó.

### 🕒 Thời gian "5 phút trước"
- Mỗi bài lưu `thoiGianDang` dạng số mili giây ([posts.js:118](src/data/posts.js#L118)).
- `thoiGianTuongDoi` ([thoiGian.js:18-28](src/tienIch/thoiGian.js#L18-L28)) lấy giờ hiện tại trừ đi giờ đăng → "Vừa xong", "x phút trước", "x giờ trước", "Hôm qua"...
- `useDongHo` ([useDongHo.js:8-20](src/tienIch/useDongHo.js#L8-L20)) cập nhật `bayGio` mỗi 60 giây → `App` render lại → chữ tự đổi mà không cần F5.
- Hiển thị ở [PostCard.jsx:83-85](src/components/PostCard.jsx#L83-L85). Rê chuột vào để xem ngày giờ đầy đủ (thuộc tính `title`).

### ✏️ Đăng bài viết
1. **Gõ nội dung:** `KhungDangBai` giữ chữ đang gõ trong state cục bộ `noiDung` ([KhungDangBai.jsx:15](src/components/KhungDangBai.jsx#L15)). Ô nhập là controlled input ([KhungDangBai.jsx:47-48](src/components/KhungDangBai.jsx#L47-L48)). Có bộ đếm ký tự tối đa 500 ký tự.
2. **Nút Đăng bị khóa khi ô trống:** `coTheDang` là dữ liệu dẫn xuất ([KhungDangBai.jsx:19](src/components/KhungDangBai.jsx#L19)), được dùng ở `disabled={!coTheDang}` ([KhungDangBai.jsx:61](src/components/KhungDangBai.jsx#L61)).
3. **Bấm "📤 Đăng bài" hoặc Ctrl + Enter:** `xuLyDang` ([KhungDangBai.jsx:22-27](src/components/KhungDangBai.jsx#L22-L27)) chặn form tải lại trang, gọi callback `khiDangBai(noiDung)` báo lên App, rồi xóa trắng ô nhập.
4. **App tạo bài viết mới** trong `xuLyDangBai` ([App.jsx:70-89](src/App.jsx#L70-L89)):
   - Lấy tên, tên đăng nhập, ảnh từ `nguoiDungHienTai`.
   - `id` và `thoiGianDang` dùng `Date.now()` (số mili giây hiện tại, không bao giờ trùng).
   - `likes: 0`, `daThich: false`, `binhLuan: []`.
5. **Thêm vào đầu danh sách** bằng mảng mới: `setPosts(prev => [baiVietMoi, ...prev])` ([App.jsx:82](src/App.jsx#L82)). Đây là cập nhật bất biến: không dùng `push` vì `push` sửa mảng cũ.
6. **Bỏ tìm kiếm và bộ lọc** ([App.jsx:85-88](src/App.jsx#L85-L88)) để chắc chắn thấy ngay bài vừa đăng ở đầu bảng tin.
7. Bài mới **tự lưu vào localStorage** (nhờ `useLuuTru`), có nút "⋯" để sửa/xóa vì là bài của mình, và thời gian hiện "Vừa xong".

**Nút "✏️ Đăng bài" ở menu trái** ([LeftSidebar.jsx:43](src/components/LeftSidebar.jsx#L43)) gọi `moKhungDangBai` ([App.jsx:92-99](src/App.jsx#L92-L99)): chuyển về màn hình bảng tin, rồi dùng `setTimeout` đợi React vẽ xong khung đăng bài mới đưa con trỏ vào ô nhập.

### #️⃣ Hashtag: luồng đi từ A đến Z

**Chức năng:** trong bài viết có `#react` thì chữ đó tự thành màu xanh và bấm được. Bấm vào thì bảng tin chỉ còn các bài có `#react`. Bên phải có ô "🔥 Hashtag nổi bật" xếp hạng 5 hashtag có nhiều bài nhất, và bấm vào đó cũng lọc như vậy.

**Ý tưởng chính:** bấm hashtag **coi như gõ "#react" vào ô tìm kiếm**. Vì vậy mình **tái sử dụng** toàn bộ chức năng tìm kiếm đã có, không phải viết thêm bộ lọc mới.

#### Sơ đồ cây component (ai truyền gì cho ai)

```
App  (giữ state: posts, tuKhoaTimKiem, boLoc  — dòng 23, 29, 31)
 │   (tự tính: hashtagNoiBat = demHashtag(posts) — dòng 47)
 │   (hàm: xuLyBamHashtag — dòng 153)
 │
 ├── NewsFeed            nhận {...hanhDongBaiViet} (có onBamHashtag)   App.jsx:214
 │    └── PostCard       nhận onBamHashtag                             PostCard.jsx:14
 │         └── NoiDungBaiViet   nhận khiBamHashtag={onBamHashtag}      PostCard.jsx:144
 │                └── <button className="hashtag" onClick=...>         NoiDungBaiViet.jsx:20-28
 │
 ├── TrangCaNhan         cũng nhận {...hanhDongBaiViet}                App.jsx:230
 │    └── PostCard → NoiDungBaiViet  (giống trên)
 │
 └── RightSidebar        nhận hashtagNoiBat, tuKhoaTimKiem, khiBamHashtag   App.jsx:234-238
      └── <button className="muc-hashtag" onClick=...>                RightSidebar.jsx:86-97
```

Mũi tên đi **xuống** là **props** (dữ liệu và hàm). Khi bấm, dữ liệu đi **ngược lên** bằng cách con **gọi hàm** mà cha đã truyền.

#### Bước 1: Dữ liệu (chỗ hashtag được viết ra)
Hashtag chỉ là chữ nằm trong `content` của bài viết, ví dụ [posts.js:14](src/data/posts.js#L14): `"Hôm nay bắt đầu học React! #react #hocreact"`. **Không cần thêm trường mới** vào object bài viết. Bài đăng mới cũng vậy: gõ `#chủđề` vào ô đăng bài là xong (gợi ý ở [KhungDangBai.jsx:60](src/components/KhungDangBai.jsx#L60)).

#### Bước 2: Nhận ra hashtag trong chữ (hàm thuần, không phải React)
- [hashtag.js:16](src/tienIch/hashtag.js#L16) `MAU_HASHTAG = /#[\p{L}\p{M}\p{N}_]+/gu`: regex nghĩa là "dấu `#`, sau đó là 1 hoặc nhiều chữ cái / số / gạch dưới". `\p{L}` hiểu cả chữ có dấu như "giáng".
- [hashtag.js:22](src/tienIch/hashtag.js#L22) `TACH_HASHTAG`: cùng mẫu nhưng có ngoặc `( )`. Nhờ ngoặc mà `split()` **giữ lại** hashtag trong kết quả.
- [hashtag.js:26-29](src/tienIch/hashtag.js#L26-L29) `layHashtag`: `match` lấy hết hashtag (không có thì `match` trả `null`, nên `?? []` đổi thành mảng rỗng), rồi `map` đổi chữ thường.

#### Bước 3: Vẽ hashtag thành nút bấm (component `NoiDungBaiViet`)
- [PostCard.jsx:141-145](src/components/PostCard.jsx#L141-L145): `PostCard` không tự vẽ nội dung nữa mà giao cho con `NoiDungBaiViet`, truyền 3 props: `noiDung`, `tuKhoa` (để tô vàng), và **hàm** `khiBamHashtag={onBamHashtag}`.
- [NoiDungBaiViet.jsx:14](src/components/NoiDungBaiViet.jsx#L14): `noiDung.split(TACH_HASHTAG)` cắt `"Học #react vui"` thành `["Học ", "#react", " vui"]`. **Vị trí lẻ (1, 3, 5…) luôn là hashtag.**
- [NoiDungBaiViet.jsx:18-31](src/components/NoiDungBaiViet.jsx#L18-L31): `map` qua từng đoạn. Đoạn lẻ (`viTri % 2 === 1`) thì vẽ `<button className="hashtag">`, đoạn chẵn thì vẽ chữ thường. Đây là **conditional rendering** (toán tử `? :`) bên trong **`map` + `key`**.

#### Bước 4: Bấm hashtag trong bài viết → con báo lên cha (callback đi ngược lên)
1. [NoiDungBaiViet.jsx:24](src/components/NoiDungBaiViet.jsx#L24): `onClick={() => khiBamHashtag(doan.toLowerCase())}`. Con **gọi hàm của cha**, gửi kèm dữ liệu `"#react"`.
2. `khiBamHashtag` chính là `onBamHashtag` mà `PostCard` nhận ([PostCard.jsx:14](src/components/PostCard.jsx#L14)) và chuyển tiếp xuống ([PostCard.jsx:144](src/components/PostCard.jsx#L144)).
3. `onBamHashtag` lại chính là `xuLyBamHashtag` của App, được gói trong object `hanhDongBaiViet` ([App.jsx:166](src/App.jsx#L166)), rồi đi qua `NewsFeed` bằng **rest/spread props** ([App.jsx:214](src/App.jsx#L214) → [NewsFeed.jsx:20](src/components/NewsFeed.jsx#L20) → [NewsFeed.jsx:85](src/components/NewsFeed.jsx#L85)).
4. Kết quả: bấm ở tận cháu chắt `NoiDungBaiViet` nhưng **hàm chạy là của `App`**. Đây là cách **con đưa dữ liệu lại cho cha**.

> 💡 Một hàm đi qua 4 tầng và đổi 2 lần tên: `xuLyBamHashtag` (App) → `onBamHashtag` (NewsFeed, PostCard) → `khiBamHashtag` (NoiDungBaiViet). Tên prop do **người nhận** tự đặt, còn **giá trị bên trong vẫn là cùng một hàm**.

#### Bước 5: App xử lý (state đổi ở cha)
[App.jsx:153-157](src/App.jsx#L153-L157):
```js
function xuLyBamHashtag(hashtag) {
  xuLyDoiTuKhoa(hashtag);   // dòng 154: tái sử dụng hàm tìm kiếm có sẵn
  setBoLoc("tatCa");         // dòng 155: bỏ bộ lọc "Đã thích"/"Bài của tôi" để không sót bài
  window.scrollTo({ top: 0, behavior: "smooth" }); // dòng 156: cuộn lên đầu trang
}
```
`xuLyDoiTuKhoa` ([App.jsx:142-149](src/App.jsx#L142-L149)) làm 3 việc: `setTuKhoaTimKiem("#react")`, `setShowFeed(true)` (bảng tin đang ẩn thì hiện lại), `setManHinh({ loai: "bangTin" })` (đang ở trang cá nhân thì quay về bảng tin).

#### Bước 6: State đổi → React vẽ lại → mọi nơi tự cập nhật (**Lifting State Up**)
Chỉ **một** state `tuKhoaTimKiem` ([App.jsx:29](src/App.jsx#L29)) đổi, nhưng 4 chỗ cùng đổi theo vì đều nhận nó qua props:
| Chỗ | Nhận `tuKhoaTimKiem` thế nào | Thấy gì |
|---|---|---|
| Ô tìm kiếm trên header | [App.jsx:174](src/App.jsx#L174) | Ô hiện chữ `#react` |
| Danh sách bài | `locBaiViet(posts, tuKhoaTimKiem)` [App.jsx:44](src/App.jsx#L44), lọc theo nội dung ở [xuLyChuoi.js:38-43](src/tienIch/xuLyChuoi.js#L38-L43) | Chỉ còn 3/7 bài |
| Chữ trong bài | `tuKhoa={tuKhoaTimKiem}` [App.jsx:207](src/App.jsx#L207) | `#react` được tô vàng |
| Ô Hashtag nổi bật | [App.jsx:236](src/App.jsx#L236) → so sánh ở [RightSidebar.jsx:88](src/components/RightSidebar.jsx#L88) | Dòng `#react` đổi sang màu xanh (`dang-chon`) |

Đây chính là lý do state phải đặt ở `App`: `ThanhTimKiem`, `NewsFeed`, `RightSidebar` là **anh em**, không phải cha con, nên state phải nằm ở **cha chung** là `App`.

#### Bước 7: Ô "🔥 Hashtag nổi bật" (dữ liệu dẫn xuất)
- [App.jsx:47](src/App.jsx#L47): `const hashtagNoiBat = demHashtag(posts);`. **Không phải state**: nó được tính lại mỗi lần render từ `posts`. Vì vậy đăng bài mới có `#react` thì số đếm tự tăng, xóa bài thì tự giảm, không cần `useEffect` hay `setHashtag...` gì cả.
- [hashtag.js:33-49](src/tienIch/hashtag.js#L33-L49) `demHashtag` làm 4 bước:
  1. Dòng 36-43: đi qua từng bài, lấy hashtag của bài, `new Set(...)` để **bỏ trùng** (1 bài ghi `#react` 2 lần vẫn tính 1 bài), rồi cộng vào `bangDem`, ví dụ `{ "#react": 3, "#props": 2 }`.
  2. Dòng 45-46: `Object.entries` đổi object thành mảng `[["#react", 3], ...]`, `map` đổi thành `{ hashtag, soBai }`.
  3. Dòng 47: `sort` theo số bài giảm dần; bằng nhau thì xếp theo ABC (`localeCompare`).
  4. Dòng 48: `slice(0, 5)` lấy 5 cái đầu.
- [App.jsx:234-238](src/App.jsx#L234-L238): App truyền xuống `RightSidebar` 3 props: dữ liệu `hashtagNoiBat`, dữ liệu `tuKhoaTimKiem`, hàm `khiBamHashtag={xuLyBamHashtag}`.
- [RightSidebar.jsx:79-101](src/components/RightSidebar.jsx#L79-L101): chưa có hashtag thì hiện câu nhắc (conditional rendering), có thì `map` ra danh sách. [RightSidebar.jsx:92](src/components/RightSidebar.jsx#L92): `onClick={() => khiBamHashtag(muc.hashtag)}` gọi **đúng hàm** `xuLyBamHashtag` như ở bước 4. **Hai nút khác nhau, cùng một hàm xử lý.**

#### Bảng tóm tắt kỹ thuật từng bước
| Việc | Kỹ thuật | Dòng |
|---|---|---|
| Hashtag nằm trong nội dung, không thêm trường | Dữ liệu tối thiểu | [posts.js:14](src/data/posts.js#L14) |
| Tìm hashtag trong chữ | Regex + `match` / `split` (JavaScript) | [hashtag.js:16-29](src/tienIch/hashtag.js#L16-L29) |
| Đếm top hashtag | Dữ liệu dẫn xuất, hàm thuần | [App.jsx:47](src/App.jsx#L47), [hashtag.js:33-49](src/tienIch/hashtag.js#L33-L49) |
| App đưa hàm xuống con | Props (callback) + rest/spread | [App.jsx:166](src/App.jsx#L166), [App.jsx:237](src/App.jsx#L237) |
| Con bấm → báo lên App | Gọi callback, kèm dữ liệu `"#react"` | [NoiDungBaiViet.jsx:24](src/components/NoiDungBaiViet.jsx#L24), [RightSidebar.jsx:92](src/components/RightSidebar.jsx#L92) |
| App đổi state | `useState` / hàm `set...` | [App.jsx:153-157](src/App.jsx#L153-L157) |
| Nhiều anh em cùng thấy thay đổi | **Lifting State Up** | [App.jsx:29](src/App.jsx#L29) |
| Tô màu hashtag đang chọn | So sánh props → đổi `className` | [RightSidebar.jsx:87-91](src/components/RightSidebar.jsx#L87-L91) |
| Màu sắc | CSS | [index.css:1697-1780](src/index.css#L1697-L1780) |

### 👥 Trang Thành viên và 👤 Trang cá nhân
- Dự án **không dùng thư viện react-router** mà dùng **một state** `manHinh` ([App.jsx:33](src/App.jsx#L33)):
  - `{ loai: "bangTin" }`: bảng tin
  - `{ loai: "thanhVien" }`: danh sách thành viên
  - `{ loai: "caNhan", tenDangNhap: "minhanh" }`: trang cá nhân của một người
- `App` dùng conditional rendering để hiện đúng màn hình ([App.jsx:194-232](src/App.jsx#L194-L232)). Mọi nút điều hướng đều gọi `chuyenManHinh(...)` ([App.jsx:133-136](src/App.jsx#L133-L136)).
- **Danh sách thành viên có file riêng:** [thanhVien.js:6](src/data/thanhVien.js#L6) khai báo 7 thành viên (tên, tên đăng nhập, ảnh, lời giới thiệu). Thành viên **không phụ thuộc vào bài viết**, nên xóa hết bài thì người đó vẫn còn trong danh sách.
- **Thống kê là dữ liệu dẫn xuất:** `layDanhSachNguoiDung(danhSachThanhVien, posts)` ([xuLyChuoi.js:50-62](src/tienIch/xuLyChuoi.js#L50-L62)) đi qua từng thành viên, dùng `filter` lấy bài của người đó, rồi đếm số bài và dùng `reduce` cộng tổng lượt thích. Được gọi ở [App.jsx:43](src/App.jsx#L43).
- `TrangCaNhan` **tái sử dụng** `PostCard` ([TrangCaNhan.jsx:82](src/components/TrangCaNhan.jsx#L82)), nên ở trang cá nhân vẫn thích, bình luận, sửa, xóa được như ở bảng tin.

### 💾 Lưu dữ liệu (localStorage)
- [App.jsx:23](src/App.jsx#L23): `useLuuTru("letters-social:bai-viet", initialPosts)` thay cho `useState(initialPosts)`.
- **Lần đầu tải trang:** [useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20) đọc localStorage. Có dữ liệu thì dùng, không có thì dùng dữ liệu mẫu.
- **Mỗi lần `posts` đổi:** [useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30) ghi lại bằng `JSON.stringify` (localStorage chỉ lưu được chuỗi).
- Nút **"🔄 Khôi phục dữ liệu mẫu"** gọi [App.jsx:127-131](src/App.jsx#L127-L131).
- **Xem bằng F12:** tab **Application** → **Local storage** → chọn địa chỉ trang → xem 2 dòng `letters-social:bai-viet` và `letters-social:che-do-toi`.

### 🗂️ Lọc và sắp xếp
- State `boLoc` và `kieuSapXep` nằm ở `App` ([App.jsx:30-31](src/App.jsx#L30-L31)).
- **Vì sao để ở `App` mà không để trong `NewsFeed`?** Vì nút "Ẩn bảng tin" làm `NewsFeed` bị **unmount** (gỡ khỏi trang), và state bên trong nó sẽ mất theo. Để ở `App` thì ẩn rồi hiện lại vẫn giữ lựa chọn cũ (liên hệ câu 4 buổi 5).
- Thứ tự xử lý: tìm kiếm → lọc → sắp xếp ([App.jsx:44-46](src/App.jsx#L44-L46)). Hàm sắp xếp ở [xuLyBaiViet.js:22-33](src/tienIch/xuLyBaiViet.js#L22-L33), hàm lọc ở [xuLyBaiViet.js:36-44](src/tienIch/xuLyBaiViet.js#L36-L44).

### 🌙 Giao diện sáng / tối
- State `cheDoToi` ([App.jsx:24](src/App.jsx#L24), cũng lưu localStorage) → `useEffect` gắn `data-giao-dien="toi"` lên thẻ `<html>` ([App.jsx:55-57](src/App.jsx#L55-L57)).
- CSS dùng **biến CSS**: màu sáng khai báo ở [index.css:9-15](src/index.css#L9-L15), màu tối ở [index.css:1487](src/index.css#L1487). Chế độ tối chỉ cần đổi giá trị các biến, và các chỗ dùng biến tự đổi màu theo.

### 📱 Responsive cho điện thoại
Phần này **chỉ dùng CSS** ([index.css:1406-1480](src/index.css#L1406-L1480)), không cần JavaScript:
- Ẩn hai sidebar và menu trên header.
- Hiện `ThanhDieuHuongDuoi` cố định ở đáy màn hình (`position: fixed; bottom: 0`).
- Chừa khoảng trống phía dưới để thanh này không che nội dung.

Component thanh dưới ở [ThanhDieuHuongDuoi.jsx:8](src/components/ThanhDieuHuongDuoi.jsx#L8): danh sách nút là một mảng, và các nút được tạo bằng `map()`.

---

## Phần 5. Câu hỏi vấn đáp thường gặp và cách trả lời

**❓ Props và State khác nhau thế nào?**
Props là dữ liệu cha truyền cho con, con chỉ được đọc ([PostCard.jsx:14](src/components/PostCard.jsx#L14)). State là dữ liệu riêng của component, thay đổi bằng hàm `set...` và mỗi lần đổi thì giao diện vẽ lại ([PostCard.jsx:16](src/components/PostCard.jsx#L16)).

**❓ Lifting State Up là gì? Cho ví dụ trong dự án.**
Là đưa state lên component cha chung khi nhiều component con cần dùng chung. Ví dụ: `tuKhoaTimKiem` đặt ở `App` ([App.jsx:29](src/App.jsx#L29)) vì `ThanhTimKiem` cần để nhập còn `NewsFeed` cần để hiển thị kết quả, mà hai component này không phải cha con với nhau.

**❓ Con muốn thay đổi dữ liệu của cha thì làm sao?**
Cha truyền xuống một hàm (callback) qua props. Con gọi hàm đó, kèm dữ liệu cần thiết. Ví dụ `PostCard` gọi `onLike(post.id)` ([PostCard.jsx:168](src/components/PostCard.jsx#L168)), thực chất là chạy `handleLike` của `App` ([App.jsx:61](src/App.jsx#L61)).

**❓ Tại sao danh sách bài viết đã lọc không phải là state?**
Vì nó tính được từ `posts` và `tuKhoaTimKiem` ([App.jsx:43-46](src/App.jsx#L43-L46)). Lưu thêm state thì phải tự đồng bộ hai bản dữ liệu, rất dễ sai lệch. Tính trực tiếp khi render thì luôn đúng.

**❓ Tại sao phải viết `{ ...post, likes: ... }` mà không sửa thẳng `post.likes++`?**
Vì React so sánh tham chiếu: object cũ bị sửa vẫn là object cũ, React không nhận ra thay đổi nên không render lại. Phải tạo object mới ([App.jsx:64](src/App.jsx#L64)).

**❓ Tại sao phải `[...danhSach].sort()` mà không `danhSach.sort()`?**
Vì `sort()` sửa luôn mảng gốc, mà mảng gốc là state. Không được sửa state trực tiếp, nên phải sao chép trước ([xuLyBaiViet.js:23](src/tienIch/xuLyBaiViet.js#L23)).

**❓ `useEffect` dùng khi nào? Chỗ nào trong dự án không cần `useEffect`?**
Dùng để đồng bộ với thứ ngoài React: tiêu đề tab ([App.jsx:50](src/App.jsx#L50)), localStorage ([useLuuTru.js:24](src/tienIch/useLuuTru.js#L24)), hẹn giờ ([useDongHo.js:11](src/tienIch/useDongHo.js#L11)), sự kiện trên `document` ([useBamRaNgoai.js:11](src/tienIch/useBamRaNgoai.js#L11)). Không cần cho việc tính toán dữ liệu (lọc, sắp xếp) hay xử lý click; những việc đó làm trong lúc render hoặc trong event handler.

**❓ Cleanup trong `useEffect` để làm gì? Cho ví dụ.**
Để dọn dẹp khi component bị gỡ, tránh chạy ngầm và rò rỉ bộ nhớ. Ví dụ `clearInterval` ([useDongHo.js:16](src/tienIch/useDongHo.js#L16)), `removeEventListener` ([useBamRaNgoai.js:24](src/tienIch/useBamRaNgoai.js#L24)).

**❓ Custom hook là gì? Dự án có những hook nào?**
Là hàm tự viết, tên bắt đầu bằng `use`, bên trong dùng các hook của React, để đóng gói logic dùng lại nhiều nơi. Dự án có `useLuuTru` ([useLuuTru.js:10](src/tienIch/useLuuTru.js#L10)), `useDongHo` ([useDongHo.js:8](src/tienIch/useDongHo.js#L8)), `useBamRaNgoai` ([useBamRaNgoai.js:10](src/tienIch/useBamRaNgoai.js#L10)).

**❓ `useRef` khác `useState` thế nào?**
Cả hai đều giữ giá trị giữa các lần render. Nhưng đổi state thì giao diện vẽ lại, còn đổi ref thì không. Dự án dùng ref để nắm thẻ HTML thật ([ThanhTimKiem.jsx:18](src/components/ThanhTimKiem.jsx#L18)), nhằm kiểm tra có bấm ra ngoài menu hay không.

**❓ Tại sao cần `key` khi dùng `map()`?**
Để React nhận ra phần tử nào là phần tử nào khi danh sách thay đổi (thêm, xóa, sắp xếp lại), nhờ đó giữ đúng state cho từng thẻ ([NewsFeed.jsx:85](src/components/NewsFeed.jsx#L85)). Key nên là `id` duy nhất, không nên dùng index.

**❓ Chuyển trang không dùng react-router thì làm thế nào?**
Dùng một state `manHinh` ở `App` ([App.jsx:33](src/App.jsx#L33)) để ghi nhớ đang xem màn hình nào, rồi dùng conditional rendering để hiện component tương ứng ([App.jsx:194-232](src/App.jsx#L194-L232)). Nhược điểm là không có đường dẫn URL riêng cho từng trang, nên không bấm nút Back của trình duyệt được.

**❓ Tại sao F5 không mất dữ liệu?**
Vì `useLuuTru` lưu `posts` vào localStorage mỗi khi nó thay đổi ([useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30)), và lần tải trang sau thì đọc lại từ localStorage làm giá trị ban đầu ([useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20)).

**❓ Vì sao xóa hết bài viết mà người đó vẫn còn trong danh sách thành viên?**
Vì danh sách thành viên nằm ở file riêng [thanhVien.js:6](src/data/thanhVien.js#L6), không tính ra từ bài viết. Chỉ có phần thống kê (số bài, lượt thích) là tính từ bài viết ([xuLyChuoi.js:50-62](src/tienIch/xuLyChuoi.js#L50-L62)), nên xóa hết bài thì người đó vẫn còn, chỉ là 0 bài viết.

**❓ Đăng bài chạy thế nào?**
`KhungDangBai` giữ chữ đang gõ trong state cục bộ. Khi bấm Đăng, nó gọi callback `khiDangBai` báo lên `App`. `App` tạo object bài viết mới rồi gọi `setPosts(prev => [baiVietMoi, ...prev])` để thêm vào đầu danh sách bằng một mảng mới ([App.jsx:70-89](src/App.jsx#L70-L89)).

**❓ Sao không dùng `posts.push(baiVietMoi)`?**
Vì `push` sửa trực tiếp mảng cũ (state), React không nhận ra thay đổi. Phải tạo mảng mới bằng spread `[baiVietMoi, ...prev]`.

**❓ Controlled input là gì?**
Là ô nhập có `value` lấy từ state và `onChange` cập nhật state ([KhungBinhLuan.jsx:55-56](src/components/KhungBinhLuan.jsx#L55-L56)). Nhờ đó React kiểm soát hoàn toàn nội dung ô nhập, ví dụ muốn xóa trắng chỉ cần set state về chuỗi rỗng.

**❓ Bấm hashtag thì chạy thế nào? Dùng kỹ thuật gì?**
Nút hashtag nằm trong `NoiDungBaiViet`, là cháu của `App`. `App` truyền hàm `xuLyBamHashtag` xuống qua props (đổi tên thành `onBamHashtag` rồi `khiBamHashtag`). Khi bấm, con gọi `khiBamHashtag("#react")` ([NoiDungBaiViet.jsx:24](src/components/NoiDungBaiViet.jsx#L24)), tức là chạy hàm của `App` ([App.jsx:153-157](src/App.jsx#L153-L157)). Hàm này đổi state `tuKhoaTimKiem`, nên bảng tin, ô tìm kiếm và ô Hashtag nổi bật cùng cập nhật. Kỹ thuật: **props truyền hàm xuống, callback báo lên, Lifting State Up**.

**❓ Sao không tạo state riêng cho hashtag đang chọn?**
Vì bấm hashtag về bản chất là tìm kiếm theo chữ `#react`. Dùng lại `tuKhoaTimKiem` thì có sẵn ô tìm kiếm hiện chữ, nút ✕ để bỏ lọc, tô vàng, đếm "Tìm thấy 3/7". Thêm state mới thì phải viết lại tất cả những thứ đó (cách làm nếu thầy yêu cầu: [Bài 9 ở Phần 6](#bài-9-dùng-state-riêng-hashtagdangchon-không-đụng-vào-ô-tìm-kiếm)).

**❓ `hashtagNoiBat` có phải state không? Sao không dùng `useEffect` để đếm?**
Không. Nó là dữ liệu dẫn xuất, tính từ `posts` mỗi lần render ([App.jsx:47](src/App.jsx#L47)). `posts` đổi thì nó tự đúng. Dùng `useState` + `useEffect` để đếm là thừa: vừa render 2 lần, vừa có lúc dữ liệu lệch nhau.

**❓ `new Set()` ở [hashtag.js:38](src/tienIch/hashtag.js#L38) để làm gì?**
`Set` là tập hợp không chứa phần tử trùng. Một bài ghi `#react #react` thì chỉ tính 1 bài. Bỏ `new Set` thì sẽ thành đếm **số lần xuất hiện** chứ không phải **số bài**.

**❓ Sao `split` lại cho ra hashtag ở vị trí lẻ?**
Vì regex có ngoặc `( )` ([hashtag.js:22](src/tienIch/hashtag.js#L22)), `split` sẽ chèn phần khớp vào giữa các đoạn: `[chữ, hashtag, chữ, hashtag, chữ]`. Chữ luôn ở vị trí chẵn (kể cả chuỗi rỗng `""` nếu bài bắt đầu bằng hashtag), hashtag luôn ở vị trí lẻ.

---

## Phần 6. Thầy bảo "xóa dòng này, code trường hợp khác"

### 6.1. Cách làm chung (4 câu hỏi tự hỏi trước khi sửa)

Khi thầy chỉ vào một dòng và bảo sửa, đừng sửa ngay. Hãy trả lời 4 câu này, mỗi câu tương ứng một chỗ trong code:

1. **Dữ liệu nằm ở đâu?** Tìm `useState` / `useLuuTru`. Gần như mọi dữ liệu dùng chung đều nằm ở [App.jsx:23-33](src/App.jsx#L23-L33). Dữ liệu riêng một thẻ thì nằm trong component đó (ví dụ [PostCard.jsx:16-18](src/components/PostCard.jsx#L16-L18)).
2. **Ai đổi dữ liệu đó?** Tìm hàm có gọi `set...`. Ví dụ đổi lượt thích là `handleLike` ([App.jsx:61-67](src/App.jsx#L61-L67)). Muốn đổi **cách xử lý** thì sửa ở đây.
3. **Dữ liệu được tính thêm gì?** Tìm phần dữ liệu dẫn xuất ([App.jsx:43-47](src/App.jsx#L43-L47)) và các hàm trong `tienIch/`. Muốn đổi **cách lọc / đếm / sắp xếp** thì sửa ở đây.
4. **Ai hiển thị, ai bấm?** Theo props từ `App` xuống con (`<NewsFeed ...>`, `<RightSidebar ...>`). Muốn đổi **giao diện** hoặc **nút bấm** thì sửa ở component con. Nếu con cần thêm dữ liệu hay hàm mới thì phải **thêm prop ở cả 2 đầu**: chỗ cha truyền và chỗ con nhận (trong `function Con({ ... })`).

> 🧭 **Mẹo nhớ:** sửa **giao diện** → sửa ở con. Sửa **dữ liệu / cách xử lý** → sửa ở `App` hoặc `tienIch`. Con cần thứ cha có → **thêm prop**. Con cần báo cho cha → **truyền hàm xuống, con gọi hàm**.

### 6.2. Bài tập về hashtag (có lời giải)

#### Bài 1: Chỉ hiện top 3 thay vì top 5
- **Sửa ở:** [App.jsx:47](src/App.jsx#L47). Hàm `demHashtag` đã có tham số thứ hai `soLuongToiDa` ([hashtag.js:33](src/tienIch/hashtag.js#L33)), nên chỉ cần truyền thêm số.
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
- **Sửa ở:** [App.jsx:153-157](src/App.jsx#L153-L157). Thêm `if` ở đầu hàm: hashtag bấm vào trùng với từ khóa đang tìm thì xóa từ khóa.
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
- **Xóa** [App.jsx:156](src/App.jsx#L156) (`window.scrollTo(...)`). Xong.

#### Bài 5: Bấm hashtag nhưng giữ nguyên bộ lọc "Đã thích" / "Bài của tôi"
- **Xóa** [App.jsx:155](src/App.jsx#L155) (`setBoLoc("tatCa")`).
- Giải thích kết quả: vì thứ tự xử lý là tìm kiếm → lọc → sắp xếp ([App.jsx:44-46](src/App.jsx#L44-L46)), nên đang ở "Đã thích" mà bấm `#react` thì chỉ thấy **những bài vừa có #react vừa đã thích**.

#### Bài 6: Bắt buộc bài viết phải có ít nhất 1 hashtag mới cho đăng
- **Sửa ở:** [KhungDangBai.jsx:19](src/components/KhungDangBai.jsx#L19) (dữ liệu dẫn xuất `coTheDang`). Nút Đăng ([KhungDangBai.jsx:61](src/components/KhungDangBai.jsx#L61)) và hàm `xuLyDang` ([KhungDangBai.jsx:24](src/components/KhungDangBai.jsx#L24)) đều dựa vào biến này, nên **chỉ sửa 1 dòng** là cả hai cùng đổi.
```js
// dòng 1-2: thêm import
import { layHashtag } from "../tienIch/hashtag";

// dòng 19: đổi điều kiện
const coTheDang = noiDungGon !== "" && layHashtag(noiDungGon).length > 0;
```
- Đổi câu gợi ý ở [KhungDangBai.jsx:60](src/components/KhungDangBai.jsx#L60) thành "Bài viết cần ít nhất 1 #hashtag".

#### Bài 7: Mỗi bài tối đa 3 hashtag
- Cũng sửa [KhungDangBai.jsx:19](src/components/KhungDangBai.jsx#L19) (nhớ thêm import như bài 6):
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
- Ô Hashtag nổi bật bên phải vẫn bấm được, vì nó gọi hàm qua đường khác ([App.jsx:237](src/App.jsx#L237)).
- Muốn dọn sạch: xóa prop `khiBamHashtag` ở [NoiDungBaiViet.jsx:11](src/components/NoiDungBaiViet.jsx#L11) và [PostCard.jsx:144](src/components/PostCard.jsx#L144). Đây là ví dụ "**thêm prop thì sửa 2 đầu, xóa prop cũng xóa 2 đầu**".

#### Bài 9: Dùng state riêng `hashtagDangChon`, không đụng vào ô tìm kiếm
Đây là bài khó nhất, vì phải **thêm state mới** và **thêm prop mới**. Làm theo đúng 4 câu hỏi ở 6.1:
1. **Dữ liệu ở đâu?** Thêm state ở `App`, gần [App.jsx:29](src/App.jsx#L29):
   ```js
   const [hashtagDangChon, setHashtagDangChon] = useState("");
   ```
2. **Dữ liệu tính thêm gì?** Thêm một bước lọc vào giữa tìm kiếm và bộ lọc ([App.jsx:44-45](src/App.jsx#L44-L45)). Nhớ import `layHashtag` ở [App.jsx:16](src/App.jsx#L16):
   ```js
   const baiVietSauTimKiem = locBaiViet(posts, tuKhoaTimKiem);
   const baiVietSauHashtag = hashtagDangChon === ""
     ? baiVietSauTimKiem
     : baiVietSauTimKiem.filter(bv => layHashtag(bv.content).includes(hashtagDangChon));
   const baiVietSauLoc = locTheoBoLoc(baiVietSauHashtag, boLoc, nguoiDungHienTai.tenDangNhap);
   ```
3. **Ai đổi dữ liệu?** Viết lại [App.jsx:153-157](src/App.jsx#L153-L157):
   ```js
   function xuLyBamHashtag(hashtag) {
     setHashtagDangChon(cu => (cu === hashtag ? "" : hashtag)); // bấm lại thì bỏ chọn
     setManHinh({ loai: "bangTin" });
     setShowFeed(true);
   }
   ```
4. **Ai hiển thị?** Ô bên phải phải biết hashtag nào đang chọn. Đổi prop ở [App.jsx:236](src/App.jsx#L236) thành `hashtagDangChon={hashtagDangChon}`, rồi ở `RightSidebar` đổi tên prop nhận ([RightSidebar.jsx:51](src/components/RightSidebar.jsx#L51)) và đổi điều kiện ở [RightSidebar.jsx:88](src/components/RightSidebar.jsx#L88) thành `hashtagDangChon === muc.hashtag`.

#### Bài 10: Chuyển ô "Hashtag nổi bật" từ cột phải sang đầu bảng tin
- `App` vẫn giữ dữ liệu và hàm, **chỉ đổi người nhận props**: bỏ 3 props ở [App.jsx:235-237](src/App.jsx#L235-L237), truyền chúng cho `<NewsFeed ...>` ([App.jsx:205-215](src/App.jsx#L205-L215)).
- Cắt khối `<section className="panel hashtag-card">` ([RightSidebar.jsx:75-102](src/components/RightSidebar.jsx#L75-L102)) dán vào `NewsFeed`, rồi thêm 3 prop đó vào danh sách nhận ở [NewsFeed.jsx:11-21](src/components/NewsFeed.jsx#L11-L21) (đặt **trước** `...hanhDongBaiViet`).
- Ý nghĩa: state đặt ở cha chung `App` nên muốn hiện ở đâu cũng được, chỉ cần truyền props tới đó.

### 6.3. Bài tập về các chức năng khác (cùng cách nghĩ)

| Thầy yêu cầu | Sửa dòng nào | Code mới |
|---|---|---|
| Bài mới đăng nằm **cuối** danh sách | [App.jsx:82](src/App.jsx#L82) | `setPosts(prev => [...prev, baiVietMoi]);` |
| Đăng bài xong **giữ nguyên** từ khóa tìm kiếm | Xóa [App.jsx:85](src/App.jsx#L85) | (xóa dòng `setTuKhoaTimKiem("")`) |
| Nút Thích chỉ thích được, **không bỏ thích** | [App.jsx:64](src/App.jsx#L64) | `? (post.daThich ? post : { ...post, daThich: true, likes: post.likes + 1 })` |
| Thích tăng **2** lượt thay vì 1 | [App.jsx:64](src/App.jsx#L64) | đổi `post.likes + 1` → `post.likes + 2`, `post.likes - 1` → `post.likes - 2` |
| Bình luận mới hiện **trên cùng** | [App.jsx:112](src/App.jsx#L112) | `binhLuan: [binhLuanMoi, ...post.binhLuan]` |
| Xóa bài **không hỏi** xác nhận | [PostCard.jsx:42-46](src/components/PostCard.jsx#L42-L46) | bỏ `window.confirm(...)`, gọi thẳng `onXoa(post.id)` |
| Tìm kiếm **chỉ theo nội dung**, không theo tên | [xuLyChuoi.js:40-41](src/tienIch/xuLyChuoi.js#L40-L41) | xóa 2 dòng `author` và `username` (và dấu `\|\|` thừa) |
| Bài viết tối đa **200** ký tự | [KhungDangBai.jsx:4](src/components/KhungDangBai.jsx#L4) | `const SO_KY_TU_TOI_DA = 200;` |
| Thêm bộ lọc "Có hashtag" | [xuLyBaiViet.js:36-44](src/tienIch/xuLyBaiViet.js#L36-L44) + nút trong NewsFeed | thêm `if (boLoc === "coHashtag") return danhSach.filter(bv => layHashtag(bv.content).length > 0);` |

> ✅ **Cách trình bày khi vấn đáp:** "Dữ liệu này nằm ở state … trong `App` dòng …. Hàm đổi nó là … dòng …. Em sửa dòng … thành …. Vì `App` truyền xuống con qua props nên con tự cập nhật, không phải sửa con." Nói đủ 4 ý này là thầy thấy mình hiểu luồng dữ liệu.
