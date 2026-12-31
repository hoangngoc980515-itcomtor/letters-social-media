import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import KhungDangBai from "../components/KhungDangBai";
import { hienToaDo } from "../services/banDoService";

// =============================================================
// Buổi 10 - TRANG ĐĂNG BÀI "/create"
//  - onAddPost: hàm đăng bài của App (gửi POST lên API). Trả true/false:
//    true  -> App thêm bài vào posts rồi navigate("/") về bảng tin
//    false -> ở lại trang này, form GIỮ NGUYÊN nội dung để thử lại
//  - sending / sendError: đang gửi / câu báo lỗi khi gửi (Buổi 8)
//  - viTriTuBanDo: vị trí vừa chọn ở trang "/map" (state nằm ở App nên chuyển trang không mất)
// =============================================================
export default function CreatePostPage({ onAddPost, sending, sendError, nguoiDungHienTai, viTriTuBanDo }) {
  const oNhap = useRef(null);

  // Vừa mở trang (mount) thì đưa con trỏ vào ô nhập luôn
  useEffect(() => {
    oNhap.current?.focus();
  }, []);

  return (
    <section className="trang-rieng">
      <h2>✏️ Đăng bài mới</h2>
      <p className="mo-ta-trang">
        Đăng bằng tài khoản <strong>{nguoiDungHienTai.ten}</strong>. Đăng thành công sẽ tự quay về{" "}
        <Link to="/">bảng tin</Link>.
      </p>

      {/* Bài tập nâng cao C: có vị trí chọn từ trang Bản đồ thì báo cho người dùng biết */}
      {viTriTuBanDo ? (
        <p className="hop-thong-bao">
          📍 Đã điền sẵn vị trí bạn vừa chọn ở trang <Link to="/map">Bản đồ</Link>:{" "}
          <strong>{viTriTuBanDo.ten ?? "Vị trí đã chọn"}</strong> <small>{hienToaDo(viTriTuBanDo)}</small>. Bấm ✕ nếu
          không muốn gắn.
        </p>
      ) : (
        <p className="hop-thong-bao">
          💡 Muốn gắn vị trí? Chọn trên trang <Link to="/map">Bản đồ</Link> rồi quay lại đây, hoặc bấm nút “📍 Vị trí”
          trong khung bên dưới.
        </p>
      )}

      {sending && <p className="trang-thai-api" role="status">⏳ Đang gửi bài viết lên API...</p>}
      {sendError && <p className="trang-thai-api loi" role="alert">⚠️ {sendError}</p>}

      <KhungDangBai
        khiDangBai={onAddPost}
        thamChieuONhap={oNhap}
        dangGui={sending}
        nguoiDungHienTai={nguoiDungHienTai}
        viTriBanDau={viTriTuBanDo}
      />
    </section>
  );
}
