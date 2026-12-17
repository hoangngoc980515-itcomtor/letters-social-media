import PostCard from "./PostCard";
import { nguoiDungHienTai } from "../data/nguoiDungHienTai";
import { sapXepBaiViet } from "../tienIch/xuLyBaiViet";

// =============================================================
// COMPONENT: TrangCaNhan - trang của 1 người dùng
// Hiện thông tin + thống kê + toàn bộ bài viết của người đó.
// Tái sử dụng (reuse) lại component PostCard đã có.
// =============================================================
function TrangCaNhan({ tenDangNhap, danhSachBaiViet, danhSachNguoiDung, khiQuayLai, ...hanhDongBaiViet }) {
  const laTrangCuaToi = tenDangNhap === nguoiDungHienTai.tenDangNhap;

  // Tìm thông tin người dùng. Nếu là mình mà chưa có bài nào thì vẫn hiện trang.
  const thongTin =
    danhSachNguoiDung.find((nguoiDung) => nguoiDung.tenDangNhap === tenDangNhap) ??
    (laTrangCuaToi ? { ...nguoiDungHienTai, soBaiViet: 0, tongLuotThich: 0 } : null);

  if (!thongTin) {
    return (
      <div className="khong-tim-thay">
        <p>😢 Không tìm thấy người dùng @{tenDangNhap}.</p>
        <button className="toggle-button" onClick={khiQuayLai}>
          ← Quay lại bảng tin
        </button>
      </div>
    );
  }

  // Bài viết của người này, mới nhất lên đầu
  const baiVietCuaNguoiNay = sapXepBaiViet(
    danhSachBaiViet.filter((baiViet) => baiViet.username === tenDangNhap),
    "moiNhat"
  );
  const tongBinhLuan = baiVietCuaNguoiNay.reduce(
    (tong, baiViet) => tong + baiViet.binhLuan.length,
    0
  );

  return (
    <section>
      <button type="button" className="nut-phu nut-quay-lai" onClick={khiQuayLai}>
        ← Quay lại bảng tin
      </button>

      <div className="the-ca-nhan">
        <div className="anh-bia" aria-hidden="true">🎄 ❄ ✨ ❄ 🎁</div>
        <img
          className="anh-ca-nhan"
          src={`${import.meta.env.BASE_URL}images/${thongTin.anhDaiDien}`}
          alt={`Ảnh đại diện của ${thongTin.ten}`}
        />
        <h2>
          {thongTin.ten} {laTrangCuaToi && <span className="nhan-cua-ban">Bạn</span>}
        </h2>
        <p className="post-username">@{thongTin.tenDangNhap}</p>

        <div className="thong-ke-ca-nhan">
          <div>
            <strong>{baiVietCuaNguoiNay.length}</strong>
            <span>Bài viết</span>
          </div>
          <div>
            <strong>{thongTin.tongLuotThich}</strong>
            <span>Lượt thích</span>
          </div>
          <div>
            <strong>{tongBinhLuan}</strong>
            <span>Bình luận</span>
          </div>
        </div>
      </div>

      <h3 className="feed-count">Bài viết của {laTrangCuaToi ? "bạn" : thongTin.ten}</h3>

      <div className="feed">
        {baiVietCuaNguoiNay.length === 0 && (
          <div className="khong-tim-thay">
            <p>📭 Chưa có bài viết nào.</p>
          </div>
        )}

        {baiVietCuaNguoiNay.map((baiViet) => (
          <PostCard key={baiViet.id} post={baiViet} {...hanhDongBaiViet} />
        ))}
      </div>
    </section>
  );
}

export default TrangCaNhan;
