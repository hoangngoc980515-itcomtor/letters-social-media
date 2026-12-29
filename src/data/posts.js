import { truocDay } from "../tienIch/thoiGian";

// Mỗi bài viết gồm:
//  - id, author, username, content, avatar: như các buổi trước
//  - thoiGianDang: mốc thời gian đăng bài (để hiện "5 phút trước")
//  - binhLuan: danh sách bình luận của bài
//  - chuDe: "Học tập" | "Công nghệ" | "Chia sẻ" (Buổi 7: lọc theo chủ đề)
//  - CẢM XÚC (Buổi 9: mỗi tài khoản có cảm xúc riêng):
//      likes     : TỔNG số lượt cảm xúc (giữ tên cũ từ Buổi 5)
//      demCamXuc : đếm theo từng loại, vd { thich: 3, yeuThich: 5 } (tổng = likes)
//      camXucCua : tài khoản nào đã chọn cảm xúc gì, vd { hoangngoc: "yeuThich" }
//    Số đếm có thể lớn hơn số người trong camXucCua vì có cả người ngoài lớp.
//  - nguoiLuu: danh sách tên đăng nhập đã lưu bài này
//  - Các trường KHÔNG bắt buộc:
//      anh   : tên ảnh trong public/images, hoặc chuỗi ảnh người dùng tải lên
//      viTri : vị trí ghim khi đăng bài { ten, lng, lat } (Buổi 9 - Mapbox)
//  - Mỗi bình luận có thể có: luotThich, nguoiThich (ai đã thích), traLoi (mảng câu trả lời)
//  - daThich / camXuc / daLuu KHÔNG lưu nữa: App tự tính theo tài khoản đang đăng nhập
//    (xem tienIch/taiKhoan.js)
export const initialPosts = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    username: "minhanh",
    thoiGianDang: truocDay({ ngay: 2, gio: 3 }),
    content: "Hôm nay bắt đầu học React! #react #hocreact",
    chuDe: "Học tập",
    likes: 4,
    demCamXuc: { thich: 2, yeuThich: 2 },
    camXucCua: {},
    nguoiLuu: [],
    viTri: { ten: "Trường Cao đẳng Công nghệ Thông tin TP.HCM", lng: 106.6292, lat: 10.7765 },
    avatar: "avatar-1.png",
    binhLuan: [
      {
        id: 101,
        tacGia: "Trần Quốc Bảo",
        tenDangNhap: "quocbao",
        anhDaiDien: "avatar-2.png",
        noiDung: "Cố lên nha, React vui lắm! 💪",
        thoiGian: truocDay({ ngay: 2, gio: 2 }),
        luotThich: 2,
        nguoiThich: [],
        traLoi: [
          {
            id: 102,
            tacGia: "Nguyễn Minh Anh",
            tenDangNhap: "minhanh",
            anhDaiDien: "avatar-1.png",
            noiDung: "@quocbao Cảm ơn Bảo nha! 🥰",
            thoiGian: truocDay({ ngay: 2, gio: 1 }),
            luotThich: 1,
            nguoiThich: [],
            traLoi: [],
          },
        ],
      },
    ],
  },
  {
    id: 2,
    author: "Trần Quốc Bảo",
    username: "quocbao",
    thoiGianDang: truocDay({ ngay: 1, gio: 5 }),
    content: "Mình vừa tạo Component đầu tiên. #react #component",
    chuDe: "Công nghệ",
    likes: 7,
    demCamXuc: { thich: 4, yeuThich: 2, haha: 1 },
    camXucCua: {},
    nguoiLuu: [],
    avatar: "avatar-2.png",
    binhLuan: [
      {
        id: 201,
        tacGia: "Lê Hoài Nam",
        tenDangNhap: "hoainam",
        anhDaiDien: "avatar-3.png",
        noiDung: "Component đầu tiên của mình là cái nút bấm 😆",
        thoiGian: truocDay({ ngay: 1, gio: 4 }),
      },
      {
        id: 202,
        tacGia: "Phạm Thu Hà",
        tenDangNhap: "thuha",
        anhDaiDien: "avatar-4.png",
        noiDung: "Nhớ tên Component phải viết hoa chữ cái đầu nha!",
        thoiGian: truocDay({ ngay: 1, gio: 3 }),
      },
    ],
  },
  {
    id: 3,
    author: "Lê Hoài Nam",
    username: "hoainam",
    thoiGianDang: truocDay({ gio: 9 }),
    content: "Props giúp tái sử dụng giao diện. #props",
    chuDe: "Học tập",
    likes: 2,
    demCamXuc: { thich: 1, yeuThich: 1 },
    camXucCua: {},
    nguoiLuu: [],
    avatar: "avatar-3.png",
    binhLuan: [],
  },
  {
    id: 4,
    author: "Phạm Thu Hà",
    username: "thuha",
    thoiGianDang: truocDay({ gio: 6 }),
    content: "State thay đổi, giao diện cập nhật. #state #react",
    chuDe: "Học tập",
    likes: 9,
    demCamXuc: { yeuThich: 5, thich: 3, wow: 1 },
    camXucCua: {},
    nguoiLuu: [],
    avatar: "avatar-4.png",
    binhLuan: [
      {
        id: 401,
        tacGia: "Võ Gia Huy",
        tenDangNhap: "giahuy",
        anhDaiDien: "avatar-5.png",
        noiDung: "Chuẩn luôn! Gọi setState là React render lại.",
        thoiGian: truocDay({ gio: 5 }),
      },
    ],
  },
  {
    id: 5,
    author: "Võ Gia Huy",
    username: "giahuy",
    thoiGianDang: truocDay({ gio: 3 }),
    content:
      "Cùng xây dựng Letters Social Mini! Mỗi buổi học mình lại thêm một chức năng mới: đăng bài, thích, bình luận, tìm kiếm, hashtag, lọc theo chủ đề... Ai có ý tưởng hay thì bình luận bên dưới nhé! #lettersocial",
    chuDe: "Công nghệ",
    likes: 3,
    demCamXuc: { thich: 2, haha: 1 },
    camXucCua: {},
    nguoiLuu: [],
    avatar: "avatar-5.png",
    binhLuan: [],
  },

  // Bài tập bổ sung - Bài viết số 6
  {
    id: 6,
    author: "Nguyễn Thị Hoàng Ngọc",
    username: "hoangngoc",
    thoiGianDang: truocDay({ gio: 1, phut: 20 }),
    content: "Mình đã hiểu Props, Callback và Lifting State Up trong React! #props #liftingstateup",
    chuDe: "Học tập",
    likes: 0,
    demCamXuc: {},
    camXucCua: {},
    nguoiLuu: [],
    avatar: "avatar-4.png",
    binhLuan: [],
  },

  // Bài tập bổ sung - Bài viết số 7
  {
    id: 7,
    author: "Trần Minh Khang",
    username: "minhkhang",
    thoiGianDang: truocDay({ phut: 15 }),
    content:
      "Hoàn thành bài thực hành Buổi 5. Chúc cả lớp một mùa Giáng Sinh vui vẻ! 🎄 #giangsinh",
    anh: "christmas-header.jpg",
    chuDe: "Chia sẻ",
    likes: 0,
    demCamXuc: {},
    camXucCua: {},
    nguoiLuu: [],
    viTri: { ten: "Nhà thờ Đức Bà Sài Gòn, Quận 1", lng: 106.699, lat: 10.7798 },
    avatar: "avatar-5.png",
    binhLuan: [],
  },
];
