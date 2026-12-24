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
import { doiBinhLuan } from "./tienIch/binhLuan";
import { useLuuTru } from "./tienIch/useLuuTru";
import { useDongHo } from "./tienIch/useDongHo";
import { getPosts, sendPost, ghepBaiApi, laBaiTuApi } from "./services/postService";

function App() {
  // ================= 1. STATE =================
  // posts và cheDoToi được LƯU VÀO localStorage (F5 không mất)
  const [posts, setPosts] = useLuuTru("letters-social:bai-viet", initialPosts);
  const [cheDoToi, setCheDoToi] = useLuuTru("letters-social:che-do-toi", false);
  // Danh sách tên đăng nhập mình đang theo dõi, ví dụ ["minhanh", "quocbao"]
  const [dangTheoDoi, setDangTheoDoi] = useLuuTru("letters-social:dang-theo-doi", []);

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

  // Giờ hiện tại, tự cập nhật mỗi phút (để "5 phút trước" tự đổi)
  const bayGio = useDongHo();

  // Ref trỏ tới ô nhập của khung đăng bài (để đưa con trỏ chuột vào khi cần)
  const oNhapDangBai = useRef(null);

  // ================= 2. DỮ LIỆU DẪN XUẤT =================
  // Tính ra từ state có sẵn mỗi lần render: KHÔNG tạo thêm state, KHÔNG cần useEffect
  const danhSachNguoiDung = layDanhSachNguoiDung(danhSachThanhVien, posts);
  const baiVietSauTimKiem = locBaiViet(posts, tuKhoaTimKiem);
  const baiVietSauChuDe = locTheoChuDe(baiVietSauTimKiem, chuDeDangChon);
  const baiVietSauLoc = locTheoBoLoc(baiVietSauChuDe, boLoc, nguoiDungHienTai.tenDangNhap, dangTheoDoi);
  const baiVietHienThi = sapXepBaiViet(baiVietSauLoc, kieuSapXep);
  const hashtagNoiBat = demHashtag(posts); // top 5 hashtag, đếm từ tất cả bài viết
  // Buổi 8 - nâng cao C: đếm bài lấy từ API và bài cục bộ
  const soBaiApi = posts.filter(laBaiTuApi).length;
  const soBaiCucBo = posts.length - soBaiApi;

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

  // Gắn thuộc tính data-giao-dien lên thẻ <html> để CSS đổi màu sáng / tối
  useEffect(() => {
    document.documentElement.dataset.giaoDien = cheDoToi ? "toi" : "sang";
  }, [cheDoToi]);

  // ================= 4. HÀM XỬ LÝ SỰ KIỆN =================
  // Thích dạng bật / tắt: đang thích thì bỏ thích (-1), chưa thích thì thích (+1)
  function handleLike(id) {
    setPosts(prev => prev.map(post =>
      post.id === id
        ? {
            ...post,
            daThich: !post.daThich,
            likes: post.daThich ? post.likes - 1 : post.likes + 1,
            camXuc: post.daThich ? null : "thich", // bấm nút Thích thường = cảm xúc 👍
          }
        : post
    ));
  }

  // Chọn 1 cảm xúc trên thanh cảm xúc (👍 ❤️ 😆 😮 😢 😡)
  function xuLyCamXuc(id, loai) {
    setPosts(prev => prev.map(post => {
      if (post.id !== id) return post;
      // 1. Chọn lại đúng cảm xúc đang có -> bỏ cảm xúc (giống bỏ thích)
      if (post.daThich && post.camXuc === loai) {
        return { ...post, daThich: false, camXuc: null, likes: post.likes - 1 };
      }
      // 2. Đã có cảm xúc khác -> chỉ ĐỔI loại, tổng số không đổi
      if (post.daThich) {
        return { ...post, camXuc: loai };
      }
      // 3. Chưa có cảm xúc -> thêm mới, tổng số +1
      return { ...post, daThich: true, camXuc: loai, likes: post.likes + 1 };
    }));
  }

  // Lưu / bỏ lưu bài viết
  function xuLyLuuBai(id) {
    setPosts(prev => prev.map(post =>
      post.id === id ? { ...post, daLuu: !post.daLuu } : post
    ));
  }

  // Theo dõi / bỏ theo dõi 1 thành viên
  function xuLyTheoDoi(tenDangNhap) {
    setDangTheoDoi(prev =>
      prev.includes(tenDangNhap)
        ? prev.filter(ten => ten !== tenDangNhap) // đang theo dõi -> bỏ ra khỏi mảng
        : [...prev, tenDangNhap] // chưa theo dõi -> thêm vào mảng MỚI
    );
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
  async function xuLyDangBai(noiDung, chuDe, anh) {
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
    setHienKhungDangBai(false); // gửi thành công thì đóng biểu mẫu
    return true; // báo cho form: được xóa nội dung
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
      daThich: false,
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
            binhLuan: doiBinhLuan(post.binhLuan, idBinhLuan, (bl) => ({
              ...bl,
              daThich: !bl.daThich,
              luotThich: (bl.luotThich ?? 0) + (bl.daThich ? -1 : 1),
            })),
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
          boLoc={boLoc}
          khiMoBaiDaLuu={moBaiDaLuu}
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
                  <KhungDangBai khiDangBai={xuLyDangBai} thamChieuONhap={oNhapDangBai} dangGui={dangGuiBai} />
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
            />
          )}

          {manHinh.loai === "caNhan" && (
            <TrangCaNhan
              tenDangNhap={manHinh.tenDangNhap}
              danhSachBaiViet={posts}
              danhSachNguoiDung={danhSachNguoiDung}
              khiQuayLai={() => chuyenManHinh({ loai: "bangTin" })}
              dangTheoDoi={dangTheoDoi}
              khiTheoDoi={xuLyTheoDoi}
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
