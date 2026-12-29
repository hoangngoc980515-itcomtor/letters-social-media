import { useState } from "react";
import MapView from "./MapView";
import { hienToaDo } from "../services/banDoService";

const SO_KY_TU_TOI_THIEU = 10;

// =============================================================
// COMPONENT: Footer - chân trang + ô góp ý (form có validation)
// State cục bộ: chỉ Footer cần biết nên để ngay tại đây.
//
// Buổi 9 - BẢN ĐỒ MAPBOX ở chân trang. State vị trí nằm ở App (đúng slide của thầy:
// "App.jsx lưu state tọa độ và hiển thị UI, MapView quản lý Map, Marker & click"):
//  - hienBanDo, khiBatTatBanDo   : hiện / ẩn bản đồ
//  - viTriDaChon, khiDoiViTri    : vị trí đã chọn + callback onLocationChange
//  - diemTrenBanDo               : ghim nhà thành viên và bài viết có vị trí
// =============================================================
function Footer({
  loiChuc = "🎄 Merry Christmas!",
  hienBanDo,
  khiBatTatBanDo,
  viTriDaChon,
  khiDoiViTri,
  diemTrenBanDo = [],
}) {
  const [gopY, setGopY] = useState(""); // chữ đang gõ (controlled input)
  const [loi, setLoi] = useState(""); // câu báo lỗi, "" = không lỗi
  const [soLanGop, setSoLanGop] = useState(0); // đã gửi bao nhiêu góp ý

  function xuLyGui(suKien) {
    suKien.preventDefault(); // chặn form tải lại trang
    const gopYGon = gopY.trim();

    // Validation: kiểm tra từng trường hợp sai, sai thì báo lỗi và DỪNG (return)
    if (gopYGon === "") {
      setLoi("⚠️ Vui lòng nhập góp ý.");
      return;
    }
    if (gopYGon.length < SO_KY_TU_TOI_THIEU) {
      setLoi(`⚠️ Góp ý cần ít nhất ${SO_KY_TU_TOI_THIEU} ký tự.`);
      return;
    }

    // Hợp lệ
    setSoLanGop((cu) => cu + 1);
    setGopY("");
    setLoi("");
  }

  return (
    <footer className="footer">
      {/* Chân trang chia 2 cột: bản đồ bên trái, góp ý bên phải (điện thoại thì xếp chồng) */}
      <div className="luoi-chan-trang">
        {/* ===== Buổi 9: bản đồ Mapbox ===== */}
        <section
          className="khu-ban-do the-chan-trang"
          aria-label="Bản đồ Letters Social"
        >
          <div className="dau-ban-do">
            <h2>🗺️ Bản đồ Letters Social</h2>
            {/* Nhiệm vụ 2: Hiện / Ẩn bản đồ (? : đổi chữ trên nút) */}
            <button
              type="button"
              className="toggle-button"
              aria-expanded={hienBanDo}
              onClick={khiBatTatBanDo}
            >
              {hienBanDo ? "✕ Ẩn bản đồ" : "🗺️ Hiện bản đồ"}
            </button>
          </div>

          {/* Ẩn thì MapView bị gỡ (unmount) -> cleanup map.remove(); hiện lại thì tạo bản đồ mới (mount) */}
          {hienBanDo && (
            <>
              {/* Nhiệm vụ 1, 3, 5: hiện bản đồ, bấm để chọn vị trí, ô tìm kiếm địa điểm */}
              <MapView
                onLocationChange={khiDoiViTri}
                viTri={viTriDaChon}
                cacDiem={diemTrenBanDo}
                coTimKiem
                chieuCao={360}
              />

              {/* Nhiệm vụ 4: hiển thị tọa độ đã chọn */}
              <p className="toa-do-da-chon">
                {viTriDaChon ? (
                  <>
                    📍 Tọa độ chọn: <code>{hienToaDo(viTriDaChon)}</code>
                    <span>
                      {" "}
                      · {viTriDaChon.ten ?? "Đang tìm tên địa điểm..."}
                    </span>
                  </>
                ) : (
                  "👆 Bấm vào bản đồ hoặc gõ tên địa điểm để chọn vị trí."
                )}
              </p>
              <p className="chu-giai-ban-do">
                <span className="cham do" /> Vị trí đang chọn
                <span className="cham luc" /> Nhà thành viên
                <span className="cham xanh" /> Bài viết có ghim vị trí (bấm vào
                ghim để xem)
              </p>
            </>
          )}
          {!hienBanDo && (
            <p className="goi-y-mo-ban-do">
              📍 Bấm <strong>Hiện bản đồ</strong> để xem nhà các thành viên và
              những bài viết có ghim vị trí.
            </p>
          )}
        </section>

        <form
          className="form-gop-y the-chan-trang"
          onSubmit={xuLyGui}
          noValidate
        >
          <label htmlFor="o-gop-y">💌 Góp ý cho Letters Social Mini</label>
          <p className="mo-ta-gop-y">
            Bạn muốn trang có thêm chức năng gì? Góp ý ít nhất{" "}
            {SO_KY_TU_TOI_THIEU} ký tự nhé ✨
          </p>
          <div className="hang-gop-y">
            <input
              id="o-gop-y"
              value={gopY}
              onChange={(suKien) => {
                setGopY(suKien.target.value);
                setLoi("");
              }}
              placeholder="Bạn muốn trang có thêm chức năng gì?"
              aria-invalid={loi !== ""}
            />
            <button type="submit" className="toggle-button">
              Gửi
            </button>
          </div>

          {/* Conditional rendering: có lỗi thì hiện lỗi, đã gửi thì hiện lời cảm ơn */}
          {loi && (
            <p className="loi-form" role="alert">
              {loi}
            </p>
          )}
          {soLanGop > 0 && !loi && (
            <p className="thanh-cong-form">
              🎁 Cảm ơn bạn! Đã nhận {soLanGop} góp ý.
            </p>
          )}
        </form>
      </div>

      <p>© 2026 | Letters Social Mini · {loiChuc}</p>
    </footer>
  );
}
export default Footer;
