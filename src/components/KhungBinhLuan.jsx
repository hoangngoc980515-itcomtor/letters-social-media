import { useState } from "react";
import { thoiGianTuongDoi, thoiGianDayDu } from "../tienIch/thoiGian";

// =============================================================
// COMPONENT: KhungBinhLuan
// Hiện danh sách bình luận của 1 bài viết + ô nhập bình luận mới.
// Component này KHÔNG tự sửa dữ liệu bài viết: khi gửi bình luận,
// nó gọi hàm `khiGuiBinhLuan` (callback) để báo lên App sửa state.
// =============================================================
function KhungBinhLuan({ danhSachBinhLuan, bayGio, khiGuiBinhLuan, khiMoTrangCaNhan }) {
  // State cục bộ: chữ đang gõ trong ô bình luận (chỉ component này cần)
  const [noiDungMoi, setNoiDungMoi] = useState("");

  const coTheGui = noiDungMoi.trim() !== "";

  function xuLyGui(suKien) {
    suKien.preventDefault(); // chặn form tải lại trang
    if (!coTheGui) return;
    khiGuiBinhLuan(noiDungMoi.trim());
    setNoiDungMoi(""); // gửi xong thì xóa trắng ô nhập
  }

  const duongDanAnh = (tenAnh) => `${import.meta.env.BASE_URL}images/${tenAnh}`;

  return (
    <div className="khung-binh-luan">
      {danhSachBinhLuan.length === 0 && (
        <p className="chua-co-binh-luan">Chưa có bình luận nào. Hãy là người đầu tiên! ✨</p>
      )}

      <ul className="danh-sach-binh-luan">
        {danhSachBinhLuan.map((binhLuan) => (
          <li className="binh-luan" key={binhLuan.id}>
            <img src={duongDanAnh(binhLuan.anhDaiDien)} alt="" />
            <div className="bong-binh-luan">
              <button
                type="button"
                className="nut-ten"
                onClick={() => khiMoTrangCaNhan(binhLuan.tenDangNhap)}
              >
                {binhLuan.tacGia}
              </button>
              <p>{binhLuan.noiDung}</p>
              <small title={thoiGianDayDu(binhLuan.thoiGian)}>
                {thoiGianTuongDoi(binhLuan.thoiGian, bayGio)}
              </small>
            </div>
          </li>
        ))}
      </ul>

      <form className="o-nhap-binh-luan" onSubmit={xuLyGui}>
        <input
          type="text"
          value={noiDungMoi}
          onChange={(suKien) => setNoiDungMoi(suKien.target.value)}
          placeholder="Viết bình luận..."
          aria-label="Viết bình luận"
          maxLength={300}
        />
        <button type="submit" disabled={!coTheGui}>
          Gửi
        </button>
      </form>
    </div>
  );
}

export default KhungBinhLuan;
