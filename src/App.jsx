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
import { nguoiDungHienTai } from "./data/nguoiDungHienTai";
import { danhSachThanhVien } from "./data/thanhVien";
import { locBaiViet, layDanhSachNguoiDung } from "./tienIch/xuLyChuoi";
import { sapXepBaiViet, locTheoBoLoc, locTheoChuDe, TAT_CA_CHU_DE } from "./tienIch/xuLyBaiViet";
import { demHashtag } from "./tienIch/hashtag";
import { useLuuTru } from "./tienIch/useLuuTru";
import { useDongHo } from "./tienIch/useDongHo";

function App() {
  // ================= 1. STATE =================
  // posts và cheDoToi được LƯU VÀO localStorage (F5 không mất)
  const [posts, setPosts] = useLuuTru("letters-social:bai-viet", initialPosts);
  const [cheDoToi, setCheDoToi] = useLuuTru("letters-social:che-do-toi", false);

  const [showFeed, setShowFeed] = useState(true);
  // State lưu từ khóa tìm kiếm - đặt ở App (component cha) để cả
  // DauTrang (nơi nhập) và NewsFeed (nơi hiển thị) cùng dùng được -> Lifting State Up
  const [tuKhoaTimKiem, setTuKhoaTimKiem] = useState("");
  const [kieuSapXep, setKieuSapXep] = useState("moiNhat");
  const [boLoc, setBoLoc] = useState("tatCa");
  // Buổi 7: ẩn/hiện khung đăng bài và lọc theo chủ đề
  const [hienKhungDangBai, setHienKhungDangBai] = useState(false);
  const [chuDeDangChon, setChuDeDangChon] = useState(TAT_CA_CHU_DE);
  // Màn hình đang xem: { loai: "bangTin" } | { loai: "thanhVien" } | { loai: "caNhan", tenDangNhap }
  const [manHinh, setManHinh] = useState({ loai: "bangTin" });

  // Giờ hiện tại, tự cập nhật mỗi phút (để "5 phút trước" tự đổi)
  const bayGio = useDongHo();

  // Ref trỏ tới ô nhập của khung đăng bài (để đưa con trỏ chuột vào khi cần)
  const oNhapDangBai = useRef(null);

  // ================= 2. DỮ LIỆU DẪN XUẤT =================
  // Tính ra từ state có sẵn mỗi lần render: KHÔNG tạo thêm state, KHÔNG cần useEffect
  const danhSachNguoiDung = layDanhSachNguoiDung(danhSachThanhVien, posts);
  const baiVietSauTimKiem = locBaiViet(posts, tuKhoaTimKiem);
  const baiVietSauChuDe = locTheoChuDe(baiVietSauTimKiem, chuDeDangChon);
  const baiVietSauLoc = locTheoBoLoc(baiVietSauChuDe, boLoc, nguoiDungHienTai.tenDangNhap);
  const baiVietHienThi = sapXepBaiViet(baiVietSauLoc, kieuSapXep);
  const hashtagNoiBat = demHashtag(posts); // top 5 hashtag, đếm từ tất cả bài viết

  // ================= 3. EFFECT (đồng bộ với bên ngoài React) =================
  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  // Gắn thuộc tính data-giao-dien lên thẻ <html> để CSS đổi màu sáng / tối
  useEffect(() => {
    document.documentElement.dataset.giaoDien = cheDoToi ? "toi" : "sang";
  }, [cheDoToi]);

  // ================= 4. HÀM XỬ LÝ SỰ KIỆN =================
  // Thích dạng bật / tắt: đang thích thì bỏ thích (-1), chưa thích thì thích (+1)
  function handleLike(id) {
    setPosts(prev => prev.map(post =>
      post.id === id
        ? { ...post, daThich: !post.daThich, likes: post.daThich ? post.likes - 1 : post.likes + 1 }
        : post
    ));
  }

  // Đăng bài mới: tạo object bài viết rồi thêm vào ĐẦU danh sách
  function xuLyDangBai(noiDung, chuDe) {
    const baiVietMoi = {
      id: Date.now(), // dùng thời điểm hiện tại làm id (không trùng)
      author: nguoiDungHienTai.ten,
      username: nguoiDungHienTai.tenDangNhap,
      avatar: nguoiDungHienTai.anhDaiDien,
      thoiGianDang: Date.now(),
      content: noiDung,
      chuDe,
      likes: 0,
      daThich: false,
      binhLuan: [],
    };
    setPosts(prev => [baiVietMoi, ...prev]); // tạo mảng MỚI: bài mới + các bài cũ

    // Bỏ tìm kiếm / bộ lọc để chắc chắn thấy ngay bài vừa đăng ở đầu bảng tin
    setTuKhoaTimKiem("");
    setBoLoc("tatCa");
    setChuDeDangChon(TAT_CA_CHU_DE);
    setKieuSapXep("moiNhat");
    setShowFeed(true);
  }

  // Bấm "✏️ Đăng bài" ở menu trái: về bảng tin rồi đưa con trỏ vào ô nhập
  function moKhungDangBai() {
    setManHinh({ loai: "bangTin" });
    setHienKhungDangBai(true); // khung đang ẩn thì mở ra
    // setTimeout: đợi React vẽ xong màn hình bảng tin (có khung đăng bài) rồi mới focus
    setTimeout(() => {
      oNhapDangBai.current?.focus();
      oNhapDangBai.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 0);
  }

  function xuLyBinhLuan(idBaiViet, noiDung) {
    const binhLuanMoi = {
      id: Date.now(),
      tacGia: nguoiDungHienTai.ten,
      tenDangNhap: nguoiDungHienTai.tenDangNhap,
      anhDaiDien: nguoiDungHienTai.anhDaiDien,
      noiDung,
      thoiGian: Date.now(),
    };
    setPosts(prev => prev.map(post =>
      post.id === idBaiViet
        ? { ...post, binhLuan: [...post.binhLuan, binhLuanMoi] } // tạo mảng bình luận MỚI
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

  // Bài tập nâng cao Buổi 7: đưa tất cả bộ lọc về mặc định
  function xoaBoLoc() {
    setChuDeDangChon(TAT_CA_CHU_DE);
    setBoLoc("tatCa");
  }

  // Gom các props mà mọi PostCard đều cần vào 1 object, rồi truyền bằng {...hanhDongBaiViet}
  const hanhDongBaiViet = {
    onLike: handleLike,
    onBinhLuan: xuLyBinhLuan,
    onSua: xuLySuaBaiViet,
    onXoa: xuLyXoaBaiViet,
    onMoTrangCaNhan: moTrangCaNhan,
    onBamHashtag: xuLyBamHashtag,
    bayGio,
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
        cheDoToi={cheDoToi}
        khiDoiGiaoDien={() => setCheDoToi(cu => !cu)}
        khiKhoiPhucDuLieu={khoiPhucDuLieuMau}
        bayGio={bayGio}
      />
      <div className="page">
        <LeftSidebar
          manHinh={manHinh}
          khiChuyenManHinh={chuyenManHinh}
          khiMoKhungDangBai={moKhungDangBai}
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
                <KhungDangBai khiDangBai={xuLyDangBai} thamChieuONhap={oNhapDangBai} />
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
            <TrangThanhVien danhSachNguoiDung={danhSachNguoiDung} khiMoTrangCaNhan={moTrangCaNhan} />
          )}

          {manHinh.loai === "caNhan" && (
            <TrangCaNhan
              tenDangNhap={manHinh.tenDangNhap}
              danhSachBaiViet={posts}
              danhSachNguoiDung={danhSachNguoiDung}
              khiQuayLai={() => chuyenManHinh({ loai: "bangTin" })}
              {...hanhDongBaiViet}
            />
          )}
        </main>
        <RightSidebar
          hashtagNoiBat={hashtagNoiBat}
          tuKhoaTimKiem={tuKhoaTimKiem}
          khiBamHashtag={xuLyBamHashtag}
        />
      </div>
      <Footer />
      <ThanhDieuHuongDuoi
        manHinh={manHinh}
        khiChuyenManHinh={chuyenManHinh}
        cheDoToi={cheDoToi}
        khiDoiGiaoDien={() => setCheDoToi(cu => !cu)}
      />
      <div className="snow-layer" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => (
          <span key={index} style={{ left: `${(index * 37) % 100}%`, animationDelay: `${-(index * 1.7)}s`, animationDuration: `${10 + index % 7}s`, fontSize: `${12 + (index % 4) * 4}px` }}>❄</span>
        ))}
      </div>
    </>
  );
}
export default App;
