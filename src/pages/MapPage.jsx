import { Link } from "react-router-dom";
import MapView from "../components/MapView";
import { hienToaDo } from "../services/banDoService";

// =============================================================
// Buổi 10 - TRANG BẢN ĐỒ "/map"
//  - onChooseLocation: hàm của App (setSelectedLocation) -> vị trí được lưu ở App
//  - viTriDaChon: vị trí đang chọn, đọc từ App
// Bài của thầy có thêm state cục bộ `point`. Ở đây KHÔNG cần: vị trí đã nằm ở App
// (dùng chung với bản đồ ở Footer và trang Đăng bài) -> chỉ 1 nguồn dữ liệu, không bị lệch nhau.
// =============================================================
export default function MapPage({ viTriDaChon, onChooseLocation, diemTrenBanDo }) {
  const soNha = diemTrenBanDo.filter((diem) => diem.id.startsWith("nha-")).length;
  const soBaiCoViTri = diemTrenBanDo.length - soNha;

  return (
    <section className="trang-rieng">
      <h2>🗺️ Bản đồ cộng đồng</h2>
      <p className="mo-ta-trang">
        🟢 {soNha} nhà thành viên · 🔵 {soBaiCoViTri} bài viết có ghim vị trí. Bấm vào ghim để xem chú thích.
      </p>

      {/* onLocationChange: đúng tên prop của MapView từ Buổi 9 */}
      <MapView
        onLocationChange={onChooseLocation}
        viTri={viTriDaChon}
        cacDiem={diemTrenBanDo}
        coTimKiem
        chieuCao={460}
      />

      {/* Conditional rendering bằng ? : giống bài của thầy */}
      {viTriDaChon ? (
        <div className="hop-thong-bao">
          <p>
            📍 Đã chọn: <code>{viTriDaChon.lat.toFixed(5)}, {viTriDaChon.lng.toFixed(5)}</code> (vĩ độ, kinh độ) ·{" "}
            <strong>{viTriDaChon.ten ?? "Đang tìm tên địa điểm..."}</strong>
          </p>
          <p className="goi-y-nho">Tọa độ dạng [kinh độ, vĩ độ] của Mapbox: {hienToaDo(viTriDaChon)}</p>
          {/* Bài tập nâng cao C: mang vị trí này sang trang Đăng bài */}
          <Link to="/create" className="toggle-button">
            ✏️ Đăng bài tại vị trí này
          </Link>
        </div>
      ) : (
        <p className="hop-thong-bao">👆 Nhấn vào bản đồ hoặc tìm địa điểm để chọn vị trí.</p>
      )}
    </section>
  );
}
