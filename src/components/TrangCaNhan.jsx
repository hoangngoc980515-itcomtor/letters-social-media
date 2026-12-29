import { useState } from "react";
import PostCard from "./PostCard";
import KhungDangBai from "./KhungDangBai";
import MapView from "./MapView";
import { useChonViTri } from "../tienIch/useChonViTri";
import { hienToaDo } from "../services/banDoService";
import { sapXepBaiViet } from "../tienIch/xuLyBaiViet";
import { demBinhLuan } from "../tienIch/binhLuan";
import NutTheoDoi from "./NutTheoDoi";

// =============================================================
// COMPONENT: TrangCaNhan - trang của 1 người dùng
// Hiện thông tin + thống kê + toàn bộ bài viết của người đó.
// Tái sử dụng (reuse) lại component PostCard đã có.
// Buổi 9:
//  - Trang của mình (người đang đăng nhập) có KHUNG ĐĂNG BÀI
//  - Mục "🏠 Nhà" ghim vị trí nhà trên bản đồ Mapbox; trang của mình đổi được vị trí nhà
// =============================================================
function TrangCaNhan({
  tenDangNhap,
  danhSachBaiViet,
  danhSachNguoiDung,
  khiQuayLai,
  dangTheoDoi,
  khiTheoDoi,
  nguoiDungHienTai,
  khiDangBai,
  dangGui,
  khiDoiNha,
  ...hanhDongBaiViet
}) {
  const laTrangCuaToi = tenDangNhap === nguoiDungHienTai.tenDangNhap;
  // Đổi vị trí nhà: đang mở bản đồ chọn không, và vị trí mới đang chọn (chưa lưu)
  const [dangDoiNha, setDangDoiNha] = useState(false);
  const [nhaMoi, chonNhaMoi, xoaNhaMoi] = useChonViTri();

  function luuNhaMoi() {
    khiDoiNha(nhaMoi); // báo lên App lưu lại (App giữ state, lưu localStorage)
    setDangDoiNha(false);
    xoaNhaMoi();
  }

  function huyDoiNha() {
    setDangDoiNha(false);
    xoaNhaMoi();
  }

  // Tìm thông tin thành viên (kể cả người chưa có bài viết nào)
  const thongTin = danhSachNguoiDung.find((nguoiDung) => nguoiDung.tenDangNhap === tenDangNhap);

  if (!thongTin) {
    return (
      <div className="empty-feed">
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
    (tong, baiViet) => tong + demBinhLuan(baiViet),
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
        <p className="gioi-thieu">{thongTin.gioiThieu}</p>

        {/* Trang người khác: có nút Theo dõi. Trang của mình: không có */}
        {!laTrangCuaToi && (
          <NutTheoDoi dangTheoDoi={dangTheoDoi.includes(tenDangNhap)} khiBam={() => khiTheoDoi(tenDangNhap)} />
        )}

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
          {laTrangCuaToi && (
            <div>
              <strong>{dangTheoDoi.length}</strong>
              <span>Đang theo dõi</span>
            </div>
          )}
        </div>
      </div>

      {/* Buổi 9: nhà của thành viên trên bản đồ */}
      {thongTin.nha && (
        <section className="the-nha">
          <div className="dau-the-nha">
            <h3>🏠 Nhà của {laTrangCuaToi ? "bạn" : thongTin.ten}</h3>
            {laTrangCuaToi && !dangDoiNha && (
              <button type="button" className="nut-phu" onClick={() => setDangDoiNha(true)}>
                ✏️ Đổi vị trí nhà
              </button>
            )}
          </div>
          <p className="dia-chi-nha">
            📍 {thongTin.nha.ten} <small>{hienToaDo(thongTin.nha)}</small>
          </p>

          {/* Đang đổi nhà: bản đồ CÓ tìm kiếm, bấm để chọn. Không thì bản đồ chỉ xem (? :) */}
          {dangDoiNha ? (
            <>
              <MapView coTimKiem viTri={nhaMoi ?? thongTin.nha} onLocationChange={chonNhaMoi} zoom={13} chieuCao={260} />
              <div className="nut-form-sua">
                {nhaMoi && <span className="nha-moi">Vị trí mới: {nhaMoi.ten ?? hienToaDo(nhaMoi)}</span>}
                <button type="button" className="nut-phu" onClick={huyDoiNha}>
                  Hủy
                </button>
                <button type="button" className="toggle-button" disabled={!nhaMoi?.ten} onClick={luuNhaMoi}>
                  💾 Lưu vị trí nhà
                </button>
              </div>
            </>
          ) : (
            <MapView chiXem viTri={thongTin.nha} zoom={13} chieuCao={220} />
          )}
        </section>
      )}

      {/* Buổi 9: đăng nhập vào tài khoản nào thì đăng bài ngay trên trang của người đó */}
      {laTrangCuaToi && (
        <KhungDangBai khiDangBai={khiDangBai} dangGui={dangGui} nguoiDungHienTai={nguoiDungHienTai} />
      )}

      <h3 className="feed-count">Bài viết của {laTrangCuaToi ? "bạn" : thongTin.ten}</h3>

      <div className="feed">
        {baiVietCuaNguoiNay.length === 0 && (
          <div className="empty-feed">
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
