import { useEffect } from "react";
import DanhSachBaiViet from "./DanhSachBaiViet";
import { CAC_BO_LOC, CAC_KIEU_SAP_XEP, CAC_CHU_DE, TAT_CA_CHU_DE } from "../tienIch/xuLyBaiViet";

// =============================================================
// COMPONENT: NewsFeed - bảng tin: thanh lọc + bộ đếm + danh sách bài viết
// `...hanhDongBaiViet` (rest props) gom tất cả các props còn lại
// (onLike, onBinhLuan, onSua, onXoa, onMoTrangCaNhan, onBamHashtag, bayGio)
// rồi chuyển tiếp nguyên vẹn xuống DanhSachBaiViet -> từng PostCard.
// =============================================================
function NewsFeed({
  posts,
  tuKhoa,
  tongSoBaiViet,
  khiXoaTuKhoa,
  kieuSapXep,
  khiDoiKieuSapXep,
  boLoc,
  khiDoiBoLoc,
  chuDeDangChon,
  khiDoiChuDe,
  khiXoaBoLoc,
  ...hanhDongBaiViet
}) {
  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  const dangTimKiem = tuKhoa.trim() !== "";
  // Có ít nhất 1 bộ lọc đang bật không? (dữ liệu dẫn xuất từ props)
  const dangBatBoLoc = chuDeDangChon !== TAT_CA_CHU_DE || boLoc !== "tatCa";

  return (
    <section className="feed">
      {/* Thanh lọc và sắp xếp */}
      <div className="thanh-bo-loc">
        <div className="nhom-nut-loc" role="group" aria-label="Lọc bài viết">
          {CAC_BO_LOC.map((luaChon) => (
            <button
              key={luaChon.giaTri}
              type="button"
              className={boLoc === luaChon.giaTri ? "nut-loc dang-chon" : "nut-loc"}
              aria-pressed={boLoc === luaChon.giaTri}
              onClick={() => khiDoiBoLoc(luaChon.giaTri)}
            >
              {luaChon.nhan}
            </button>
          ))}
        </div>

        <select
          className="o-sap-xep"
          value={kieuSapXep}
          onChange={(suKien) => khiDoiKieuSapXep(suKien.target.value)}
          aria-label="Sắp xếp bài viết"
        >
          {CAC_KIEU_SAP_XEP.map((luaChon) => (
            <option key={luaChon.giaTri} value={luaChon.giaTri}>
              {luaChon.nhan}
            </option>
          ))}
        </select>
      </div>

      {/* Buổi 7 - Bài 4: lọc theo chủ đề (select là controlled input) */}
      <div className="thanh-chu-de">
        <label htmlFor="loc-chu-de">🏷️ Chủ đề:</label>
        <select
          id="loc-chu-de"
          className="o-sap-xep"
          value={chuDeDangChon}
          onChange={(suKien) => khiDoiChuDe(suKien.target.value)}
        >
          <option>{TAT_CA_CHU_DE}</option>
          {CAC_CHU_DE.map((chuDe) => (
            <option key={chuDe}>{chuDe}</option>
          ))}
        </select>

        {/* Bài tập nâng cao: nút Xóa bộ lọc CHỈ HIỆN khi có bộ lọc đang bật (&&) */}
        {dangBatBoLoc && (
          <button type="button" className="nut-xoa-bo-loc" onClick={khiXoaBoLoc}>
            ✕ Xóa bộ lọc
          </button>
        )}
      </div>

      {/* Đang tìm kiếm thì hiện "Tìm thấy x / y", không thì "Đang hiển thị x / y" */}
      <h3 className="feed-count">
        {dangTimKiem
          ? `🔍 Tìm thấy ${posts.length} / ${tongSoBaiViet} bài viết cho "${tuKhoa.trim()}"`
          : `Đang hiển thị ${posts.length} / ${tongSoBaiViet} bài viết`}
      </h3>

      {/* Buổi 7 - Bài 1: danh sách trống thì DanhSachBaiViet tự hiện thông báo (if trước return) */}
      <DanhSachBaiViet
        posts={posts}
        tongSoBaiViet={tongSoBaiViet}
        tuKhoa={tuKhoa}
        khiXoaTuKhoa={khiXoaTuKhoa}
        {...hanhDongBaiViet}
      />
    </section>
  );
}
export default NewsFeed;
