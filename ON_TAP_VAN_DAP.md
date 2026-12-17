# 📖 Ôn tập vấn đáp: Letters Social Mini

Tài liệu này giải thích **bằng lời văn dễ hiểu** toàn bộ những gì dự án đang dùng: cái nào là hàm của React, cái nào là hàm tự viết, và các khái niệm Props, State, Lifting State Up...

📍 Mỗi chỗ nhắc tới code đều có link **tên file:số dòng**, ví dụ [App.jsx:22](src/App.jsx#L22). Bấm vào là nhảy thẳng tới dòng đó: trong VS Code (khi xem trước Markdown, bấm vào link) và trên GitHub.

> ⚠️ Số dòng đúng với code hiện tại. Nếu sau này sửa code thêm hoặc bớt dòng thì số dòng sẽ lệch, khi đó cần cập nhật lại.

---

## ⚡ Bảng tra nhanh: thầy cô hỏi gì thì mở dòng nào

| Câu hỏi / khái niệm | Mở ở đâu |
|---|---|
| `useState` là gì | [App.jsx:28](src/App.jsx#L28) (từ khóa tìm kiếm), [PostCard.jsx:15-17](src/components/PostCard.jsx#L15-L17) (state cục bộ) |
| `useEffect` + cleanup | [useDongHo.js:11-17](src/tienIch/useDongHo.js#L11-L17), [useBamRaNgoai.js:11-25](src/tienIch/useBamRaNgoai.js#L11-L25) |
| `useEffect` đồng bộ tiêu đề tab | [App.jsx:48-50](src/App.jsx#L48-L50) |
| `useRef` | [ThanhTimKiem.jsx:18-19](src/components/ThanhTimKiem.jsx#L18-L19) |
| Props: cha truyền xuống | [App.jsx:194-204](src/App.jsx#L194-L204) (App → NewsFeed) |
| Props: con nhận | [PostCard.jsx:13](src/components/PostCard.jsx#L13) |
| Callback: con báo lên cha | [PostCard.jsx:165](src/components/PostCard.jsx#L165) → [App.jsx:59](src/App.jsx#L59) |
| **Lifting State Up** | [App.jsx:28](src/App.jsx#L28) → [App.jsx:164](src/App.jsx#L164) → [DauTrang.jsx:94-99](src/components/DauTrang.jsx#L94-L99) → [ThanhTimKiem.jsx:60-61](src/components/ThanhTimKiem.jsx#L60-L61) |
| Controlled input | [KhungBinhLuan.jsx:55-56](src/components/KhungBinhLuan.jsx#L55-L56) |
| Dữ liệu dẫn xuất | [App.jsx:42-45](src/App.jsx#L42-L45) |
| Cập nhật bất biến (immutable) | [App.jsx:59-65](src/App.jsx#L59-L65), [App.jsx:110](src/App.jsx#L110), [App.jsx:122](src/App.jsx#L122) |
| Conditional rendering | [PostCard.jsx:117](src/components/PostCard.jsx#L117), [PostCard.jsx:120](src/components/PostCard.jsx#L120), [App.jsx:183](src/App.jsx#L183) |
| `map()` + `key` | [NewsFeed.jsx:85](src/components/NewsFeed.jsx#L85) |
| Custom hook | [useLuuTru.js:10](src/tienIch/useLuuTru.js#L10), [useDongHo.js:8](src/tienIch/useDongHo.js#L8), [useBamRaNgoai.js:10](src/tienIch/useBamRaNgoai.js#L10) |
| localStorage | [useLuuTru.js:13-30](src/tienIch/useLuuTru.js#L13-L30), được dùng ở [App.jsx:22-23](src/App.jsx#L22-L23) |
| Rest / spread props | [App.jsx:150-157](src/App.jsx#L150-L157), [NewsFeed.jsx:20](src/components/NewsFeed.jsx#L20), [NewsFeed.jsx:85](src/components/NewsFeed.jsx#L85) |
| Chuyển màn hình bằng state | [App.jsx:32](src/App.jsx#L32), [App.jsx:183-221](src/App.jsx#L183-L221) |
| Bỏ dấu tiếng Việt | [xuLyChuoi.js:10-18](src/tienIch/xuLyChuoi.js#L10-L18) |
| Đăng bài viết | [KhungDangBai.jsx:22-27](src/components/KhungDangBai.jsx#L22-L27) → [App.jsx:68-87](src/App.jsx#L68-L87) |
| Danh sách thành viên | [thanhVien.js:6](src/data/thanhVien.js#L6), [xuLyChuoi.js:50-62](src/tienIch/xuLyChuoi.js#L50-L62) |

---

## Phần 1. Bức tranh tổng thể

Hãy tưởng tượng ứng dụng như **một cái cây**. `App` ([App.jsx:19](src/App.jsx#L19)) là gốc cây, các component khác là cành và lá:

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
| `useState` | Tạo một "ô nhớ" cho component. Khi giá trị đổi, React tự vẽ lại giao diện. | [App.jsx:25-32](src/App.jsx#L25-L32), [PostCard.jsx:15-17](src/components/PostCard.jsx#L15-L17), [KhungBinhLuan.jsx:12](src/components/KhungBinhLuan.jsx#L12), [DauTrang.jsx:33-34](src/components/DauTrang.jsx#L33-L34) |
| `useEffect` | Chạy code **sau khi** giao diện hiện ra, để đồng bộ với thứ **nằm ngoài React**. | [App.jsx:48](src/App.jsx#L48), [App.jsx:53](src/App.jsx#L53), [NewsFeed.jsx:22](src/components/NewsFeed.jsx#L22), [useLuuTru.js:24](src/tienIch/useLuuTru.js#L24), [useDongHo.js:11](src/tienIch/useDongHo.js#L11), [useBamRaNgoai.js:11](src/tienIch/useBamRaNgoai.js#L11) |
| `useRef` | Tạo một cái "móc" để nắm lấy một thẻ HTML thật trên trang. | [ThanhTimKiem.jsx:18](src/components/ThanhTimKiem.jsx#L18), [DauTrang.jsx:36](src/components/DauTrang.jsx#L36), [MenuTuyChon.jsx:12](src/components/MenuTuyChon.jsx#L12), [App.jsx:38](src/App.jsx#L38) |

Ngoài ra còn những thứ của React có sẵn từ đầu dự án: `createRoot` và `StrictMode` ([main.jsx:1-2](src/main.jsx#L1-L2)), cú pháp JSX, thẻ rỗng `<>...</>` (Fragment), và thuộc tính `key`.

### 2.2. Hàm có sẵn của JavaScript / trình duyệt (không phải React, cũng không phải tự viết)

Những hàm này dùng được ở mọi trang web, kể cả không có React:

- **Hàm của mảng:**
  - `map`: biến mỗi phần tử thành cái khác ([App.jsx:60](src/App.jsx#L60))
  - `filter`: giữ lại phần tử thỏa điều kiện ([App.jsx:122](src/App.jsx#L122))
  - `sort`: sắp xếp ([xuLyBaiViet.js:26](src/tienIch/xuLyBaiViet.js#L26))
  - `find`: tìm 1 phần tử ([TrangCaNhan.jsx:14](src/components/TrangCaNhan.jsx#L14))
  - `reduce`: cộng dồn ([TrangCaNhan.jsx:32](src/components/TrangCaNhan.jsx#L32))
  - `slice`: cắt 1 đoạn ([DauTrang.jsx:40](src/components/DauTrang.jsx#L40))
- **Hàm của chuỗi:** `normalize` ([xuLyChuoi.js:12-13](src/tienIch/xuLyChuoi.js#L12-L13)), `includes`, `replace`, `toLowerCase`, `trim`, `startsWith` ([PostCard.jsx:24](src/components/PostCard.jsx#L24)), `indexOf`
- **Của trình duyệt:**
  - `localStorage`: bộ nhớ lâu dài ([useLuuTru.js:15](src/tienIch/useLuuTru.js#L15), [useLuuTru.js:26](src/tienIch/useLuuTru.js#L26))
  - `setTimeout`: chạy một việc **một lần** sau một khoảng thời gian ([App.jsx:93](src/App.jsx#L93))
  - `focus()` / `scrollIntoView()`: đưa con trỏ vào ô nhập / cuộn tới ô nhập ([App.jsx:94-95](src/App.jsx#L94-L95))
  - `setInterval` / `clearInterval`: hẹn giờ lặp lại ([useDongHo.js:13](src/tienIch/useDongHo.js#L13), [useDongHo.js:16](src/tienIch/useDongHo.js#L16))
  - `addEventListener` / `removeEventListener`: nghe sự kiện ([useBamRaNgoai.js:21](src/tienIch/useBamRaNgoai.js#L21), [useBamRaNgoai.js:24](src/tienIch/useBamRaNgoai.js#L24))
  - `window.confirm`: hộp hỏi OK/Hủy ([PostCard.jsx:42](src/components/PostCard.jsx#L42))
  - `document.title`: tiêu đề tab ([App.jsx:49](src/App.jsx#L49))
- **Khác:** `Date.now()` (giờ hiện tại), `JSON.stringify` / `JSON.parse` (đổi object ↔ chuỗi)

### 2.3. Hàm tự viết (mình đặt tên)

**Component** (tên viết hoa chữ đầu, trả về JSX):

| Component | Dòng khai báo |
|---|---|
| `App` | [App.jsx:19](src/App.jsx#L19) |
| `DauTrang` | [DauTrang.jsx:18](src/components/DauTrang.jsx#L18) |
| `ThanhTimKiem` | [ThanhTimKiem.jsx:13](src/components/ThanhTimKiem.jsx#L13) |
| `ToSangTuKhoa` | [ToSangTuKhoa.jsx:8](src/components/ToSangTuKhoa.jsx#L8) |
| `KhungDangBai` | [KhungDangBai.jsx:14](src/components/KhungDangBai.jsx#L14) |
| `NewsFeed` | [NewsFeed.jsx:11](src/components/NewsFeed.jsx#L11) |
| `PostCard` | [PostCard.jsx:13](src/components/PostCard.jsx#L13) |
| `KhungBinhLuan` | [KhungBinhLuan.jsx:10](src/components/KhungBinhLuan.jsx#L10) |
| `MenuTuyChon` | [MenuTuyChon.jsx:8](src/components/MenuTuyChon.jsx#L8) |
| `TrangThanhVien` | [TrangThanhVien.jsx:8](src/components/TrangThanhVien.jsx#L8) |
| `TrangCaNhan` | [TrangCaNhan.jsx:10](src/components/TrangCaNhan.jsx#L10) |
| `ThanhDieuHuongDuoi` | [ThanhDieuHuongDuoi.jsx:8](src/components/ThanhDieuHuongDuoi.jsx#L8) |
| `LeftSidebar` | [LeftSidebar.jsx:4](src/components/LeftSidebar.jsx#L4) |
| `RightSidebar` | [RightSidebar.jsx:47](src/components/RightSidebar.jsx#L47) |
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

**Hàm xử lý sự kiện** (viết bên trong component):

| Hàm | Làm gì | Dòng |
|---|---|---|
| `handleLike` | Thích / bỏ thích | [App.jsx:59](src/App.jsx#L59) |
| `xuLyBinhLuan` | Thêm bình luận | [App.jsx:99](src/App.jsx#L99) |
| `xuLySuaBaiViet` | Lưu nội dung đã sửa | [App.jsx:115](src/App.jsx#L115) |
| `xuLyXoaBaiViet` | Xóa bài | [App.jsx:121](src/App.jsx#L121) |
| `khoiPhucDuLieuMau` | Về dữ liệu ban đầu | [App.jsx:125](src/App.jsx#L125) |
| `chuyenManHinh` | Đổi màn hình | [App.jsx:131](src/App.jsx#L131) |
| `moTrangCaNhan` | Mở trang cá nhân | [App.jsx:136](src/App.jsx#L136) |
| `xuLyDoiTuKhoa` | Khi gõ tìm kiếm | [App.jsx:140](src/App.jsx#L140) |
| `xuLyDangBai` | Thêm bài viết mới vào đầu danh sách | [App.jsx:68](src/App.jsx#L68) |
| `moKhungDangBai` | Bấm "✏️ Đăng bài" ở menu trái: về bảng tin, đưa con trỏ vào ô nhập | [App.jsx:90](src/App.jsx#L90) |
| `batDauSua` / `luuChinhSua` / `xoaBaiViet` | Sửa, xóa trong thẻ bài viết | [PostCard.jsx:28](src/components/PostCard.jsx#L28) / [33](src/components/PostCard.jsx#L33) / [41](src/components/PostCard.jsx#L41) |
| `xuLyGui` | Gửi bình luận | [KhungBinhLuan.jsx:16](src/components/KhungBinhLuan.jsx#L16) |
| `xuLyDang`, `xuLyBanPhim` | Đăng bài (bấm nút hoặc Ctrl + Enter) | [KhungDangBai.jsx:22](src/components/KhungDangBai.jsx#L22), [KhungDangBai.jsx:30](src/components/KhungDangBai.jsx#L30) |
| `xuLyNhap`, `chonNguoiDung`, `xoaTuKhoa`, `xuLyBanPhim` | Ô tìm kiếm | [ThanhTimKiem.jsx:25-50](src/components/ThanhTimKiem.jsx#L25-L50) |
| `batTatMenu`, `chonMuc` | Mở/đóng menu header | [DauTrang.jsx:43-54](src/components/DauTrang.jsx#L43-L54) |

### 2.4. Mẹo nhận biết qua cách đặt tên

- Tên bắt đầu bằng **`set`** (`setPosts`, `setTuKhoaTimKiem`) → hàm cập nhật state do `useState` trả về, **của React**.
- Tên bắt đầu bằng **`use`** → hook. Nếu import từ `"react"` thì là của React; nếu import từ `./tienIch/` thì là **tự viết** (xem [App.jsx:16-17](src/App.jsx#L16-L17)).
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
- **Con nhận:** [PostCard.jsx:13](src/components/PostCard.jsx#L13): `function PostCard({ post, tuKhoa = "", bayGio, onLike, ... })`

Có hai điều cần nhớ:

1. **Props là chỉ đọc.** Con không được sửa props. Muốn đổi thì phải nhờ cha.
2. **Props có thể là hàm.** Khi cha truyền một hàm xuống (gọi là **callback**), con có thể gọi hàm đó để "báo cáo" lên cha.

📍 *Theo dấu đường đi của `onLike`:*
1. [App.jsx:59](src/App.jsx#L59): `App` viết hàm `handleLike`.
2. [App.jsx:151](src/App.jsx#L151): gói vào `hanhDongBaiViet` với tên `onLike`.
3. [App.jsx:203](src/App.jsx#L203): truyền xuống `NewsFeed`.
4. [NewsFeed.jsx:85](src/components/NewsFeed.jsx#L85): `NewsFeed` chuyển tiếp xuống `PostCard`.
5. [PostCard.jsx:165](src/components/PostCard.jsx#L165): `PostCard` gọi `onClick={() => onLike(post.id)}`, và hàm `handleLike` ở `App` chạy.

### 3.3. State: bộ nhớ của component

State là **dữ liệu có thể thay đổi theo thời gian**, và mỗi lần thay đổi thì giao diện tự cập nhật theo. Ta tạo state bằng `useState`, ví dụ [App.jsx:28](src/App.jsx#L28):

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
1. [App.jsx:28](src/App.jsx#L28): state đặt ở `App`.
2. [App.jsx:163-164](src/App.jsx#L163-L164): truyền giá trị và hàm `xuLyDoiTuKhoa` xuống `DauTrang`.
3. [DauTrang.jsx:94-99](src/components/DauTrang.jsx#L94-L99): `DauTrang` chuyển tiếp xuống `ThanhTimKiem`.
4. [ThanhTimKiem.jsx:60-61](src/components/ThanhTimKiem.jsx#L60-L61): ô nhập dùng `value={tuKhoa}` và `onChange={xuLyNhap}`.
5. [ThanhTimKiem.jsx:26](src/components/ThanhTimKiem.jsx#L26): khi gõ, gọi `khiDoiTuKhoa(...)` để báo ngược lên `App`.
6. [App.jsx:140-147](src/App.jsx#L140-L147): `App` cập nhật state.
7. [App.jsx:43](src/App.jsx#L43): `App` lọc lại bài viết → [App.jsx:194-196](src/App.jsx#L194-L196) truyền kết quả xuống `NewsFeed`.

**Ví dụ thứ hai:** state `posts` ([App.jsx:22](src/App.jsx#L22)) nằm ở `App`, vì rất nhiều nơi cần đến nó: bảng tin, trang cá nhân, trang thành viên, thông báo, gợi ý tìm kiếm. Mọi thay đổi (thích, bình luận, sửa, xóa) đều đi qua các hàm ở [App.jsx:59-129](src/App.jsx#L59-L129).

### 3.5. Đặt state ở đâu? State chung và state cục bộ

Quy tắc: **đặt state ở chỗ thấp nhất mà mọi nơi cần nó đều với tới được.**

- Dữ liệu **nhiều nơi cần** → đặt ở cha chung `App` ([App.jsx:22-32](src/App.jsx#L22-L32)). Ví dụ: `posts`, `tuKhoaTimKiem`, `manHinh`, `cheDoToi`.
- Dữ liệu **chỉ một component cần** → để ngay trong component đó (state cục bộ):
  - [PostCard.jsx:15-17](src/components/PostCard.jsx#L15-L17): `dangSua`, `dangMoBinhLuan`. Mở bình luận ở bài này không ảnh hưởng bài khác.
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
- Ô sửa bài: [PostCard.jsx:123-124](src/components/PostCard.jsx#L123-L124)
- Ô chọn sắp xếp: [NewsFeed.jsx:49-50](src/components/NewsFeed.jsx#L49-L50)

### 3.7. Derived Data: dữ liệu dẫn xuất (tính ra, không cần lưu) ⭐

Xem [App.jsx:42-45](src/App.jsx#L42-L45):

```js
const baiVietSauTimKiem = locBaiViet(posts, tuKhoaTimKiem);
const baiVietSauLoc = locTheoBoLoc(baiVietSauTimKiem, boLoc, ...);
const baiVietHienThi = sapXepBaiViet(baiVietSauLoc, kieuSapXep);
```

Danh sách bài viết hiển thị **không phải là state**. Nó được **tính ra từ các state có sẵn** mỗi lần render.

**Tại sao không lưu thành state riêng?** Nếu lưu thì có hai bản dữ liệu, và phải tự giữ cho chúng khớp nhau. Lỡ quên là lỗi: ví dụ bấm Thích xong mà danh sách đã lọc vẫn hiện số like cũ. Tính trực tiếp thì luôn đúng.

> **Quy tắc:** cái gì tính được từ state hoặc props có sẵn thì **không cần** tạo state, và **không cần** `useEffect`.

Những chỗ khác cũng dùng kiểu này:
- `danhSachNguoiDung`: [App.jsx:42](src/App.jsx#L42)
- `danhSachThongBao`: [DauTrang.jsx:40](src/components/DauTrang.jsx#L40)
- `laBaiCuaToi`: [PostCard.jsx:20](src/components/PostCard.jsx#L20)
- `danhSachGoiY`: [ThanhTimKiem.jsx:22](src/components/ThanhTimKiem.jsx#L22)

### 3.8. Cập nhật state bất biến (immutable): không sửa trực tiếp

React so sánh **object cũ với object mới** để biết có gì thay đổi. Nếu sửa thẳng vào object cũ (`post.likes++`) thì object vẫn là object cũ, React tưởng không có gì đổi nên không vẽ lại.

Vì vậy luôn **tạo bản sao mới**:

| Việc cần làm | Cách viết | Dòng |
|---|---|---|
| Sửa 1 bài (thích) | `prev.map(post => post.id === id ? { ...post, daThich: ..., likes: ... } : post)` | [App.jsx:60-64](src/App.jsx#L60-L64) |
| Thêm bình luận | `{ ...post, binhLuan: [...post.binhLuan, binhLuanMoi] }` | [App.jsx:110](src/App.jsx#L110) |
| Sửa nội dung | `{ ...post, content: noiDungMoi, daChinhSua: true }` | [App.jsx:117](src/App.jsx#L117) |
| Xóa 1 bài | `prev.filter(post => post.id !== id)` | [App.jsx:122](src/App.jsx#L122) |
| Sắp xếp | `[...danhSach].sort(...)`, vì `sort()` sửa luôn mảng gốc nên phải sao chép trước | [xuLyBaiViet.js:23](src/tienIch/xuLyBaiViet.js#L23) |

Dấu `...` (spread) nghĩa là "chép hết các thuộc tính cũ sang, rồi ghi đè phần thay đổi".

**`setPosts(prev => ...)` là gì?** Đây là cách cập nhật dựa trên **giá trị mới nhất** của state (functional update). Nó an toàn khi giá trị mới phụ thuộc vào giá trị cũ.

### 3.9. Conditional Rendering: hiển thị có điều kiện

Có hai cách viết:

- `{dieuKien && <ThanhPhan />}`: đúng thì hiện, sai thì thôi.
  - [PostCard.jsx:117](src/components/PostCard.jsx#L117): `{laBaiCuaToi && <MenuTuyChon />}`, chỉ bài của mình mới có nút "⋯".
  - [PostCard.jsx:173](src/components/PostCard.jsx#L173): `{dangMoBinhLuan && <KhungBinhLuan />}`.
- `{dieuKien ? <A /> : <B />}`: chọn một trong hai.
  - [PostCard.jsx:120](src/components/PostCard.jsx#L120): đang sửa thì hiện ô sửa, không thì hiện nội dung bài.
  - [PostCard.jsx:164](src/components/PostCard.jsx#L164): đổi class nút Thích theo `post.daThich`.

Chuyển màn hình cũng là conditional rendering: [App.jsx:183](src/App.jsx#L183), [App.jsx:209](src/App.jsx#L209), [App.jsx:213](src/App.jsx#L213).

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
| [App.jsx:48-50](src/App.jsx#L48-L50) | Tiêu đề tab trình duyệt (`document.title`) |
| [App.jsx:53-55](src/App.jsx#L53-L55) | Thuộc tính `data-giao-dien` trên thẻ `<html>` (để CSS đổi sáng/tối) |
| [useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30) | `localStorage`: state đổi thì ghi lại |
| [useDongHo.js:11-17](src/tienIch/useDongHo.js#L11-L17) | Hẹn giờ `setInterval`. Cleanup bằng `clearInterval` ở dòng 16 |
| [useBamRaNgoai.js:11-25](src/tienIch/useBamRaNgoai.js#L11-L25) | Sự kiện bấm chuột trên `document`. Cleanup bằng `removeEventListener` ở dòng 24 |
| [NewsFeed.jsx:22-25](src/components/NewsFeed.jsx#L22-L25) | In log setup/cleanup để quan sát mount/unmount (bài buổi 5) |

**Các chỗ dự án KHÔNG dùng `useEffect` (cũng là đúng):**
- **Lọc, sắp xếp bài viết** → tính trực tiếp khi render ([App.jsx:42-45](src/App.jsx#L42-L45)).
- **Bấm Thích, gửi bình luận, chuyển màn hình** → xử lý ngay trong hàm `onClick` / `onSubmit` ([App.jsx:59-147](src/App.jsx#L59-L147)).

**Tại sao phải có cleanup?** Nếu không gỡ hẹn giờ hay gỡ sự kiện khi component biến mất, chúng vẫn chạy ngầm mãi: tốn bộ nhớ và có thể gây lỗi.

### 3.12. `useRef`: móc vào thẻ HTML thật

Xem [ThanhTimKiem.jsx:18](src/components/ThanhTimKiem.jsx#L18): `const khungTimKiem = useRef(null)`, rồi gắn vào thẻ bằng `ref={khungTimKiem}`. Sau đó `khungTimKiem.current` chính là thẻ `<div>` thật trên trang.

Dự án dùng nó để kiểm tra "chỗ vừa bấm có nằm **bên trong** khung không" ([useBamRaNgoai.js:15](src/tienIch/useBamRaNgoai.js#L15): `phanTu.contains(suKien.target)`). Nếu không thì đóng menu.

Khác với state, thay đổi `ref.current` **không** làm giao diện vẽ lại.

**Ví dụ thứ hai: ref truyền qua props.** `App` tạo ref ở [App.jsx:38](src/App.jsx#L38) rồi truyền xuống `KhungDangBai` với tên `thamChieuONhap` ([App.jsx:192](src/App.jsx#L192)). `KhungDangBai` gắn nó vào ô nhập ở [KhungDangBai.jsx:46](src/components/KhungDangBai.jsx#L46). Nhờ vậy khi bấm "✏️ Đăng bài" ở menu trái, `App` gọi được `oNhapDangBai.current.focus()` để đưa con trỏ chuột vào ô nhập ([App.jsx:94](src/App.jsx#L94)).

### 3.13. Custom Hook: tự đóng gói logic để dùng lại

Khi một đoạn logic có dùng hook (useState, useEffect...) được lặp lại ở nhiều nơi, ta gom nó thành **một hàm tên bắt đầu bằng `use`**. Ví dụ:

- `useBamRaNgoai` được dùng lại ở **3 chỗ**:
  - Ô gợi ý tìm kiếm: [ThanhTimKiem.jsx:19](src/components/ThanhTimKiem.jsx#L19)
  - Menu header: [DauTrang.jsx:37](src/components/DauTrang.jsx#L37)
  - Menu "⋯": [MenuTuyChon.jsx:13](src/components/MenuTuyChon.jsx#L13)
- `useLuuTru` được dùng **2 lần**: [App.jsx:22](src/App.jsx#L22) cho `posts` và [App.jsx:23](src/App.jsx#L23) cho `cheDoToi`.
- `useDongHo` được dùng ở [App.jsx:35](src/App.jsx#L35).

Tên bắt buộc bắt đầu bằng `use` để React (và ESLint) biết đây là hook, và kiểm tra luật của hook (chỉ gọi ở cấp cao nhất của component, không gọi trong `if` hay vòng lặp).

### 3.14. Lazy initializer: giá trị ban đầu tính một lần

Xem [useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20): `useState(() => { ...đọc localStorage... })`. Khi truyền **một hàm** vào `useState`, React chỉ chạy hàm đó **ở lần render đầu tiên**. Nhờ vậy không phải đọc localStorage lại mỗi lần render.

### 3.15. Rest / Spread props: gom và chuyển tiếp props

Có ba bước:

1. [App.jsx:150-157](src/App.jsx#L150-L157): `App` gom các props mà mọi `PostCard` đều cần vào một object `hanhDongBaiViet`.
2. [App.jsx:203](src/App.jsx#L203): rải ra bằng `{...hanhDongBaiViet}` (spread), tức là biến object thành từng props riêng.
3. [NewsFeed.jsx:20](src/components/NewsFeed.jsx#L20): `...hanhDongBaiViet` (rest), tức là "gom tất cả props còn lại vào một object". Sau đó [NewsFeed.jsx:85](src/components/NewsFeed.jsx#L85) chuyển tiếp xuống `PostCard`.

Cách này giúp không phải viết lại 6 props ở mỗi tầng. `TrangCaNhan` cũng làm y như vậy ([TrangCaNhan.jsx:10](src/components/TrangCaNhan.jsx#L10), [TrangCaNhan.jsx:82](src/components/TrangCaNhan.jsx#L82)).

> Truyền props qua nhiều tầng như vậy gọi là **prop drilling**. Khi dự án lớn hơn có thể thay bằng **React Context**. Dự án này chưa cần.

---

## Phần 4. Từng chức năng chạy như thế nào

### 🔍 Tìm kiếm (phần 2)
1. Người dùng gõ vào ô → [ThanhTimKiem.jsx:25-28](src/components/ThanhTimKiem.jsx#L25-L28) gọi `khiDoiTuKhoa(chữ vừa gõ)`.
2. Hàm đó chính là `xuLyDoiTuKhoa` của `App` ([App.jsx:140-147](src/App.jsx#L140-L147)) → `setTuKhoaTimKiem(...)`, đồng thời chuyển về bảng tin và hiện bảng tin nếu đang ẩn.
3. `App` render lại → `locBaiViet(posts, tuKhoaTimKiem)` ([App.jsx:43](src/App.jsx#L43)) tính ra danh sách mới → truyền xuống `NewsFeed`.
4. `locBaiViet` ([xuLyChuoi.js:24-44](src/tienIch/xuLyChuoi.js#L24-L44)) gọi `boDauTiengViet` ([xuLyChuoi.js:10-18](src/tienIch/xuLyChuoi.js#L10-L18)) để tìm không cần gõ dấu. `normalize("NFD")` tách "ọ" thành "o" + dấu, rồi xóa phần dấu; "đ" đổi riêng thành "d".
5. Gõ bắt đầu bằng `@` thì chỉ tìm theo username ([xuLyChuoi.js:31-35](src/tienIch/xuLyChuoi.js#L31-L35)).
6. `ToSangTuKhoa` ([ToSangTuKhoa.jsx:8-42](src/components/ToSangTuKhoa.jsx#L8-L42)) tìm vị trí từ khóa trong bản không dấu, rồi bọc đúng đoạn đó của bản gốc trong thẻ `<mark>` (tô vàng) ở dòng 31.
7. Ô gợi ý hiện tối đa 5 người dùng ([xuLyChuoi.js:65](src/tienIch/xuLyChuoi.js#L65)). Bấm vào một người → [ThanhTimKiem.jsx:30-34](src/components/ThanhTimKiem.jsx#L30-L34) mở trang cá nhân người đó.

### 📌 Header (phần 1)
- Thanh công cụ dùng CSS `position: sticky; top: 0` ([index.css:756-757](src/index.css#L756-L757)) nên dính trên cùng khi cuộn.
- Thông báo và menu tài khoản dùng **một state** `menuDangMo` ([DauTrang.jsx:33](src/components/DauTrang.jsx#L33)) nhận giá trị `null`, `"thongBao"` hoặc `"taiKhoan"`, thay vì hai biến true/false. Nhờ vậy chắc chắn chỉ một menu mở tại một thời điểm. Hàm bật/tắt ở [DauTrang.jsx:43-48](src/components/DauTrang.jsx#L43-L48).
- Bấm ra ngoài thì đóng menu nhờ `useBamRaNgoai` ([DauTrang.jsx:37](src/components/DauTrang.jsx#L37)).

### 👍 Thích dạng bật / tắt
Mỗi bài có thêm trường `daThich` ([posts.js:16](src/data/posts.js#L16)). Hàm `handleLike` ([App.jsx:59-65](src/App.jsx#L59-L65)) đảo ngược nó (`!post.daThich`): đang thích thì trừ 1 like, chưa thích thì cộng 1. Nút đổi chữ và đổi màu dựa vào `post.daThich` ([PostCard.jsx:162-169](src/components/PostCard.jsx#L162-L169)).

### 💬 Bình luận
1. Bấm "💬 Bình luận" để mở hoặc đóng ([PostCard.jsx:155](src/components/PostCard.jsx#L155)).
2. Gõ chữ: `KhungBinhLuan` giữ chữ đang gõ trong state `noiDungMoi` ([KhungBinhLuan.jsx:12](src/components/KhungBinhLuan.jsx#L12)).
3. Khi gửi, `preventDefault()` chặn form tải lại trang ([KhungBinhLuan.jsx:17](src/components/KhungBinhLuan.jsx#L17)), rồi gọi `khiGuiBinhLuan(...)`.
4. Callback đi ngược lên:
   - [KhungBinhLuan.jsx:19](src/components/KhungBinhLuan.jsx#L19): `KhungBinhLuan` gọi callback.
   - [PostCard.jsx:177](src/components/PostCard.jsx#L177): `PostCard` gắn thêm `post.id`.
   - [App.jsx:99-113](src/App.jsx#L99-L113): `App.xuLyBinhLuan` tạo bình luận mới và thêm vào mảng `binhLuan` (bản sao mới).

### ✏️ Sửa / 🗑️ Xóa bài của mình
- Kiểm tra bài của mình: [PostCard.jsx:20](src/components/PostCard.jsx#L20). Chỉ khi đúng mới hiện nút "⋯" ([PostCard.jsx:117](src/components/PostCard.jsx#L117)).
- **Sửa:**
  1. [PostCard.jsx:28-31](src/components/PostCard.jsx#L28-L31): bật chế độ sửa.
  2. [PostCard.jsx:120-139](src/components/PostCard.jsx#L120-L139): hiện ô sửa.
  3. [PostCard.jsx:33-39](src/components/PostCard.jsx#L33-L39): lưu, gọi `onSua`.
  4. [App.jsx:115-119](src/App.jsx#L115-L119): `App` cập nhật nội dung và gắn `daChinhSua: true`, nên bài hiện chữ "Đã chỉnh sửa" ([PostCard.jsx:107](src/components/PostCard.jsx#L107)).
- **Xóa:** [PostCard.jsx:41-45](src/components/PostCard.jsx#L41-L45) hỏi `window.confirm` trước, rồi gọi `onXoa(id)` → [App.jsx:121-123](src/App.jsx#L121-L123) dùng `filter` bỏ bài đó.

### 🕒 Thời gian "5 phút trước"
- Mỗi bài lưu `thoiGianDang` dạng số mili giây ([posts.js:118](src/data/posts.js#L118)).
- `thoiGianTuongDoi` ([thoiGian.js:18-28](src/tienIch/thoiGian.js#L18-L28)) lấy giờ hiện tại trừ đi giờ đăng → "Vừa xong", "x phút trước", "x giờ trước", "Hôm qua"...
- `useDongHo` ([useDongHo.js:8-20](src/tienIch/useDongHo.js#L8-L20)) cập nhật `bayGio` mỗi 60 giây → `App` render lại → chữ tự đổi mà không cần F5.
- Hiển thị ở [PostCard.jsx:82-84](src/components/PostCard.jsx#L82-L84). Rê chuột vào để xem ngày giờ đầy đủ (thuộc tính `title`).

### ✏️ Đăng bài viết
1. **Gõ nội dung:** `KhungDangBai` giữ chữ đang gõ trong state cục bộ `noiDung` ([KhungDangBai.jsx:15](src/components/KhungDangBai.jsx#L15)). Ô nhập là controlled input ([KhungDangBai.jsx:47-48](src/components/KhungDangBai.jsx#L47-L48)). Có bộ đếm ký tự tối đa 500 ký tự.
2. **Nút Đăng bị khóa khi ô trống:** `coTheDang` là dữ liệu dẫn xuất ([KhungDangBai.jsx:19](src/components/KhungDangBai.jsx#L19)), được dùng ở `disabled={!coTheDang}` ([KhungDangBai.jsx:61](src/components/KhungDangBai.jsx#L61)).
3. **Bấm "📤 Đăng bài" hoặc Ctrl + Enter:** `xuLyDang` ([KhungDangBai.jsx:22-27](src/components/KhungDangBai.jsx#L22-L27)) chặn form tải lại trang, gọi callback `khiDangBai(noiDung)` báo lên App, rồi xóa trắng ô nhập.
4. **App tạo bài viết mới** trong `xuLyDangBai` ([App.jsx:68-87](src/App.jsx#L68-L87)):
   - Lấy tên, tên đăng nhập, ảnh từ `nguoiDungHienTai`.
   - `id` và `thoiGianDang` dùng `Date.now()` (số mili giây hiện tại, không bao giờ trùng).
   - `likes: 0`, `daThich: false`, `binhLuan: []`.
5. **Thêm vào đầu danh sách** bằng mảng mới: `setPosts(prev => [baiVietMoi, ...prev])` ([App.jsx:80](src/App.jsx#L80)). Đây là cập nhật bất biến: không dùng `push` vì `push` sửa mảng cũ.
6. **Bỏ tìm kiếm và bộ lọc** ([App.jsx:83-86](src/App.jsx#L83-L86)) để chắc chắn thấy ngay bài vừa đăng ở đầu bảng tin.
7. Bài mới **tự lưu vào localStorage** (nhờ `useLuuTru`), có nút "⋯" để sửa/xóa vì là bài của mình, và thời gian hiện "Vừa xong".

**Nút "✏️ Đăng bài" ở menu trái** ([LeftSidebar.jsx:43](src/components/LeftSidebar.jsx#L43)) gọi `moKhungDangBai` ([App.jsx:90-97](src/App.jsx#L90-L97)): chuyển về màn hình bảng tin, rồi dùng `setTimeout` đợi React vẽ xong khung đăng bài mới đưa con trỏ vào ô nhập.

### 👥 Trang Thành viên và 👤 Trang cá nhân
- Dự án **không dùng thư viện react-router** mà dùng **một state** `manHinh` ([App.jsx:32](src/App.jsx#L32)):
  - `{ loai: "bangTin" }`: bảng tin
  - `{ loai: "thanhVien" }`: danh sách thành viên
  - `{ loai: "caNhan", tenDangNhap: "minhanh" }`: trang cá nhân của một người
- `App` dùng conditional rendering để hiện đúng màn hình ([App.jsx:183-221](src/App.jsx#L183-L221)). Mọi nút điều hướng đều gọi `chuyenManHinh(...)` ([App.jsx:131-134](src/App.jsx#L131-L134)).
- **Danh sách thành viên có file riêng:** [thanhVien.js:6](src/data/thanhVien.js#L6) khai báo 7 thành viên (tên, tên đăng nhập, ảnh, lời giới thiệu). Thành viên **không phụ thuộc vào bài viết**, nên xóa hết bài thì người đó vẫn còn trong danh sách.
- **Thống kê là dữ liệu dẫn xuất:** `layDanhSachNguoiDung(danhSachThanhVien, posts)` ([xuLyChuoi.js:50-62](src/tienIch/xuLyChuoi.js#L50-L62)) đi qua từng thành viên, dùng `filter` lấy bài của người đó, rồi đếm số bài và dùng `reduce` cộng tổng lượt thích. Được gọi ở [App.jsx:42](src/App.jsx#L42).
- `TrangCaNhan` **tái sử dụng** `PostCard` ([TrangCaNhan.jsx:82](src/components/TrangCaNhan.jsx#L82)), nên ở trang cá nhân vẫn thích, bình luận, sửa, xóa được như ở bảng tin.

### 💾 Lưu dữ liệu (localStorage)
- [App.jsx:22](src/App.jsx#L22): `useLuuTru("letters-social:bai-viet", initialPosts)` thay cho `useState(initialPosts)`.
- **Lần đầu tải trang:** [useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20) đọc localStorage. Có dữ liệu thì dùng, không có thì dùng dữ liệu mẫu.
- **Mỗi lần `posts` đổi:** [useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30) ghi lại bằng `JSON.stringify` (localStorage chỉ lưu được chuỗi).
- Nút **"🔄 Khôi phục dữ liệu mẫu"** gọi [App.jsx:125-129](src/App.jsx#L125-L129).
- **Xem bằng F12:** tab **Application** → **Local storage** → chọn địa chỉ trang → xem 2 dòng `letters-social:bai-viet` và `letters-social:che-do-toi`.

### 🗂️ Lọc và sắp xếp
- State `boLoc` và `kieuSapXep` nằm ở `App` ([App.jsx:29-30](src/App.jsx#L29-L30)).
- **Vì sao để ở `App` mà không để trong `NewsFeed`?** Vì nút "Ẩn bảng tin" làm `NewsFeed` bị **unmount** (gỡ khỏi trang), và state bên trong nó sẽ mất theo. Để ở `App` thì ẩn rồi hiện lại vẫn giữ lựa chọn cũ (liên hệ câu 4 buổi 5).
- Thứ tự xử lý: tìm kiếm → lọc → sắp xếp ([App.jsx:43-45](src/App.jsx#L43-L45)). Hàm sắp xếp ở [xuLyBaiViet.js:22-33](src/tienIch/xuLyBaiViet.js#L22-L33), hàm lọc ở [xuLyBaiViet.js:36-44](src/tienIch/xuLyBaiViet.js#L36-L44).

### 🌙 Giao diện sáng / tối
- State `cheDoToi` ([App.jsx:23](src/App.jsx#L23), cũng lưu localStorage) → `useEffect` gắn `data-giao-dien="toi"` lên thẻ `<html>` ([App.jsx:53-55](src/App.jsx#L53-L55)).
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
Props là dữ liệu cha truyền cho con, con chỉ được đọc ([PostCard.jsx:13](src/components/PostCard.jsx#L13)). State là dữ liệu riêng của component, thay đổi bằng hàm `set...` và mỗi lần đổi thì giao diện vẽ lại ([PostCard.jsx:15](src/components/PostCard.jsx#L15)).

**❓ Lifting State Up là gì? Cho ví dụ trong dự án.**
Là đưa state lên component cha chung khi nhiều component con cần dùng chung. Ví dụ: `tuKhoaTimKiem` đặt ở `App` ([App.jsx:28](src/App.jsx#L28)) vì `ThanhTimKiem` cần để nhập còn `NewsFeed` cần để hiển thị kết quả, mà hai component này không phải cha con với nhau.

**❓ Con muốn thay đổi dữ liệu của cha thì làm sao?**
Cha truyền xuống một hàm (callback) qua props. Con gọi hàm đó, kèm dữ liệu cần thiết. Ví dụ `PostCard` gọi `onLike(post.id)` ([PostCard.jsx:165](src/components/PostCard.jsx#L165)), thực chất là chạy `handleLike` của `App` ([App.jsx:59](src/App.jsx#L59)).

**❓ Tại sao danh sách bài viết đã lọc không phải là state?**
Vì nó tính được từ `posts` và `tuKhoaTimKiem` ([App.jsx:42-45](src/App.jsx#L42-L45)). Lưu thêm state thì phải tự đồng bộ hai bản dữ liệu, rất dễ sai lệch. Tính trực tiếp khi render thì luôn đúng.

**❓ Tại sao phải viết `{ ...post, likes: ... }` mà không sửa thẳng `post.likes++`?**
Vì React so sánh tham chiếu: object cũ bị sửa vẫn là object cũ, React không nhận ra thay đổi nên không render lại. Phải tạo object mới ([App.jsx:62](src/App.jsx#L62)).

**❓ Tại sao phải `[...danhSach].sort()` mà không `danhSach.sort()`?**
Vì `sort()` sửa luôn mảng gốc, mà mảng gốc là state. Không được sửa state trực tiếp, nên phải sao chép trước ([xuLyBaiViet.js:23](src/tienIch/xuLyBaiViet.js#L23)).

**❓ `useEffect` dùng khi nào? Chỗ nào trong dự án không cần `useEffect`?**
Dùng để đồng bộ với thứ ngoài React: tiêu đề tab ([App.jsx:48](src/App.jsx#L48)), localStorage ([useLuuTru.js:24](src/tienIch/useLuuTru.js#L24)), hẹn giờ ([useDongHo.js:11](src/tienIch/useDongHo.js#L11)), sự kiện trên `document` ([useBamRaNgoai.js:11](src/tienIch/useBamRaNgoai.js#L11)). Không cần cho việc tính toán dữ liệu (lọc, sắp xếp) hay xử lý click; những việc đó làm trong lúc render hoặc trong event handler.

**❓ Cleanup trong `useEffect` để làm gì? Cho ví dụ.**
Để dọn dẹp khi component bị gỡ, tránh chạy ngầm và rò rỉ bộ nhớ. Ví dụ `clearInterval` ([useDongHo.js:16](src/tienIch/useDongHo.js#L16)), `removeEventListener` ([useBamRaNgoai.js:24](src/tienIch/useBamRaNgoai.js#L24)).

**❓ Custom hook là gì? Dự án có những hook nào?**
Là hàm tự viết, tên bắt đầu bằng `use`, bên trong dùng các hook của React, để đóng gói logic dùng lại nhiều nơi. Dự án có `useLuuTru` ([useLuuTru.js:10](src/tienIch/useLuuTru.js#L10)), `useDongHo` ([useDongHo.js:8](src/tienIch/useDongHo.js#L8)), `useBamRaNgoai` ([useBamRaNgoai.js:10](src/tienIch/useBamRaNgoai.js#L10)).

**❓ `useRef` khác `useState` thế nào?**
Cả hai đều giữ giá trị giữa các lần render. Nhưng đổi state thì giao diện vẽ lại, còn đổi ref thì không. Dự án dùng ref để nắm thẻ HTML thật ([ThanhTimKiem.jsx:18](src/components/ThanhTimKiem.jsx#L18)), nhằm kiểm tra có bấm ra ngoài menu hay không.

**❓ Tại sao cần `key` khi dùng `map()`?**
Để React nhận ra phần tử nào là phần tử nào khi danh sách thay đổi (thêm, xóa, sắp xếp lại), nhờ đó giữ đúng state cho từng thẻ ([NewsFeed.jsx:85](src/components/NewsFeed.jsx#L85)). Key nên là `id` duy nhất, không nên dùng index.

**❓ Chuyển trang không dùng react-router thì làm thế nào?**
Dùng một state `manHinh` ở `App` ([App.jsx:32](src/App.jsx#L32)) để ghi nhớ đang xem màn hình nào, rồi dùng conditional rendering để hiện component tương ứng ([App.jsx:183-221](src/App.jsx#L183-L221)). Nhược điểm là không có đường dẫn URL riêng cho từng trang, nên không bấm nút Back của trình duyệt được.

**❓ Tại sao F5 không mất dữ liệu?**
Vì `useLuuTru` lưu `posts` vào localStorage mỗi khi nó thay đổi ([useLuuTru.js:24-30](src/tienIch/useLuuTru.js#L24-L30)), và lần tải trang sau thì đọc lại từ localStorage làm giá trị ban đầu ([useLuuTru.js:13-20](src/tienIch/useLuuTru.js#L13-L20)).

**❓ Vì sao xóa hết bài viết mà người đó vẫn còn trong danh sách thành viên?**
Vì danh sách thành viên nằm ở file riêng [thanhVien.js:6](src/data/thanhVien.js#L6), không tính ra từ bài viết. Chỉ có phần thống kê (số bài, lượt thích) là tính từ bài viết ([xuLyChuoi.js:50-62](src/tienIch/xuLyChuoi.js#L50-L62)), nên xóa hết bài thì người đó vẫn còn, chỉ là 0 bài viết.

**❓ Đăng bài chạy thế nào?**
`KhungDangBai` giữ chữ đang gõ trong state cục bộ. Khi bấm Đăng, nó gọi callback `khiDangBai` báo lên `App`. `App` tạo object bài viết mới rồi gọi `setPosts(prev => [baiVietMoi, ...prev])` để thêm vào đầu danh sách bằng một mảng mới ([App.jsx:68-87](src/App.jsx#L68-L87)).

**❓ Sao không dùng `posts.push(baiVietMoi)`?**
Vì `push` sửa trực tiếp mảng cũ (state), React không nhận ra thay đổi. Phải tạo mảng mới bằng spread `[baiVietMoi, ...prev]`.

**❓ Controlled input là gì?**
Là ô nhập có `value` lấy từ state và `onChange` cập nhật state ([KhungBinhLuan.jsx:55-56](src/components/KhungBinhLuan.jsx#L55-L56)). Nhờ đó React kiểm soát hoàn toàn nội dung ô nhập, ví dụ muốn xóa trắng chỉ cần set state về chuỗi rỗng.
