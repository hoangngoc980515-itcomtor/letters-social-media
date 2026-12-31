import { useEffect, useState } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import DauTrang from "./components/DauTrang";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import LeftSidebar from "./components/LeftSidebar";
import RightSidebar from "./components/RightSidebar";
import TrangThanhVien from "./components/TrangThanhVien";
import TrangCaNhan from "./components/TrangCaNhan";
import ThanhDieuHuongDuoi from "./components/ThanhDieuHuongDuoi";
// Buổi 10: mỗi trang (Page) là 1 component riêng trong thư mục pages/
import HomePage from "./pages/HomePage";
import CreatePostPage from "./pages/CreatePostPage";
import MapPage from "./pages/MapPage";
import ProfilePage from "./pages/ProfilePage";
import AboutPage from "./pages/AboutPage";
import HelpPage from "./pages/HelpPage";
import NotFoundPage from "./pages/NotFoundPage";
import { initialPosts } from "./data/posts";
import { timNguoiDung, TEN_DANG_NHAP_MAC_DINH } from "./data/nguoiDungHienTai";
import { danhSachThanhVien } from "./data/thanhVien";
import { locBaiViet, layDanhSachNguoiDung } from "./tienIch/xuLyChuoi";
import { sapXepBaiViet, locTheoBoLoc, locTheoChuDe, TAT_CA_CHU_DE } from "./tienIch/xuLyBaiViet";
import { demHashtag } from "./tienIch/hashtag";
import { doiBinhLuan } from "./tienIch/binhLuan";
import { useLuuTru } from "./tienIch/useLuuTru";
import { useDongHo } from "./tienIch/useDongHo";
import { getPosts, sendPost, ghepBaiApi, laBaiTuApi } from "./services/postService";
import { doiCamXuc } from "./tienIch/camXuc";
import { xemTheoTaiKhoan, batTatTrongMang } from "./tienIch/taiKhoan";
import { useChonViTri } from "./tienIch/useChonViTri";
import { layGiaoDien, GIAO_DIEN_MAC_DINH } from "./data/giaoDien";

function App() {
  // ================= 1. STATE =================
  // posts và giaoDien được LƯU VÀO localStorage (F5 không mất)
  // Buổi 9 đổi cấu trúc bài viết (cảm xúc theo từng tài khoản) nên dùng khóa lưu mới "-v2"
  const [posts, setPosts] = useLuuTru("letters-social:bai-viet-v2", initialPosts);
  // Giao diện: "noel" (Giáng Sinh), "tet" (Tết), "toi" (Tối). Trước đây chỉ có bật / tắt chế độ tối.
  const [giaoDien, setGiaoDien] = useLuuTru("letters-social:giao-dien", GIAO_DIEN_MAC_DINH);
  // Buổi 9: tài khoản đang đăng nhập (chỉ lưu tên đăng nhập, thông tin đầy đủ là dữ liệu dẫn xuất)
  const [tenDangNhapHienTai, setTenDangNhapHienTai] = useLuuTru("letters-social:tai-khoan", TEN_DANG_NHAP_MAC_DINH);
  // Mỗi tài khoản theo dõi những ai, vd { hoangngoc: ["minhanh"], quocbao: [] }
  const [theoDoiCua, setTheoDoiCua] = useLuuTru("letters-social:theo-doi-cua", {});
  // Vị trí nhà đã đổi (ghi đè lên vị trí trong thanhVien.js), vd { hoangngoc: { ten, lng, lat } }
  const [nhaDaDoi, setNhaDaDoi] = useLuuTru("letters-social:nha", {});

  const [showFeed, setShowFeed] = useState(true);
  // State lưu từ khóa tìm kiếm - đặt ở App (component cha) để cả
  // DauTrang (nơi nhập) và NewsFeed (nơi hiển thị) cùng dùng được -> Lifting State Up
  const [tuKhoaTimKiem, setTuKhoaTimKiem] = useState("");
  const [kieuSapXep, setKieuSapXep] = useState("moiNhat");
  const [boLoc, setBoLoc] = useState("tatCa");
  // Buổi 7: lọc theo chủ đề (Buổi 10: khung đăng bài đã chuyển sang trang riêng "/create")
  const [chuDeDangChon, setChuDeDangChon] = useState(TAT_CA_CHU_DE);
  // Buổi 8: trạng thái gọi API (Loading / Error)
  const [dangTaiApi, setDangTaiApi] = useState(true); // đang GET lần đầu
  const [loiTaiApi, setLoiTaiApi] = useState(""); // "" = không có lỗi
  const [dangTaiLai, setDangTaiLai] = useState(false); // nâng cao A: Loading riêng của nút Tải lại
  const [dangGuiBai, setDangGuiBai] = useState(false); // đang POST
  const [loiGuiBai, setLoiGuiBai] = useState("");
  // Buổi 10: trước đây state manHinh quyết định đang xem bảng tin / thành viên / trang cá nhân.
  // Nay mỗi màn hình là 1 Route có URL riêng -> chỉ còn cần nhớ đang xem trang cá nhân của AI
  // (null = của chính mình). Buổi 11 sẽ đưa tên này lên URL bằng Dynamic Route (/user/:id).
  const [tenDangNhapDangXem, setTenDangNhapDangXem] = useState(null);
  // Buổi 9 - bản đồ ở Footer: hiện / ẩn và vị trí đã chọn (đúng slide: App giữ state vị trí)
  const [hienBanDo, setHienBanDo] = useState(false);
  const [viTriDaChon, setSelectedLocation] = useChonViTri(); // setSelectedLocation: đúng tên trong slide

  // Giờ hiện tại, tự cập nhật mỗi phút (để "5 phút trước" tự đổi)
  const bayGio = useDongHo();

  // Buổi 10: useNavigate() trả về hàm navigate("/duong-dan") để CHUYỂN TRANG BẰNG CODE
  // (khác Link/NavLink là chuyển trang khi người dùng bấm). useLocation() cho biết URL hiện tại.
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // ================= 2. DỮ LIỆU DẪN XUẤT =================
  // Tính ra từ state có sẵn mỗi lần render: KHÔNG tạo thêm state, KHÔNG cần useEffect
  const danhSachNguoiDung = layDanhSachNguoiDung(danhSachThanhVien, posts, nhaDaDoi);
  // Buổi 9: người đang đăng nhập + những gì "của riêng" tài khoản này
  const nguoiDungHienTai = timNguoiDung(danhSachNguoiDung, tenDangNhapHienTai);
  const toi = nguoiDungHienTai.tenDangNhap; // viết tắt cho gọn
  const thongTinGiaoDien = layGiaoDien(giaoDien); // { ma, ten, bieuTuong, nhanDauTrang, kyHieuRoi, ... }
  const dangTheoDoi = theoDoiCua[toi] ?? [];
  // Tính daThich / camXuc / daLuu theo tài khoản đang đăng nhập (xem tienIch/taiKhoan.js)
  const baiVietTheoTaiKhoan = posts.map((post) => xemTheoTaiKhoan(post, toi));
  const baiVietSauTimKiem = locBaiViet(baiVietTheoTaiKhoan, tuKhoaTimKiem);
  const baiVietSauChuDe = locTheoChuDe(baiVietSauTimKiem, chuDeDangChon);
  const baiVietSauLoc = locTheoBoLoc(baiVietSauChuDe, boLoc, toi, dangTheoDoi);
  const baiVietHienThi = sapXepBaiViet(baiVietSauLoc, kieuSapXep);
  const hashtagNoiBat = demHashtag(posts); // top 5 hashtag, đếm từ tất cả bài viết
  // Buổi 8 - nâng cao C: đếm bài lấy từ API và bài cục bộ
  const soBaiApi = posts.filter(laBaiTuApi).length;
  const soBaiCucBo = posts.length - soBaiApi;
  // Buổi 9: các ghim trên bản đồ Footer = nhà thành viên (xanh lá) + bài viết có vị trí (xanh dương)
  const diemTrenBanDo = [
    ...danhSachNguoiDung
      .filter((nguoiDung) => nguoiDung.nha)
      .map((nguoiDung) => ({
        id: `nha-${nguoiDung.tenDangNhap}`,
        lng: nguoiDung.nha.lng,
        lat: nguoiDung.nha.lat,
        mau: "#2a9d5c",
        chuThich: `🏠 Nhà của ${nguoiDung.ten} - ${nguoiDung.nha.ten}`,
      })),
    ...posts
      .filter((post) => post.viTri)
      .map((post) => ({
        id: `bai-${post.id}`,
        lng: post.viTri.lng,
        lat: post.viTri.lat,
        mau: "#2563eb",
        chuThich: `📍 ${post.author} tại ${post.viTri.ten}: "${post.content.slice(0, 60)}"`,
      })),
  ];

  // ================= 3. EFFECT (đồng bộ với bên ngoài React) =================
  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  // Buổi 8: GET bài viết từ API 1 lần khi App vừa hiện lên
  useEffect(() => {
    const boHuy = new AbortController(); // dùng để hủy request nếu App bị gỡ
    async function taiBaiViet() {
      try {
        setDangTaiApi(true);
        setLoiTaiApi("");
        const baiApi = await getPosts(boHuy.signal);
        // KHÔNG setPosts(baiApi): sẽ mất bài mẫu. Ghép thêm vào danh sách cũ, bỏ bài trùng id
        setPosts(cu => ghepBaiApi(cu, baiApi));
      } catch (loi) {
        if (loi.name !== "AbortError") setLoiTaiApi(loi.message); // bị hủy chủ động thì không báo lỗi
      } finally {
        if (!boHuy.signal.aborted) setDangTaiApi(false);
      }
    }
    taiBaiViet();
    return () => boHuy.abort(); // cleanup: App bị gỡ (hoặc StrictMode chạy thử) -> hủy request
  }, [setPosts]); // setPosts không bao giờ đổi -> effect chỉ chạy 1 lần

  // Buổi 10: chuyển sang trang khác thì cuộn lên đầu trang (giống web nhiều trang bình thường)
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  // Gắn thuộc tính data-giao-dien lên thẻ <html> để CSS đổi màu theo giao diện (Giáng Sinh / Tết / Tối)
  useEffect(() => {
    document.documentElement.dataset.giaoDien = thongTinGiaoDien.ma; // CSS đổi màu theo data-giao-dien
  }, [thongTinGiaoDien.ma]);

  // ================= 4. HÀM XỬ LÝ SỰ KIỆN =================
  // Thích dạng bật / tắt: đang thích thì bỏ thích (-1), chưa thích thì thích (+1)
  // Buổi 9: cảm xúc lưu THEO TÀI KHOẢN (camXucCua), doiCamXuc tự cập nhật likes và demCamXuc
  function handleLike(id) {
    setPosts(prev => prev.map(post => {
      if (post.id !== id) return post;
      const daThich = Boolean(post.camXucCua?.[toi]);
      return doiCamXuc(post, toi, daThich ? null : "thich"); // bấm nút Thích thường = cảm xúc 👍
    }));
  }

  // Chọn 1 cảm xúc trên thanh cảm xúc (👍 ❤️ 😆 😮 😢 😡)
  function xuLyCamXuc(id, loai) {
    setPosts(prev => prev.map(post => {
      if (post.id !== id) return post;
      const loaiCu = post.camXucCua?.[toi] ?? null;
      // Chọn lại đúng cảm xúc đang có -> bỏ (null). Chọn loại khác -> đổi sang loại đó.
      // (doiCamXuc tự lo: đổi loại thì tổng likes giữ nguyên, thêm mới thì +1, bỏ thì -1)
      return doiCamXuc(post, toi, loaiCu === loai ? null : loai);
    }));
  }

  // Lưu / bỏ lưu bài viết (Buổi 9: thêm / bớt tên mình trong mảng nguoiLuu)
  function xuLyLuuBai(id) {
    setPosts(prev => prev.map(post =>
      post.id === id ? { ...post, nguoiLuu: batTatTrongMang(post.nguoiLuu, toi) } : post
    ));
  }

  // Theo dõi / bỏ theo dõi 1 thành viên (Buổi 9: danh sách riêng của tài khoản đang đăng nhập)
  function xuLyTheoDoi(tenDangNhap) {
    setTheoDoiCua(prev => ({
      ...prev, // giữ nguyên danh sách của các tài khoản khác
      [toi]: batTatTrongMang(prev[toi], tenDangNhap), // đang theo dõi -> bỏ, chưa -> thêm (mảng MỚI)
    }));
  }

  // Bài tập nâng cao A: bấm nút "Tải lại từ API" (sự kiện của người dùng -> gọi trong hàm, không dùng useEffect)
  async function taiLaiTuApi() {
    try {
      setDangTaiLai(true);
      setLoiTaiApi("");
      const baiApi = await getPosts();
      setPosts(cu => ghepBaiApi(cu, baiApi)); // bài đã có id thì bỏ qua -> không bị trùng
    } catch (loi) {
      setLoiTaiApi(loi.message);
    } finally {
      setDangTaiLai(false);
    }
  }

  // Đăng bài mới (Buổi 8: gửi POST lên API trước, thành công mới thêm vào bảng tin)
  // Trả về true/false để KhungDangBai biết có nên xóa trắng form không (nâng cao B)
  async function xuLyDangBai(noiDung, chuDe, anh, viTri = null) {
    try {
      setDangGuiBai(true);
      setLoiGuiBai("");
      await sendPost({ content: noiDung, chuDe }); // chờ server trả lời; lỗi thì nhảy xuống catch
    } catch (loi) {
      setLoiGuiBai(`${loi.message}. Nội dung vẫn còn trong form, bấm Đăng bài để thử lại.`);
      return false; // báo cho form: KHÔNG xóa nội dung
    } finally {
      setDangGuiBai(false);
    }

    const baiVietMoi = {
      id: Date.now(), // dùng thời điểm hiện tại làm id (không trùng)
      author: nguoiDungHienTai.ten,
      username: nguoiDungHienTai.tenDangNhap,
      avatar: nguoiDungHienTai.anhDaiDien,
      thoiGianDang: Date.now(),
      content: noiDung,
      chuDe,
      anh, // chuỗi ảnh, hoặc null nếu không chọn ảnh
      viTri, // Buổi 9: vị trí ghim { ten, lng, lat }, hoặc null
      likes: 0,
      demCamXuc: {},
      camXucCua: {},
      nguoiLuu: [],
      binhLuan: [],
    };
    setPosts(prev => [baiVietMoi, ...prev]); // tạo mảng MỚI: bài mới + các bài cũ

    // Bỏ tìm kiếm / bộ lọc để chắc chắn thấy ngay bài vừa đăng ở đầu bảng tin
    setTuKhoaTimKiem("");
    setBoLoc("tatCa");
    setChuDeDangChon(TAT_CA_CHU_DE);
    setKieuSapXep("moiNhat");
    setShowFeed(true);
    return true; // báo cho form: được xóa nội dung
  }

  // Buổi 10: đăng bài từ trang "/create" -> thành công thì navigate("/") về bảng tin để thấy bài mới.
  // (Đăng trên trang cá nhân thì dùng thẳng xuLyDangBai: ở lại trang đó, không chuyển trang.)
  async function handleAddPost(noiDung, chuDe, anh, viTri) {
    const thanhCong = await xuLyDangBai(noiDung, chuDe, anh, viTri);
    if (thanhCong) navigate("/");
    return thanhCong; // vẫn trả true/false cho form như Buổi 8-9
  }

  // Đưa bảng tin về trạng thái "hiện tất cả bài" (dùng chung cho nhiều nút điều hướng)
  function datLaiBoLocBangTin() {
    setBoLoc("tatCa");
    setChuDeDangChon(TAT_CA_CHU_DE);
    setTuKhoaTimKiem("");
    setShowFeed(true);
  }

  // Bấm "🏠 Bảng tin" (menu trái, thanh dưới, nút quay lại ở trang cá nhân):
  // về trang "/" và xem LẠI TẤT CẢ bài (bỏ bộ lọc "Đã lưu", chủ đề, từ khóa)
  function moBangTin() {
    datLaiBoLocBangTin();
    navigate("/");
  }

  // Thêm bình luận. idBinhLuanCha = null: bình luận mới; có id: là câu TRẢ LỜI bình luận đó
  function xuLyBinhLuan(idBaiViet, noiDung, idBinhLuanCha = null) {
    const binhLuanMoi = {
      id: Date.now(),
      tacGia: nguoiDungHienTai.ten,
      tenDangNhap: nguoiDungHienTai.tenDangNhap,
      anhDaiDien: nguoiDungHienTai.anhDaiDien,
      noiDung,
      thoiGian: Date.now(),
      luotThich: 0,
      nguoiThich: [], // Buổi 9: ai đã thích bình luận này
      traLoi: [],
    };
    setPosts(prev => prev.map(post => {
      if (post.id !== idBaiViet) return post;
      if (idBinhLuanCha === null) {
        return { ...post, binhLuan: [...post.binhLuan, binhLuanMoi] }; // tạo mảng bình luận MỚI
      }
      // Trả lời: tìm bình luận cha, tạo mảng traLoi MỚI có thêm câu trả lời
      return {
        ...post,
        binhLuan: doiBinhLuan(post.binhLuan, idBinhLuanCha, (cha) => ({
          ...cha,
          traLoi: [...(cha.traLoi ?? []), binhLuanMoi],
        })),
      };
    }));
  }

  // Thích / bỏ thích 1 bình luận (kể cả câu trả lời)
  function xuLyThichBinhLuan(idBaiViet, idBinhLuan) {
    setPosts(prev => prev.map(post =>
      post.id === idBaiViet
        ? {
            ...post,
            binhLuan: doiBinhLuan(post.binhLuan, idBinhLuan, (bl) => {
              const daThich = (bl.nguoiThich ?? []).includes(toi); // Buổi 9: thích theo tài khoản
              return {
                ...bl,
                nguoiThich: batTatTrongMang(bl.nguoiThich, toi),
                luotThich: (bl.luotThich ?? 0) + (daThich ? -1 : 1),
              };
            }),
          }
        : post
    ));
  }

  function xuLySuaBaiViet(id, noiDungMoi) {
    setPosts(prev => prev.map(post =>
      post.id === id ? { ...post, content: noiDungMoi, daChinhSua: true } : post
    ));
  }

  function xuLyXoaBaiViet(id) {
    setPosts(prev => prev.filter(post => post.id !== id)); // giữ lại các bài KHÁC id cần xóa
  }

  function khoiPhucDuLieuMau() {
    if (window.confirm("Khôi phục dữ liệu mẫu? Lượt thích, bình luận và chỉnh sửa sẽ bị xóa.")) {
      setPosts(initialPosts);
    }
  }

  // Mở trang cá nhân của 1 thành viên: nhớ tên người cần xem rồi chuyển tới Route "/trang-ca-nhan"
  function moTrangCaNhan(tenDangNhap) {
    setTenDangNhapDangXem(tenDangNhap);
    navigate("/trang-ca-nhan");
  }

  function xuLyDoiTuKhoa(tuKhoaMoi) {
    setTuKhoaTimKiem(tuKhoaMoi);
    // Gõ tìm kiếm -> tự quay về trang chủ "/" (kết quả hiện ở bảng tin) và hiện bảng tin nếu đang ẩn
    if (tuKhoaMoi.trim() !== "") {
      setShowFeed(true);
      if (pathname !== "/") navigate("/");
    }
  }

  // Bấm vào 1 hashtag (trong bài viết hoặc ở ô "Hashtag nổi bật"):
  // coi như gõ "#react" vào ô tìm kiếm -> tái sử dụng toàn bộ chức năng tìm kiếm
  function xuLyBamHashtag(hashtag) {
    xuLyDoiTuKhoa(hashtag); // đổi từ khóa + về bảng tin + hiện bảng tin
    setBoLoc("tatCa"); // bỏ bộ lọc để không bị sót bài
    setChuDeDangChon(TAT_CA_CHU_DE);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Menu "🔖 Đã lưu": về bảng tin và lọc các bài đã lưu
  function moBaiDaLuu() {
    setShowFeed(true);
    setTuKhoaTimKiem("");
    setChuDeDangChon(TAT_CA_CHU_DE);
    setBoLoc("daLuu");
    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Bài tập nâng cao Buổi 7: đưa tất cả bộ lọc về mặc định
  function xoaBoLoc() {
    setChuDeDangChon(TAT_CA_CHU_DE);
    setBoLoc("tatCa");
  }

  // ===== Buổi 9 =====
  // Đăng nhập tài khoản khác: đổi state rồi mở trang cá nhân của người đó (có khung đăng bài)
  function dangNhap(tenDangNhap) {
    setTenDangNhapHienTai(tenDangNhap);
    setBoLoc("tatCa"); // bộ lọc "Bài của tôi", "Đã lưu"... của người cũ không còn đúng nữa
    moTrangCaNhan(tenDangNhap);
  }

  // Bấm 1 bài trong bảng thống kê: về bảng tin, bỏ lọc, rồi cuộn tới đúng bài đó
  function xemBaiViet(id) {
    navigate("/");
    setShowFeed(true);
    setTuKhoaTimKiem("");
    setChuDeDangChon(TAT_CA_CHU_DE);
    setBoLoc("tatCa");
    // Đợi React vẽ xong bảng tin (và cuộn lên đầu khi đổi trang) rồi mới tìm thẻ bài viết
    setTimeout(() => {
      const theBaiViet = document.getElementById(`bai-viet-${id}`);
      theBaiViet?.scrollIntoView({ behavior: "smooth", block: "center" });
      theBaiViet?.classList.add("nhap-nhay");
      setTimeout(() => theBaiViet?.classList.remove("nhap-nhay"), 1600);
    }, 100);
  }

  // Bấm 1 chủ đề trong bảng thống kê: về bảng tin và lọc theo chủ đề đó
  function chonChuDeTuThongKe(chuDe) {
    navigate("/");
    setShowFeed(true);
    setBoLoc("tatCa"); // đang ở "Đã lưu" thì bỏ, để thấy đủ bài của chủ đề
    setChuDeDangChon(chuDe);
    document.getElementById("feed-area")?.scrollIntoView({ behavior: "smooth" });
  }

  // Lưu vị trí nhà mới của tài khoản đang đăng nhập
  function xuLyDoiNha(nhaMoi) {
    setNhaDaDoi(prev => ({ ...prev, [toi]: nhaMoi }));
  }

  // Gom các props mà mọi PostCard đều cần vào 1 object, rồi truyền bằng {...hanhDongBaiViet}
  const hanhDongBaiViet = {
    onLike: handleLike,
    onCamXuc: xuLyCamXuc,
    onLuuBai: xuLyLuuBai,
    onBinhLuan: xuLyBinhLuan,
    onThichBinhLuan: xuLyThichBinhLuan,
    onSua: xuLySuaBaiViet,
    onXoa: xuLyXoaBaiViet,
    onMoTrangCaNhan: moTrangCaNhan,
    onBamHashtag: xuLyBamHashtag,
    bayGio,
    kyHieuTrangTri: thongTinGiaoDien.kyHieuThe, // trang trí góc bài viết: ❄ (Giáng Sinh) hoặc 🌸 (Tết)
    tenDangNhapHienTai: toi, // Buổi 9: PostCard cần để biết bài nào là "của tôi"
  };

  // Buổi 10: các props của NewsFeed (trang chủ) gom vào 1 object, HomePage truyền tiếp bằng {...}
  const thamSoBangTin = {
    posts: baiVietHienThi,
    tuKhoa: tuKhoaTimKiem,
    tongSoBaiViet: posts.length,
    khiXoaTuKhoa: () => setTuKhoaTimKiem(""),
    kieuSapXep,
    khiDoiKieuSapXep: setKieuSapXep,
    boLoc,
    khiDoiBoLoc: setBoLoc,
    chuDeDangChon,
    khiDoiChuDe: setChuDeDangChon,
    khiXoaBoLoc: xoaBoLoc,
    ...hanhDongBaiViet,
  };

  // ================= 5. GIAO DIỆN (JSX) =================
  return (
    <>
      <DauTrang
        tuKhoaTimKiem={tuKhoaTimKiem}
        khiDoiTuKhoa={xuLyDoiTuKhoa}
        danhSachNguoiDung={danhSachNguoiDung}
        danhSachBaiViet={posts}
        khiMoTrangCaNhan={moTrangCaNhan}
        giaoDien={thongTinGiaoDien}
        khiChonGiaoDien={setGiaoDien}
        khiKhoiPhucDuLieu={khoiPhucDuLieuMau}
        bayGio={bayGio}
        nguoiDungHienTai={nguoiDungHienTai}
        khiDoiTaiKhoan={() => navigate("/thanh-vien")}
      />
      {/* Buổi 10: menu điều hướng chính bằng NavLink (dưới header, giống bài của thầy) */}
      <Navigation khiMoBangTin={datLaiBoLocBangTin} />
      <div className="page">
        <LeftSidebar
          boLoc={boLoc}
          khiMoBangTin={moBangTin}
          khiMoBaiDaLuu={moBaiDaLuu}
          khiMoTrangCaNhan={moTrangCaNhan}
          tenDangNhapDangXem={tenDangNhapDangXem}
          tenDangNhapHienTai={toi}
          danhSachBaiViet={baiVietTheoTaiKhoan}
          chuDeDangChon={chuDeDangChon}
          khiXemBaiViet={xemBaiViet}
          khiChonChuDe={chonChuDeTuThongKe}
        />
        <main className="feed-panel" id="feed-area">
          {/* Buổi 10: Routes chọn ĐÚNG 1 Route khớp với URL hiện tại rồi hiển thị element của Route đó.
              State (posts, bộ lọc, vị trí...) nằm ở App, KHÔNG nằm trong Page
              -> chuyển trang thì Page bị gỡ (unmount) nhưng dữ liệu vẫn còn. */}
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  showFeed={showFeed}
                  khiBatTatBangTin={() => setShowFeed(prev => !prev)}
                  dangTaiApi={dangTaiApi}
                  loiTaiApi={loiTaiApi}
                  dangTaiLai={dangTaiLai}
                  soBaiApi={soBaiApi}
                  soBaiCucBo={soBaiCucBo}
                  khiTaiLaiTuApi={taiLaiTuApi}
                  thamSoBangTin={thamSoBangTin}
                />
              }
            />
            <Route
              path="/create"
              element={
                <CreatePostPage
                  onAddPost={handleAddPost}
                  sending={dangGuiBai}
                  sendError={loiGuiBai}
                  nguoiDungHienTai={nguoiDungHienTai}
                  viTriTuBanDo={viTriDaChon}
                />
              }
            />
            <Route
              path="/map"
              element={
                <MapPage
                  viTriDaChon={viTriDaChon}
                  onChooseLocation={setSelectedLocation}
                  diemTrenBanDo={diemTrenBanDo}
                />
              }
            />
            <Route path="/profile" element={<ProfilePage posts={posts} khiMoTrangCaNhan={moTrangCaNhan} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/help" element={<HelpPage />} />
            <Route
              path="/thanh-vien"
              element={
                <TrangThanhVien
                  danhSachNguoiDung={danhSachNguoiDung}
                  khiMoTrangCaNhan={moTrangCaNhan}
                  dangTheoDoi={dangTheoDoi}
                  khiTheoDoi={xuLyTheoDoi}
                  tenDangNhapHienTai={toi}
                  khiDangNhap={dangNhap}
                />
              }
            />
            <Route
              path="/trang-ca-nhan"
              element={
                <TrangCaNhan
                  tenDangNhap={tenDangNhapDangXem ?? toi}
                  danhSachBaiViet={baiVietTheoTaiKhoan}
                  danhSachNguoiDung={danhSachNguoiDung}
                  khiQuayLai={moBangTin}
                  dangTheoDoi={dangTheoDoi}
                  khiTheoDoi={xuLyTheoDoi}
                  nguoiDungHienTai={nguoiDungHienTai}
                  khiDangBai={xuLyDangBai}
                  dangGui={dangGuiBai}
                  khiDoiNha={xuLyDoiNha}
                  {...hanhDongBaiViet}
                />
              }
            />
            {/* path="*": URL không khớp Route nào ở trên -> trang "Không tìm thấy trang" */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <RightSidebar
          giaoDien={thongTinGiaoDien}
          hashtagNoiBat={hashtagNoiBat}
          tuKhoaTimKiem={tuKhoaTimKiem}
          khiBamHashtag={xuLyBamHashtag}
          danhSachNguoiDung={danhSachNguoiDung}
          tenDangNhapHienTai={toi}
          khiDangNhap={dangNhap}
        />
      </div>
      {/* Buổi 9: Footer có bản đồ Mapbox. onLocationChange của MapView = setSelectedLocation ở App */}
      <Footer
        loiChuc={thongTinGiaoDien.loiChuc}
        hienBanDo={hienBanDo}
        khiBatTatBanDo={() => setHienBanDo(dangHien => !dangHien)}
        viTriDaChon={viTriDaChon}
        khiDoiViTri={setSelectedLocation}
        diemTrenBanDo={diemTrenBanDo}
      />
      <ThanhDieuHuongDuoi
        khiMoBangTin={moBangTin}
        khiMoTrangCaNhan={moTrangCaNhan}
        tenDangNhapDangXem={tenDangNhapDangXem}
        giaoDien={thongTinGiaoDien}
        khiChonGiaoDien={setGiaoDien}
        tenDangNhapHienTai={toi}
      />
      <div className="snow-layer" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => (
          <span key={index} style={{ left: `${(index * 37) % 100}%`, animationDelay: `${-(index * 1.7)}s`, animationDuration: `${10 + index % 7}s`, fontSize: `${12 + (index % 4) * 4}px` }}>
            {thongTinGiaoDien.kyHieuRoi[index % thongTinGiaoDien.kyHieuRoi.length]}
          </span>
        ))}
      </div>
    </>
  );
}
export default App;
