import { topBaiTheoCamXuc, thongKeChuDe } from "../tienIch/thongKe";
import { CAC_CHU_DE } from "../tienIch/xuLyBaiViet";

// Hai bảng xếp hạng: 👍 Thích và ❤️ Yêu thích (dùng map để khỏi viết lặp 2 lần)
const CAC_BANG_XEP_HANG = [
  { loai: "thich", tieuDe: "👍 Nhiều lượt Thích nhất", bieuTuong: "👍" },
  { loai: "yeuThich", tieuDe: "❤️ Nhiều lượt Tim nhất", bieuTuong: "❤️" },
];

// =============================================================
// COMPONENT: BangThongKe - thống kê ở sidebar trái (Buổi 9)
// Toàn bộ số liệu là DỮ LIỆU DẪN XUẤT tính từ props danhSachBaiViet,
// không có state riêng: bài viết đổi (thích, đăng, xóa) thì bảng tự đổi.
//  - khiXemBaiViet(id): bấm 1 bài trong bảng xếp hạng -> App cuộn tới bài đó
//  - khiChonChuDe(chuDe): bấm 1 chủ đề -> App lọc bảng tin theo chủ đề đó
// =============================================================
function BangThongKe({ danhSachBaiViet, chuDeDangChon, khiXemBaiViet, khiChonChuDe }) {
  const cacChuDe = thongKeChuDe(danhSachBaiViet);
  const soBaiNhieuNhat = Math.max(1, ...cacChuDe.map((muc) => muc.soBai)); // để tính độ dài thanh

  return (
    <section className="panel bang-thong-ke" aria-label="Thống kê bảng tin">
      <h2>📊 Thống kê</h2>

      {CAC_BANG_XEP_HANG.map((bang) => {
        const top = topBaiTheoCamXuc(danhSachBaiViet, bang.loai);
        return (
          <div key={bang.loai} className="nhom-thong-ke">
            <h3>{bang.tieuDe}</h3>
            {/* Chưa bài nào có lượt cảm xúc loại này thì báo (? :) */}
            {top.length === 0 ? (
              <p className="thong-ke-trong">Chưa có lượt nào.</p>
            ) : (
              <ol className="danh-sach-top">
                {top.map(({ baiViet, so }, viTri) => (
                  <li key={baiViet.id}>
                    <button type="button" onClick={() => khiXemBaiViet(baiViet.id)}>
                      <span className="hang">{viTri + 1}</span>
                      <span className="tom-tat">
                        <strong>{baiViet.author}</strong>
                        <small>{baiViet.content || "(bài chỉ có ảnh)"}</small>
                      </span>
                      <span className="so-luot">
                        {bang.bieuTuong} {so}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            )}
          </div>
        );
      })}

      <div className="nhom-thong-ke">
        <h3>🏷️ Theo chủ đề</h3>
        <ul className="danh-sach-chu-de">
          {cacChuDe.map((muc) => (
            <li key={muc.chuDe}>
              <button
                type="button"
                className={muc.chuDe === chuDeDangChon ? "dang-chon" : ""}
                onClick={() => khiChonChuDe(muc.chuDe)}
                title={`Lọc bảng tin theo chủ đề ${muc.chuDe}`}
              >
                <span className="dong-chu-de">
                  <strong>{muc.chuDe}</strong>
                  <small>
                    {muc.soBai} bài · {muc.soCamXuc} cảm xúc
                  </small>
                </span>
                {/* Thanh dài theo tỉ lệ số bài so với chủ đề nhiều bài nhất */}
                <span className="thanh-ti-le">
                  <span style={{ width: `${(muc.soBai / soBaiNhieuNhat) * 100}%` }} />
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="thong-ke-trong">
          Tổng: {danhSachBaiViet.length} bài trong {CAC_CHU_DE.length} chủ đề
        </p>
      </div>
    </section>
  );
}

export default BangThongKe;
