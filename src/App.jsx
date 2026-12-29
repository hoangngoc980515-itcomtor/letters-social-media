import { useEffect, useRef, useState } from "react";
import DauTrang from "./components/DauTrang";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import LeftSidebar from "./components/LeftSidebar";
import RightSidebar from "./components/RightSidebar";
import TrangThanhVien from "./components/TrangThanhVien";
import TrangCaNhan from "./components/TrangCaNhan";
import ThanhDieuHuongDuoi from "./components/ThanhDieuHuongDuoi";
import KhungDangBai from "./components/KhungDangBai";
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
  // Buổi 7: ẩn/hiện khung đăng bài và lọc theo chủ đề
  const [hienKhungDangBai, setHienKhungDangBai] = useState(false);
  const [chuDeDangChon, setChuDeDangChon] = useState(TAT_CA_CHU_DE);
  // Buổi 8: trạng thái gọi API (Loading / Error)
  const [dangTaiApi, setDangTaiApi] = useState(true); // đang GET lần đầu
  const [loiTaiApi, setLoiTaiApi] = useState(""); // "" = không có lỗi
  const [dangTaiLai, setDangTaiLai] = useState(false); // nâng cao A: Loading riêng của nút Tải lại
  const [dangGuiBai, setDangGuiBai] = useState(false); // đang POST
  const [loiGuiBai, setLoiGuiBai] = useState("");
  // Màn hình đang xem: { loai: "bangTin" } | { loai: "thanhVien" } | { loai: "caNhan", tenDangNhap }
  const [manHinh, setManHinh] = useState({ loai: "bangTin" });
  // Buổi 9 - bản đồ ở Footer: hiện / ẩn và vị trí đã chọn (đúng slide: App giữ state vị trí)
  const [hienBanDo, setHienBanDo] = useState(false);
  const [viTriDaChon, setSelectedLocation] = useChonViTri(); // setSelectedLocation: đúng tên trong slide

  // Giờ hiện tại, tự cập nhật mỗi phút (để "5 phút trước" tự đổi)
  const bayGio = useDongHo();

  // Ref trỏ tới ô nhập của khung đăng bài (để đưa con trỏ chuột vào khi cần)
  const oNhapDangBai = useRef(null);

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
    setHienKhungDangBai(false); // gửi thành công thì đóng biểu mẫu
    return true; // báo cho form: được xóa nội dung
  }

  // Đưa bảng tin về trạng thái "hiện tất cả bài" (dùng chung cho nhiều nút điều hướng)
  function datLaiBoLocBangTin() {
    setBoLoc("tatCa");
    setChuDeDangChon(TAT_CA_CHU_DE);
    setTuKhoaTimKiem("");
    setShowFeed(true);
  }

  // Bấm "✏️ Đăng bài" ở menu trái: về bảng tin (bỏ lọc "Đã lưu"...) rồi đưa con trỏ vào ô nhập
  function moKhungDangBai() {
    setManHinh({ loai: "bangTin" });
    datLaiBoLocBangTin();
    setHienKhungDangBai(true); // khung đang ẩn thì mở ra
    // setTimeout: đợi React vẽ xong màn hình bảng tin (có khung đăng bài) rồi mới focus
    setTimeout(() => {
      oNhapDangBai.current?.focus();
      oNhapDangBai.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 0);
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

  function chuyenManHinh(manHinhMoi) {
    setManHinh(manHinhMoi);
    // Bấm "🏠 Bảng tin" (menu trái, header, thanh dưới, nút quay lại) = xem LẠI TẤT CẢ bài:
    // bỏ bộ lọc "Đã lưu"/"Bài của tôi"..., bỏ chủ đề, bỏ từ khóa và hiện bảng tin nếu đang ẩn
    if (manHinhMoi.loai === "bangTin") {
      datLaiBoLocBangTin();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function moTrangCaNhan(tenDangNhap) {
    chuyenManHinh({ loai: "caNhan", tenDangNhap });
  }

  function xuLyDoiTuKhoa(tuKhoaMoi) {
    setTuKhoaTimKiem(tuKhoaMoi);
    // Gõ tìm kiếm -> tự quay về bảng tin và hiện bảng tin nếu đang ẩn
    if (tuKhoaMoi.trim() !== "") {
      setShowFeed(true);
      setManHinh({ loai: "bangTin" });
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
    setManHinh({ loai: "bangTin" });
    setShowFeed(true);
    setTuKhoaTimKiem("");
    setChuDeDangChon(TAT_CA_CHU_DE);
    setBoLoc("daLuu");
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
    setHienKhungDangBai(false);
    chuyenManHinh({ loai: "caNhan", tenDangNhap });
  }

  // Bấm 1 bài trong bảng thống kê: về bảng tin, bỏ lọc, rồi cuộn tới đúng bài đó
  function xemBaiViet(id) {
    setManHinh({ loai: "bangTin" });
    setShowFeed(true);
    setTuKhoaTimKiem("");
    setChuDeDangChon(TAT_CA_CHU_DE);
    setBoLoc("tatCa");
    // Đợi React vẽ xong bảng tin rồi mới tìm thẻ bài viết (giống moKhungDangBai)
    setTimeout(() => {
      const theBaiViet = document.getElementById(`bai-viet-${id}`);
      theBaiViet?.scrollIntoView({ behavior: "smooth", block: "center" });
      theBaiViet?.classList.add("nhap-nhay");
      setTimeout(() => theBaiViet?.classList.remove("nhap-nhay"), 1600);
    }, 0);
  }

  // Bấm 1 chủ đề trong bảng thống kê: về bảng tin và lọc theo chủ đề đó
  function chonChuDeTuThongKe(chuDe) {
    setManHinh({ loai: "bangTin" });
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

  // ================= 5. GIAO DIỆN (JSX) =================
  return (
    <>
      <DauTrang
        tuKhoaTimKiem={tuKhoaTimKiem}
        khiDoiTuKhoa={xuLyDoiTuKhoa}
        danhSachNguoiDung={danhSachNguoiDung}
        danhSachBaiViet={posts}
        manHinh={manHinh}
        khiChuyenManHinh={chuyenManHinh}
        khiMoTrangCaNhan={moTrangCaNhan}
        giaoDien={thongTinGiaoDien}
        khiChonGiaoDien={setGiaoDien}
        khiKhoiPhucDuLieu={khoiPhucDuLieuMau}
        bayGio={bayGio}
        nguoiDungHienTai={nguoiDungHienTai}
        khiDoiTaiKhoan={() => chuyenManHinh({ loai: "thanhVien" })}
      />
      <div className="page">
        <LeftSidebar
          manHinh={manHinh}
          khiChuyenManHinh={chuyenManHinh}
          khiMoKhungDangBai={moKhungDangBai}
          boLoc={boLoc}
          khiMoBaiDaLuu={moBaiDaLuu}
          tenDangNhapHienTai={toi}
          danhSachBaiViet={baiVietTheoTaiKhoan}
          chuDeDangChon={chuDeDangChon}
          khiXemBaiViet={xemBaiViet}
          khiChonChuDe={chonChuDeTuThongKe}
        />
        <main className="feed-panel" id="feed-area">
          {/* Hiện màn hình tương ứng với state manHinh (conditional rendering) */}
          {manHinh.loai === "bangTin" && (
            <>
              <div className="feed-heading">
                <h2>📣 Bảng tin lớp</h2>
                <button className="toggle-button" aria-expanded={showFeed} onClick={() => setShowFeed(prev => !prev)}>
                  {showFeed ? "◉ Ẩn bảng tin" : "◉ Hiện bảng tin"}
                </button>
              </div>
              <p className="feed-description">Chia sẻ, học tập và cùng xây dựng dự án Letters Social Mini! 🎄</p>

              {/* Buổi 7 - Bài 2: ? : chọn chữ trên nút, && quyết định có vẽ KhungDangBai không */}
              <button
                type="button"
                className="nut-mo-khung-dang-bai"
                aria-expanded={hienKhungDangBai}
                onClick={() => setHienKhungDangBai(dangHien => !dangHien)}
              >
                {hienKhungDangBai ? "✕ Đóng biểu mẫu" : "✏️ Tạo bài viết"}
              </button>
              {hienKhungDangBai && (
                <>
                  {/* Buổi 8: đang gửi / gửi lỗi -> conditional rendering bằng && */}
                  {dangGuiBai && <p className="trang-thai-api" role="status">⏳ Đang gửi bài viết lên API...</p>}
                  {loiGuiBai && <p className="trang-thai-api loi" role="alert">⚠️ {loiGuiBai}</p>}
                  <KhungDangBai
                    khiDangBai={xuLyDangBai}
                    thamChieuONhap={oNhapDangBai}
                    dangGui={dangGuiBai}
                    nguoiDungHienTai={nguoiDungHienTai}
                  />
                </>
              )}

              {/* Buổi 8: trạng thái tải bài viết từ API */}
              <div className="thanh-api">
                {dangTaiApi ? (
                  <p className="trang-thai-api" role="status">⏳ Đang tải bài viết từ API...</p>
                ) : (
                  // Nâng cao C: số bài API / cục bộ; chưa có bài API thì ghi khác (? :)
                  <p className="dem-nguon-bai">
                    🌐 {soBaiApi > 0 ? `${soBaiApi} bài từ API` : "Chưa có bài từ API"} · 💾 {soBaiCucBo} bài cục bộ
                  </p>
                )}
                <button
                  type="button"
                  className="nut-phu nut-tai-lai-api"
                  onClick={taiLaiTuApi}
                  disabled={dangTaiApi || dangTaiLai}
                >
                  {dangTaiLai ? "⏳ Đang tải lại..." : "🔄 Tải lại từ API"}
                </button>
              </div>
              {loiTaiApi && (
                <p className="trang-thai-api loi" role="alert">⚠️ {loiTaiApi}. Đang dùng dữ liệu mẫu.</p>
              )}

              {showFeed && (
                <NewsFeed
                  posts={baiVietHienThi}
                  tuKhoa={tuKhoaTimKiem}
                  tongSoBaiViet={posts.length}
                  khiXoaTuKhoa={() => setTuKhoaTimKiem("")}
                  kieuSapXep={kieuSapXep}
                  khiDoiKieuSapXep={setKieuSapXep}
                  boLoc={boLoc}
                  khiDoiBoLoc={setBoLoc}
                  chuDeDangChon={chuDeDangChon}
                  khiDoiChuDe={setChuDeDangChon}
                  khiXoaBoLoc={xoaBoLoc}
                  {...hanhDongBaiViet}
                />
              )}
            </>
          )}

          {manHinh.loai === "thanhVien" && (
            <TrangThanhVien
              danhSachNguoiDung={danhSachNguoiDung}
              khiMoTrangCaNhan={moTrangCaNhan}
              dangTheoDoi={dangTheoDoi}
              khiTheoDoi={xuLyTheoDoi}
              tenDangNhapHienTai={toi}
              khiDangNhap={dangNhap}
            />
          )}

          {manHinh.loai === "caNhan" && (
            <TrangCaNhan
              tenDangNhap={manHinh.tenDangNhap}
              danhSachBaiViet={baiVietTheoTaiKhoan}
              danhSachNguoiDung={danhSachNguoiDung}
              khiQuayLai={() => chuyenManHinh({ loai: "bangTin" })}
              dangTheoDoi={dangTheoDoi}
              khiTheoDoi={xuLyTheoDoi}
              nguoiDungHienTai={nguoiDungHienTai}
              khiDangBai={xuLyDangBai}
              dangGui={dangGuiBai}
              khiDoiNha={xuLyDoiNha}
              {...hanhDongBaiViet}
            />
          )}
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
        manHinh={manHinh}
        khiChuyenManHinh={chuyenManHinh}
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
