import { useState } from "react";
import ToSangTuKhoa from "./ToSangTuKhoa";
import NoiDungBaiViet from "./NoiDungBaiViet";
import KhungBinhLuan from "./KhungBinhLuan";
import MenuTuyChon from "./MenuTuyChon";
import NutCamXuc from "./NutCamXuc";
import XemAnhLon from "./XemAnhLon";
import MapView from "./MapView";
import { thoiGianTuongDoi, thoiGianDayDu } from "../tienIch/thoiGian";
import { moTaCamXuc, bieuTuongNhieuNhat } from "../tienIch/camXuc";
import { demBinhLuan } from "../tienIch/binhLuan";
import { layDuongDanAnh } from "../tienIch/anh";

// Bài dài hơn số ký tự này thì rút gọn, có nút "Xem thêm" (Buổi 7 - Bài 3)
const SO_KY_TU_RUT_GON = 120;

// =============================================================
// COMPONENT: PostCard - hiển thị 1 bài viết
// Nhận dữ liệu qua props `post` và các hàm callback (onLike, onCamXuc, onLuuBai,
// onBinhLuan, onThichBinhLuan, onSua, onXoa, onMoTrangCaNhan, onBamHashtag)
// để báo hành động của người dùng lên App.
// Buổi 9: nhận thêm tenDangNhapHienTai (để biết bài nào là "của tôi")
// và hiện vị trí ghim (post.viTri) kèm bản đồ nhỏ.
// =============================================================
function PostCard({
  post,
  tuKhoa = "",
  bayGio,
  onLike,
  onCamXuc,
  onLuuBai,
  onBinhLuan,
  onThichBinhLuan,
  onSua,
  onXoa,
  onMoTrangCaNhan,
  onBamHashtag,
  tenDangNhapHienTai,
  kyHieuTrangTri = "❄", // trang trí góc bài: ❄ (Giáng Sinh) hoặc 🌸 (Tết)
}) {
  // ----- State cục bộ: chỉ thẻ bài viết này cần, nên để ngay tại đây -----
  const [dangSua, setDangSua] = useState(false); // đang ở chế độ sửa không
  const [noiDungDangSua, setNoiDungDangSua] = useState(""); // chữ trong ô sửa
  const [dangMoBinhLuan, setDangMoBinhLuan] = useState(false); // đang mở bình luận không
  const [moRong, setMoRong] = useState(false); // bài dài: đang xem đầy đủ không
  const [xemAnhLon, setXemAnhLon] = useState(false); // đang phóng to ảnh không
  const [xemBanDo, setXemBanDo] = useState(false); // Buổi 9: đang mở bản đồ vị trí không

  // ----- Dữ liệu dẫn xuất -----
  const laBaiCuaToi = post.username === tenDangNhapHienTai;
  const soBinhLuan = demBinhLuan(post); // tính cả câu trả lời

  // Tìm bằng "@username" thì chỉ tô sáng username, không tô tên và nội dung
  const timTheoTenDangNhap = tuKhoa.trim().startsWith("@");
  const tuKhoaChoTenVaNoiDung = timTheoTenDangNhap ? "" : tuKhoa;

  // Xem thêm / Thu gọn: bài dài mới rút gọn. Đang tìm kiếm thì luôn hiện đủ,
  // để chữ khớp từ khóa (hoặc hashtag ở cuối bài) không bị giấu mất.
  const laBaiDai = post.content.length > SO_KY_TU_RUT_GON;
  const dangTimKiem = tuKhoa.trim() !== "";
  const hienDayDu = moRong || !laBaiDai || dangTimKiem;
  const noiDungHienThi = hienDayDu
    ? post.content
    : post.content.slice(0, SO_KY_TU_RUT_GON) + "...";

  // ----- Các hàm xử lý sự kiện -----
  function batDauSua() {
    setNoiDungDangSua(post.content); // đưa nội dung hiện tại vào ô sửa
    setDangSua(true);
  }

  function luuChinhSua(suKien) {
    suKien.preventDefault();
    const noiDungMoi = noiDungDangSua.trim();
    if (noiDungMoi === "" && !post.anh) return; // bài có ảnh thì được để trống chữ
    onSua(post.id, noiDungMoi); // báo lên App để cập nhật state posts
    setDangSua(false);
  }

  function xoaBaiViet() {
    if (window.confirm("Bạn chắc chắn muốn xóa bài viết này?")) {
      onXoa(post.id);
    }
  }

  return (
    <article className="post-card" id={`bai-viet-${post.id}`}>
      {/* Ảnh đại diện: bấm vào để xem trang cá nhân */}
      <button
        type="button"
        className="nut-anh-dai-dien"
        onClick={() => onMoTrangCaNhan(post.username)}
        aria-label={`Xem trang cá nhân của ${post.author}`}
      >
        <img
          className="post-avatar"
          src={`${import.meta.env.BASE_URL}images/${post.avatar}`}
          alt={`Ảnh đại diện của ${post.author}`}
        />
      </button>

      <div className="post-body">
        {/* Thông tin người đăng */}
        <div className="post-meta">
          <div className="post-author">
            <button type="button" className="nut-ten" onClick={() => onMoTrangCaNhan(post.username)}>
              <strong>
                <ToSangTuKhoa vanBan={post.author} tuKhoa={tuKhoaChoTenVaNoiDung} />
              </strong>
            </button>

            <span className="post-username">
              @<ToSangTuKhoa vanBan={post.username} tuKhoa={tuKhoa} />
            </span>

            {laBaiCuaToi && <span className="nhan-cua-ban">Bạn</span>}
          </div>

          <div className="post-details">
            {/* Thời gian tương đối, rê chuột để xem ngày giờ đầy đủ */}
            <span title={thoiGianDayDu(post.thoiGianDang)}>
              {thoiGianTuongDoi(post.thoiGianDang, bayGio)}
            </span>

            <span>•</span>

            <span className="post-visibility">
              <svg
                className="globe-icon"
                xmlns="http://www.w3.org/2000/svg"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20" />
                <ellipse cx="12" cy="12" rx="4" ry="10" />
              </svg>
              Công khai
            </span>

            {/* Chủ đề: bài nào có chủ đề mới hiện (&&) */}
            {post.chuDe && (
              <>
                <span>•</span>
                <span className="nhan-chu-de">{post.chuDe}</span>
              </>
            )}

            {post.daChinhSua && (
              <>
                <span>•</span>
                <span>Đã chỉnh sửa</span>
              </>
            )}
          </div>
        </div>

        {/* Chỉ bài của mình mới có nút "⋯" để sửa / xóa */}
        {laBaiCuaToi && <MenuTuyChon khiSua={batDauSua} khiXoa={xoaBaiViet} />}

        {/* Nội dung bài viết: đang sửa thì hiện ô sửa, không thì hiện chữ */}
        {dangSua ? (
          <form className="form-sua-bai" onSubmit={luuChinhSua}>
            <textarea
              value={noiDungDangSua}
              onChange={(suKien) => setNoiDungDangSua(suKien.target.value)}
              onKeyDown={(suKien) => suKien.key === "Escape" && setDangSua(false)}
              aria-label="Sửa nội dung bài viết"
              rows={3}
              autoFocus
            />
            <div className="nut-form-sua">
              <button type="button" className="nut-phu" onClick={() => setDangSua(false)}>
                Hủy
              </button>
              <button type="submit" className="toggle-button" disabled={noiDungDangSua.trim() === "" && !post.anh}>
                💾 Lưu
              </button>
            </div>
          </form>
        ) : (
          <>
            <NoiDungBaiViet
              noiDung={noiDungHienThi}
              tuKhoa={tuKhoaChoTenVaNoiDung}
              khiBamHashtag={onBamHashtag}
            />
            {/* Chỉ bài dài mới có nút (&&), chữ trên nút đổi theo state moRong (? :) */}
            {laBaiDai && !dangTimKiem && (
              <button type="button" className="nut-xem-them" onClick={() => setMoRong((cu) => !cu)}>
                {moRong ? "Thu gọn" : "Xem thêm"}
              </button>
            )}
          </>
        )}

        {/* Buổi 9: bài có ghim vị trí thì hiện "📍 tại ...", bấm để mở / đóng bản đồ nhỏ */}
        {post.viTri && (
          <button
            type="button"
            className="nut-vi-tri-bai"
            onClick={() => setXemBanDo((dangMo) => !dangMo)}
            aria-expanded={xemBanDo}
          >
            📍 tại <strong>{post.viTri.ten}</strong> {xemBanDo ? "▴" : "▾"}
          </button>
        )}
        {post.viTri && xemBanDo && (
          <div className="ban-do-bai-viet">
            <MapView chiXem viTri={post.viTri} zoom={14} chieuCao={220} />
          </div>
        )}

        {/* Ảnh kèm bài viết: có ảnh mới hiện (&&), bấm vào để phóng to */}
        {post.anh && (
          <button type="button" className="nut-anh-bai-viet" onClick={() => setXemAnhLon(true)}>
            <img src={layDuongDanAnh(post.anh)} alt="Ảnh trong bài viết" loading="lazy" />
          </button>
        )}
        {xemAnhLon && <XemAnhLon duongDan={layDuongDanAnh(post.anh)} khiDong={() => setXemAnhLon(false)} />}

        {/* Thao tác bài viết */}
        <div className="post-actions">
          <span className="like-count">
            {/* Buổi 9: hiện tối đa 3 loại cảm xúc nhiều nhất của bài, vd "❤️👍😮" */}
            {bieuTuongNhieuNhat(post) || "🤍"} {moTaCamXuc(post)} · 💬 {soBinhLuan} bình luận
          </span>

          <div className="nhom-nut-tuong-tac">
            <button
              type="button"
              className="nut-phu"
              onClick={() => setDangMoBinhLuan((moCu) => !moCu)}
              aria-expanded={dangMoBinhLuan}
            >
              💬 Bình luận
            </button>

            {/* Lưu bài viết: bật / tắt, App giữ dữ liệu */}
            <button
              type="button"
              className={post.daLuu ? "nut-phu nut-luu da-luu" : "nut-phu nut-luu"}
              aria-pressed={!!post.daLuu}
              onClick={() => onLuuBai(post.id)}
              title={post.daLuu ? "Bỏ lưu bài viết" : "Lưu bài viết"}
            >
              {post.daLuu ? "🔖 Đã lưu" : "🔖 Lưu"}
            </button>

            {/* Nút Thích có thanh cảm xúc: bấm = thích/bỏ thích, rê chuột = chọn cảm xúc */}
            <NutCamXuc
              daThich={post.daThich}
              camXuc={post.camXuc}
              khiBamThich={() => onLike(post.id)}
              khiChonCamXuc={(loai) => onCamXuc(post.id, loai)}
            />
          </div>
        </div>

        {dangMoBinhLuan && (
          <KhungBinhLuan
            danhSachBinhLuan={post.binhLuan}
            bayGio={bayGio}
            khiGuiBinhLuan={(noiDung, idCha) => onBinhLuan(post.id, noiDung, idCha)}
            khiThichBinhLuan={(idBinhLuan) => onThichBinhLuan(post.id, idBinhLuan)}
            khiMoTrangCaNhan={onMoTrangCaNhan}
          />
        )}
      </div>

      {/* Trang trí góc bài theo giao diện (ẩn ở bài của mình để chừa chỗ cho nút "⋯") */}
      {!laBaiCuaToi && (
        <span className="card-snowflake" aria-hidden="true">
          {kyHieuTrangTri}
        </span>
      )}
    </article>
  );
}

export default PostCard;
