import { truocDay } from "../tienIch/thoiGian";

// Mỗi bài viết gồm:
//  - id, author, username, content, likes, avatar: như các buổi trước
//  - thoiGianDang: mốc thời gian đăng bài (để hiện "5 phút trước")
//  - daThich: người dùng hiện tại đã bấm Thích chưa (true/false)
//  - binhLuan: danh sách bình luận của bài
//  - chuDe: "Học tập" | "Công nghệ" | "Chia sẻ" (Buổi 7: lọc theo chủ đề)
//  - Các trường KHÔNG bắt buộc (không có thì coi như false / không có):
//      camXuc: cảm xúc mình đã chọn ("thich", "yeuThich", "haha"...)
//      daLuu : mình đã lưu bài này chưa
//      anh   : tên ảnh trong public/images, hoặc chuỗi ảnh người dùng tải lên
//  - Mỗi bình luận có thể có: luotThich, daThich, traLoi (mảng câu trả lời)
export const initialPosts = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    username: "minhanh",
    thoiGianDang: truocDay({ ngay: 2, gio: 3 }),
    content: "Hôm nay bắt đầu học React! #react #hocreact",
    chuDe: "Học tập",
    likes: 4,
    daThich: false,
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
        daThich: false,
        traLoi: [
          {
            id: 102,
            tacGia: "Nguyễn Minh Anh",
            tenDangNhap: "minhanh",
            anhDaiDien: "avatar-1.png",
            noiDung: "@quocbao Cảm ơn Bảo nha! 🥰",
            thoiGian: truocDay({ ngay: 2, gio: 1 }),
            luotThich: 1,
            daThich: false,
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
    daThich: false,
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
    daThich: false,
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
    daThich: false,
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
    daThich: false,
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
    daThich: false,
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
    daThich: false,
    avatar: "avatar-5.png",
    binhLuan: [],
  },
];
