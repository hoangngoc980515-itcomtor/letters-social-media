# 📖 Ôn tập vấn đáp: Letters Social Mini

Tài liệu này giải thích **bằng lời văn dễ hiểu** toàn bộ những gì dự án đang dùng: cái nào là hàm của React, cái nào là hàm tự viết, và các khái niệm Props, State, Lifting State Up... Mỗi phần đều chỉ ra **file nào** để mở ra minh họa khi thầy cô hỏi.

---

## Phần 1. Bức tranh tổng thể

Hãy tưởng tượng ứng dụng như **một cái cây**. `App` là gốc cây, các component khác là cành và lá:

```
App  (giữ dữ liệu chung: danh sách bài viết, từ khóa tìm kiếm, màn hình đang xem...)
├── DauTrang
│   └── ThanhTimKiem
│       └── ToSangTuKhoa
├── LeftSidebar
├── (màn hình chính, đổi theo state manHinh)
│   ├── NewsFeed ──► PostCard ──► KhungBinhLuan, MenuTuyChon, ToSangTuKhoa
│   ├── TrangThanhVien
│   └── TrangCaNhan ──► PostCard
├── RightSidebar
├── Footer
└── ThanhDieuHuongDuoi
```

Dữ liệu trong React luôn **chảy từ trên xuống** (từ cha xuống con) qua **props**. Khi con muốn thay đổi dữ liệu, con **không tự sửa** mà **gọi một hàm cha đưa cho** để báo lên. Cha sửa state, React vẽ lại giao diện, và dữ liệu mới lại chảy xuống. Gần như mọi chức năng trong dự án đều chạy theo vòng lặp này:

> **Người dùng bấm → con gọi hàm của cha → cha cập nhật state → React render lại → giao diện mới hiện ra**

---

## Phần 2. Cái nào của React, cái nào tự viết?

Đây là câu dễ bị hỏi nhất. Có **3 loại**:

### 2.1. Hàm của React (import từ `"react"`)

Những hàm này đều bắt đầu bằng chữ `use` và được `import { ... } from "react"`.

| Hàm | Dùng để làm gì | Dùng ở đâu trong dự án |
|---|---|---|
| `useState` | Tạo một "ô nhớ" cho component. Khi giá trị đổi, React tự vẽ lại giao diện. | `App.jsx` (từ khóa, màn hình, sắp xếp...), `PostCard.jsx` (đang sửa bài?), `KhungBinhLuan.jsx` (chữ đang gõ)... |
| `useEffect` | Chạy một đoạn code **sau khi** giao diện đã hiện ra, để đồng bộ với thứ **nằm ngoài React** (tiêu đề tab, localStorage, hẹn giờ, sự kiện trên `document`). | `App.jsx`, `NewsFeed.jsx`, `useLuuTru.js`, `useDongHo.js`, `useBamRaNgoai.js` |
| `useRef` | Tạo một cái "móc" để nắm lấy một thẻ HTML thật trên trang. | `ThanhTimKiem.jsx`, `DauTrang.jsx`, `MenuTuyChon.jsx` |

Ngoài ra còn những thứ của React/React DOM có sẵn từ đầu dự án: `createRoot` và `StrictMode` (trong `main.jsx`), cú pháp JSX, thẻ rỗng `<>...</>` (Fragment), và thuộc tính `key`.

### 2.2. Hàm có sẵn của JavaScript / trình duyệt (không phải React, cũng không phải tự viết)

Những hàm này dùng được ở mọi trang web, kể cả không có React:

- **Hàm của mảng:** `map` (biến mỗi phần tử thành cái khác), `filter` (giữ lại phần tử thỏa điều kiện), `sort` (sắp xếp), `find` (tìm 1 phần tử), `reduce` (cộng dồn), `slice` (cắt 1 đoạn)
- **Hàm của chuỗi:** `includes` (có chứa không), `normalize` (tách dấu), `replace`, `toLowerCase`, `trim`, `startsWith`, `indexOf`
- **Của trình duyệt:** `localStorage` (bộ nhớ lâu dài), `setInterval` / `clearInterval` (hẹn giờ lặp lại), `document.addEventListener` (nghe sự kiện), `window.confirm` (hộp hỏi OK/Hủy), `window.scrollTo` (cuộn trang)
- **Khác:** `Date.now()` (giờ hiện tại), `JSON.stringify` / `JSON.parse` (đổi object ↔ chuỗi), `new Map()`

### 2.3. Hàm tự viết (mình đặt tên)

**Component** (tên viết hoa chữ đầu, trả về JSX): `App`, `DauTrang`, `ThanhTimKiem`, `ToSangTuKhoa`, `NewsFeed`, `PostCard`, `KhungBinhLuan`, `MenuTuyChon`, `TrangThanhVien`, `TrangCaNhan`, `ThanhDieuHuongDuoi`, `LeftSidebar`, `RightSidebar`, `Footer`.

**Custom hook** (hàm tự viết bắt đầu bằng `use`, bên trong có dùng hook của React):

| Hook | Làm gì |
|---|---|
| `useLuuTru` | Giống `useState`, nhưng tự lưu vào localStorage, nên F5 không mất dữ liệu |
| `useDongHo` | Trả về giờ hiện tại, tự cập nhật mỗi phút |
| `useBamRaNgoai` | Bấm chuột ra ngoài một vùng thì gọi hàm đóng menu |

**Hàm tiện ích** (hàm thường, không liên quan React, nằm trong `src/tienIch/`):

| Hàm | File | Làm gì |
|---|---|---|
| `boDauTiengViet` | `xuLyChuoi.js` | "Ngọc" → "ngoc" |
| `locBaiViet` | `xuLyChuoi.js` | Lọc bài viết theo từ khóa |
| `layDanhSachNguoiDung` | `xuLyChuoi.js` | Lấy danh sách tác giả không trùng nhau |
| `timNguoiDung` | `xuLyChuoi.js` | Tìm người dùng cho ô gợi ý |
| `sapXepBaiViet` | `xuLyBaiViet.js` | Sắp xếp mới nhất / nhiều thích / nhiều bình luận |
| `locTheoBoLoc` | `xuLyBaiViet.js` | Lọc Tất cả / Đã thích / Bài của tôi |
| `truocDay`, `thoiGianTuongDoi`, `thoiGianDayDu` | `thoiGian.js` | Tính và hiển thị thời gian |

**Hàm xử lý sự kiện** (viết bên trong component): `handleLike`, `xuLyBinhLuan`, `xuLySuaBaiViet`, `xuLyXoaBaiViet`, `xuLyDoiTuKhoa`, `chuyenManHinh`, `moTrangCaNhan`, `khoiPhucDuLieuMau` (trong `App.jsx`); `batDauSua`, `luuChinhSua`, `xoaBaiViet` (trong `PostCard.jsx`)...

### 2.4. Mẹo nhận biết qua cách đặt tên

- Tên bắt đầu bằng **`set`** (`setPosts`, `setTuKhoaTimKiem`) → hàm cập nhật state do `useState` trả về, **của React**.
- Tên bắt đầu bằng **`use`** → hook. Nếu import từ `"react"` thì là của React; nếu import từ `./tienIch/` thì là **tự viết**.
- Tên bắt đầu bằng **`on...` hoặc `khi...`** (`onLike`, `khiDoiTuKhoa`) → **props dạng hàm (callback)** do cha truyền xuống.
- Tên bắt đầu bằng **`xuLy...`** hoặc **`handle...`** → **hàm xử lý sự kiện tự viết**.

> 💡 **Lưu ý:** một số tên cũ từ các buổi trước vẫn để tiếng Anh (`posts`, `handleLike`, `onLike`, `showFeed`) vì câu hỏi ôn tập buổi 5 trong `RightSidebar.jsx` đang trích dẫn đúng những tên này. Code viết mới đều đặt tên tiếng Việt.

---

## Phần 3. Các khái niệm React (giải thích bằng lời)

### 3.1. Component

Component là **một hàm JavaScript trả về giao diện (JSX)**. Mỗi component giống một miếng Lego: viết một lần, dùng nhiều chỗ. Ví dụ `PostCard` được dùng ở cả bảng tin (`NewsFeed`) lẫn trang cá nhân (`TrangCaNhan`) mà không phải viết lại. Tên component **bắt buộc viết hoa chữ cái đầu**, để React phân biệt với thẻ HTML thường như `<div>`.

### 3.2. Props: dữ liệu cha truyền cho con

Props giống **tham số của hàm**. Cha viết `<PostCard post={post} tuKhoa={tuKhoa} />`, con nhận lại bằng `function PostCard({ post, tuKhoa })`.

Có hai điều cần nhớ:

1. **Props là chỉ đọc.** Con không được sửa props. Muốn đổi thì phải nhờ cha.
2. **Props có thể là hàm.** Khi cha truyền một hàm xuống (gọi là **callback**), con có thể gọi hàm đó để "báo cáo" lên cha. Ví dụ `onLike`, `onBinhLuan`, `khiDoiTuKhoa`.

📍 *Minh họa:* `App.jsx` truyền `onLike={handleLike}` → `NewsFeed` chuyển tiếp → `PostCard` gọi `onClick={() => onLike(post.id)}`.

### 3.3. State: bộ nhớ của component

State là **dữ liệu có thể thay đổi theo thời gian**, và mỗi lần thay đổi thì giao diện tự cập nhật theo. Ta tạo state bằng `useState`:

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
- ➜ Nên state `tuKhoaTimKiem` được đặt ở **`App`**. `App` truyền giá trị xuống `ThanhTimKiem` để hiển thị trong ô nhập, truyền hàm `xuLyDoiTuKhoa` xuống để `ThanhTimKiem` báo lên khi người dùng gõ, và truyền danh sách đã lọc xuống `NewsFeed`.

**Ví dụ thứ hai:** state `posts` (danh sách bài viết) nằm ở `App`, vì rất nhiều nơi cần đến nó: bảng tin, trang cá nhân, trang thành viên, thông báo, gợi ý tìm kiếm. Mọi thay đổi (thích, bình luận, sửa, xóa) đều đi qua các hàm ở `App`.

### 3.5. Đặt state ở đâu? State chung và state cục bộ

Quy tắc: **đặt state ở chỗ thấp nhất mà mọi nơi cần nó đều với tới được.**

- Dữ liệu **nhiều nơi cần** → đặt ở cha chung (`App`). Ví dụ: `posts`, `tuKhoaTimKiem`, `manHinh`, `cheDoToi`.
- Dữ liệu **chỉ một component cần** → để ngay trong component đó (state cục bộ). Ví dụ:
  - `dangSua`, `dangMoBinhLuan` trong `PostCard`: mở bình luận ở bài này không ảnh hưởng bài khác.
  - `noiDungMoi` trong `KhungBinhLuan`: chữ đang gõ dở, chưa gửi.
  - `dangMoGoiY` trong `ThanhTimKiem`, `dangMo` trong `MenuTuyChon`.

Mỗi `PostCard` có **bộ state riêng của nó**, nên 7 bài viết là 7 bộ `dangSua` độc lập với nhau.

### 3.6. Controlled Input: ô nhập do React kiểm soát

Ô nhập được gọi là "controlled" khi giá trị của nó **lấy từ state**, và mỗi lần gõ thì **cập nhật state**:

```jsx
<input value={noiDungMoi} onChange={(suKien) => setNoiDungMoi(suKien.target.value)} />
```

Nhờ vậy state luôn là "nguồn sự thật duy nhất": muốn xóa trắng ô nhập chỉ cần `setNoiDungMoi("")`. Dự án dùng kiểu này ở ô tìm kiếm, ô bình luận, ô sửa bài và ô chọn sắp xếp.

### 3.7. Derived Data: dữ liệu dẫn xuất (tính ra, không cần lưu) ⭐

Trong `App.jsx`:

```js
const baiVietSauTimKiem = locBaiViet(posts, tuKhoaTimKiem);
const baiVietSauLoc = locTheoBoLoc(baiVietSauTimKiem, boLoc, ...);
const baiVietHienThi = sapXepBaiViet(baiVietSauLoc, kieuSapXep);
```

Danh sách bài viết hiển thị **không phải là state**. Nó được **tính ra từ các state có sẵn** mỗi lần render.

**Tại sao không lưu thành state riêng?** Nếu lưu thì có hai bản dữ liệu, và phải tự giữ cho chúng khớp nhau. Lỡ quên là lỗi: ví dụ bấm Thích xong mà danh sách đã lọc vẫn hiện số like cũ. Tính trực tiếp thì luôn đúng.

> **Quy tắc:** cái gì tính được từ state hoặc props có sẵn thì **không cần** tạo state, và **không cần** `useEffect`.

Những chỗ khác cũng dùng kiểu này: `danhSachNguoiDung` (tính từ `posts`), `soThongBaoChuaXem`, `laBaiCuaToi`, `coTheGui`...

### 3.8. Cập nhật state bất biến (immutable): không sửa trực tiếp

React so sánh **object cũ với object mới** để biết có gì thay đổi. Nếu sửa thẳng vào object cũ (`post.likes++`) thì object vẫn là object cũ, React tưởng không có gì đổi nên không vẽ lại.

Vì vậy luôn **tạo bản sao mới**:

| Việc cần làm | Cách viết trong dự án |
|---|---|
| Sửa 1 bài | `prev.map(post => post.id === id ? { ...post, likes: ... } : post)` |
| Thêm bình luận | `{ ...post, binhLuan: [...post.binhLuan, binhLuanMoi] }` |
| Xóa 1 bài | `prev.filter(post => post.id !== id)` |
| Sắp xếp | `[...danhSach].sort(...)`, vì `sort()` sửa luôn mảng gốc nên phải sao chép trước |

Dấu `...` (spread) nghĩa là "chép hết các thuộc tính cũ sang, rồi ghi đè phần thay đổi".

**`setPosts(prev => ...)` là gì?** Đây là cách cập nhật dựa trên **giá trị mới nhất** của state (functional update). Nó an toàn khi giá trị mới phụ thuộc vào giá trị cũ.

### 3.9. Conditional Rendering: hiển thị có điều kiện

Có hai cách viết:

- `{dieuKien && <ThanhPhan />}`: đúng thì hiện, sai thì thôi. Ví dụ: `{laBaiCuaToi && <MenuTuyChon />}` chỉ bài của mình mới có nút "⋯".
- `{dieuKien ? <A /> : <B />}`: chọn một trong hai. Ví dụ: đang sửa thì hiện ô sửa, không thì hiện nội dung bài.

Chuyển màn hình cũng là conditional rendering: `{manHinh.loai === "thanhVien" && <TrangThanhVien />}`.

### 3.10. Danh sách và `key`

Dùng `map()` để biến mảng dữ liệu thành mảng giao diện. Mỗi phần tử cần một `key` **duy nhất và ổn định** (thường là `id`), để khi thêm, xóa hay sắp xếp, React biết thẻ nào ứng với dữ liệu nào.

Ví dụ: khi đổi sắp xếp sang "Nhiều lượt thích", các `PostCard` đổi chỗ nhưng mỗi thẻ vẫn giữ đúng state riêng (đang mở bình luận...) nhờ `key={post.id}`. Nếu dùng chỉ số (index) làm key thì state sẽ bị gán nhầm sang bài khác.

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
| `App.jsx` | Tiêu đề tab trình duyệt (`document.title`) |
| `App.jsx` | Thuộc tính `data-giao-dien` trên thẻ `<html>` (để CSS đổi sáng/tối) |
| `useLuuTru.js` | `localStorage`: state đổi thì ghi lại |
| `useDongHo.js` | Hẹn giờ `setInterval`. Cleanup bằng `clearInterval` |
| `useBamRaNgoai.js` | Sự kiện bấm chuột trên `document`. Cleanup bằng `removeEventListener` |
| `NewsFeed.jsx` | In log setup/cleanup để quan sát mount/unmount (bài buổi 5) |

**Các chỗ dự án KHÔNG dùng `useEffect` (cũng là đúng):**
- **Lọc, sắp xếp bài viết** → tính trực tiếp khi render (xem 3.7).
- **Bấm Thích, gửi bình luận, chuyển màn hình** → xử lý ngay trong hàm `onClick` / `onSubmit`.

**Tại sao phải có cleanup?** Nếu không gỡ hẹn giờ hay gỡ sự kiện khi component biến mất, chúng vẫn chạy ngầm mãi: tốn bộ nhớ và có thể gây lỗi.

### 3.12. `useRef`: móc vào thẻ HTML thật

`const khungMenu = useRef(null)` rồi gắn `<div ref={khungMenu}>`. Sau đó `khungMenu.current` chính là thẻ `<div>` thật trên trang. Dự án dùng nó để kiểm tra "chỗ vừa bấm có nằm **bên trong** menu không" (`khungMenu.current.contains(...)`). Nếu không thì đóng menu.

Khác với state, thay đổi `ref.current` **không** làm giao diện vẽ lại.

### 3.13. Custom Hook: tự đóng gói logic để dùng lại

Khi một đoạn logic có dùng hook (useState, useEffect...) được lặp lại ở nhiều nơi, ta gom nó thành **một hàm tên bắt đầu bằng `use`**. Ví dụ:

- `useBamRaNgoai` được dùng lại ở **3 chỗ**: ô gợi ý tìm kiếm, menu thông báo/tài khoản, menu "⋯".
- `useLuuTru` được dùng **2 lần** trong `App`: cho `posts` và cho `cheDoToi`.

Tên bắt buộc bắt đầu bằng `use` để React (và ESLint) biết đây là hook, và kiểm tra luật của hook (chỉ gọi ở cấp cao nhất của component, không gọi trong `if` hay vòng lặp).

### 3.14. Lazy initializer: giá trị ban đầu tính một lần

Trong `useLuuTru.js`: `useState(() => { ...đọc localStorage... })`. Khi truyền **một hàm** vào `useState`, React chỉ chạy hàm đó **ở lần render đầu tiên**. Nhờ vậy không phải đọc localStorage lại mỗi lần render.

### 3.15. Rest / Spread props: gom và chuyển tiếp props

`App` gom các props mà mọi `PostCard` đều cần vào một object:

```js
const hanhDongBaiViet = { onLike: handleLike, onBinhLuan: ..., onSua: ..., onXoa: ..., onMoTrangCaNhan: ..., bayGio };
<NewsFeed posts={...} {...hanhDongBaiViet} />        // spread: rải ra thành từng props
```

Trong `NewsFeed`: `function NewsFeed({ posts, tuKhoa, ..., ...hanhDongBaiViet })`. Phần `...` ở đây (rest) nghĩa là "gom tất cả props còn lại vào một object", rồi chuyển tiếp xuống: `<PostCard {...hanhDongBaiViet} />`. Cách này giúp không phải viết lại 6 props ở mỗi tầng.

> Truyền props qua nhiều tầng như vậy gọi là **prop drilling**. Khi dự án lớn hơn có thể thay bằng **React Context**. Dự án này chưa cần.

---

## Phần 4. Từng chức năng chạy như thế nào

### 🔍 Tìm kiếm (phần 2)
1. Người dùng gõ vào ô ở `ThanhTimKiem` → `onChange` gọi `khiDoiTuKhoa(chữ vừa gõ)`.
2. Hàm đó chính là `xuLyDoiTuKhoa` của `App` → `setTuKhoaTimKiem(...)`, đồng thời chuyển về bảng tin và hiện bảng tin nếu đang ẩn.
3. `App` render lại → `locBaiViet(posts, tuKhoaTimKiem)` tính ra danh sách mới → truyền xuống `NewsFeed`.
4. Để tìm không cần gõ dấu, `boDauTiengViet` dùng `normalize("NFD")`: tách "ọ" thành "o" + dấu, rồi xóa phần dấu. Chữ "đ" đổi riêng thành "d".
5. Gõ bắt đầu bằng `@` thì chỉ tìm theo username.
6. `ToSangTuKhoa` tìm vị trí từ khóa trong bản không dấu, rồi bọc đúng đoạn đó của bản gốc trong thẻ `<mark>` (tô vàng).
7. Ô gợi ý hiện tối đa 5 người dùng. Bấm vào một người → mở trang cá nhân người đó.

### 📌 Header (phần 1)
- Thanh công cụ dùng CSS `position: sticky; top: 0` nên dính trên cùng khi cuộn.
- Thông báo, menu tài khoản: dùng **một state** `menuDangMo` (`null` / `"thongBao"` / `"taiKhoan"`) thay vì hai biến true/false, nên chắc chắn chỉ một menu mở tại một thời điểm.
- Bấm ra ngoài thì đóng menu nhờ `useBamRaNgoai`.

### 👍 Thích dạng bật / tắt
Mỗi bài có thêm trường `daThich`. Hàm `handleLike` đảo ngược nó (`!post.daThich`): đang thích thì trừ 1 like, chưa thích thì cộng 1. Nút đổi chữ ("👍 Thích" ↔ "❤️ Đã thích") và đổi màu dựa vào `post.daThich`, đây là conditional rendering.

### 💬 Bình luận
- `PostCard` có state cục bộ `dangMoBinhLuan`: bấm "💬 Bình luận" để mở hoặc đóng.
- `KhungBinhLuan` giữ chữ đang gõ (`noiDungMoi`). Khi gửi, `preventDefault()` chặn form tải lại trang, rồi gọi `khiGuiBinhLuan(noiDung)`.
- Callback đi ngược lên: `KhungBinhLuan` → `PostCard` (gắn thêm `post.id`) → `App.xuLyBinhLuan(id, noiDung)` → tạo bình luận mới và thêm vào mảng `binhLuan` (bản sao mới).

### ✏️ Sửa / 🗑️ Xóa bài của mình
- `laBaiCuaToi = post.username === nguoiDungHienTai.tenDangNhap`. Chỉ khi đúng mới hiện nút "⋯".
- **Sửa:** `PostCard` chuyển sang chế độ sửa (`dangSua = true`), hiện ô `textarea`. Bấm Lưu thì gọi `onSua(id, noiDungMoi)` → `App` cập nhật nội dung và gắn `daChinhSua: true` (hiện chữ "Đã chỉnh sửa"). Esc hoặc Hủy để thoát.
- **Xóa:** hỏi `window.confirm` trước, rồi `onXoa(id)` → `App` dùng `filter` bỏ bài đó.

### 🕒 Thời gian "5 phút trước"
- Mỗi bài lưu `thoiGianDang` dạng số mili giây (giống `Date.now()`).
- `thoiGianTuongDoi` lấy giờ hiện tại trừ đi giờ đăng → đổi ra "Vừa xong", "x phút trước", "x giờ trước", "Hôm qua", "x ngày trước" hoặc ngày cụ thể.
- `useDongHo` cập nhật `bayGio` mỗi 60 giây → `App` render lại → chữ tự đổi mà không cần F5.
- Rê chuột vào thời gian để xem ngày giờ đầy đủ (thuộc tính `title`).

### 👥 Trang Thành viên và 👤 Trang cá nhân
- Dự án **không dùng thư viện react-router** mà dùng **một state** `manHinh` trong `App`:
  - `{ loai: "bangTin" }`: bảng tin
  - `{ loai: "thanhVien" }`: danh sách thành viên
  - `{ loai: "caNhan", tenDangNhap: "minhanh" }`: trang cá nhân của một người
- `App` dùng conditional rendering để hiện đúng màn hình. Mọi nút điều hướng (header, sidebar trái, thanh dưới cùng, bấm tên hoặc ảnh tác giả) đều gọi `chuyenManHinh(...)`.
- Danh sách thành viên là **dữ liệu dẫn xuất**: `layDanhSachNguoiDung(posts)` gom tác giả không trùng nhau (dùng `Map`), đếm số bài và tổng lượt thích.
- `TrangCaNhan` **tái sử dụng** `PostCard`, nên ở trang cá nhân vẫn thích, bình luận, sửa, xóa được như ở bảng tin.

### 💾 Lưu dữ liệu (localStorage)
- `useLuuTru("letters-social:bai-viet", initialPosts)` thay cho `useState(initialPosts)`.
- **Lần đầu:** đọc localStorage. Có dữ liệu thì dùng, không có thì dùng dữ liệu mẫu.
- **Mỗi lần `posts` đổi:** `useEffect` ghi lại bằng `JSON.stringify` (localStorage chỉ lưu được chuỗi).
- Menu tài khoản có nút **"🔄 Khôi phục dữ liệu mẫu"** để quay về ban đầu khi demo.

### 🗂️ Lọc và sắp xếp
- State `boLoc` ("tatCa" / "daThich" / "cuaToi") và `kieuSapXep` ("moiNhat" / "nhieuThichNhat" / "nhieuBinhLuanNhat") nằm ở `App`.
- **Vì sao để ở `App` mà không để trong `NewsFeed`?** Vì nút "Ẩn bảng tin" làm `NewsFeed` bị **unmount** (gỡ khỏi trang), và state bên trong nó sẽ mất theo. Để ở `App` thì ẩn rồi hiện lại vẫn giữ lựa chọn cũ (liên hệ câu 4 buổi 5).
- Thứ tự xử lý: tìm kiếm → lọc → sắp xếp. Cả ba đều là hàm thuần và là dữ liệu dẫn xuất.

### 🌙 Giao diện sáng / tối
- State `cheDoToi` (cũng lưu localStorage) → `useEffect` gắn `data-giao-dien="toi"` lên thẻ `<html>`.
- CSS dùng **biến CSS** (`--nen-the`, `--vien`, `--chu-phu`...). Chế độ tối chỉ cần đổi giá trị các biến này trong `:root[data-giao-dien="toi"]`, và các chỗ dùng biến tự đổi màu theo.

### 📱 Responsive cho điện thoại
Phần này **chỉ dùng CSS** (`@media (max-width: 700px)`), không cần JavaScript: ẩn hai sidebar và menu trên header, hiện `ThanhDieuHuongDuoi` cố định ở đáy màn hình (`position: fixed; bottom: 0`), và chừa khoảng trống phía dưới để thanh này không che nội dung.

---

## Phần 5. Câu hỏi vấn đáp thường gặp và cách trả lời

**❓ Props và State khác nhau thế nào?**
Props là dữ liệu cha truyền cho con, con chỉ được đọc. State là dữ liệu riêng của component, thay đổi bằng hàm `set...` và mỗi lần đổi thì giao diện vẽ lại.

**❓ Lifting State Up là gì? Cho ví dụ trong dự án.**
Là đưa state lên component cha chung khi nhiều component con cần dùng chung. Ví dụ: `tuKhoaTimKiem` đặt ở `App` vì `ThanhTimKiem` cần để nhập còn `NewsFeed` cần để hiển thị kết quả, mà hai component này không phải cha con với nhau.

**❓ Con muốn thay đổi dữ liệu của cha thì làm sao?**
Cha truyền xuống một hàm (callback) qua props. Con gọi hàm đó, kèm dữ liệu cần thiết. Ví dụ `PostCard` gọi `onLike(post.id)`, thực chất là chạy `handleLike` của `App`.

**❓ Tại sao danh sách bài viết đã lọc không phải là state?**
Vì nó tính được từ `posts` và `tuKhoaTimKiem`. Lưu thêm state thì phải tự đồng bộ hai bản dữ liệu, rất dễ sai lệch. Tính trực tiếp khi render thì luôn đúng.

**❓ Tại sao phải viết `{ ...post, likes: ... }` mà không sửa thẳng `post.likes++`?**
Vì React so sánh tham chiếu: object cũ bị sửa vẫn là object cũ, React không nhận ra thay đổi nên không render lại. Phải tạo object mới.

**❓ Tại sao phải `[...danhSach].sort()` mà không `danhSach.sort()`?**
Vì `sort()` sửa luôn mảng gốc, mà mảng gốc là state. Không được sửa state trực tiếp, nên phải sao chép trước.

**❓ `useEffect` dùng khi nào? Chỗ nào trong dự án không cần `useEffect`?**
Dùng để đồng bộ với thứ ngoài React: tiêu đề tab, localStorage, hẹn giờ, sự kiện trên `document`. Không cần cho việc tính toán dữ liệu (lọc, sắp xếp) hay xử lý click; những việc đó làm trong lúc render hoặc trong event handler.

**❓ Cleanup trong `useEffect` để làm gì? Cho ví dụ.**
Để dọn dẹp khi component bị gỡ, tránh chạy ngầm và rò rỉ bộ nhớ. Ví dụ `useDongHo` gọi `clearInterval`, `useBamRaNgoai` gọi `removeEventListener`.

**❓ Custom hook là gì? Dự án có những hook nào?**
Là hàm tự viết, tên bắt đầu bằng `use`, bên trong dùng các hook của React, để đóng gói logic dùng lại nhiều nơi. Dự án có `useLuuTru`, `useDongHo`, `useBamRaNgoai`.

**❓ `useRef` khác `useState` thế nào?**
Cả hai đều giữ giá trị giữa các lần render. Nhưng đổi state thì giao diện vẽ lại, còn đổi ref thì không. Dự án dùng ref để nắm thẻ HTML thật, nhằm kiểm tra có bấm ra ngoài menu hay không.

**❓ Tại sao cần `key` khi dùng `map()`?**
Để React nhận ra phần tử nào là phần tử nào khi danh sách thay đổi (thêm, xóa, sắp xếp lại), nhờ đó giữ đúng state cho từng thẻ. Key nên là `id` duy nhất, không nên dùng index.

**❓ Chuyển trang không dùng react-router thì làm thế nào?**
Dùng một state `manHinh` ở `App` để ghi nhớ đang xem màn hình nào, rồi dùng conditional rendering để hiện component tương ứng. Nhược điểm là không có đường dẫn URL riêng cho từng trang, nên không bấm nút Back của trình duyệt được.

**❓ Tại sao F5 không mất dữ liệu?**
Vì `useLuuTru` lưu `posts` vào localStorage mỗi khi nó thay đổi, và lần tải trang sau thì đọc lại từ localStorage làm giá trị ban đầu.

**❓ Controlled input là gì?**
Là ô nhập có `value` lấy từ state và `onChange` cập nhật state. Nhờ đó React kiểm soát hoàn toàn nội dung ô nhập, ví dụ muốn xóa trắng chỉ cần set state về chuỗi rỗng.
