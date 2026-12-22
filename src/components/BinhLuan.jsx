import { thoiGianTuongDoi, thoiGianDayDu } from "../tienIch/thoiGian";
import { layDuongDanAnh } from "../tienIch/anh";

// =============================================================
// COMPONENT: BinhLuan - 1 bình luận + các câu trả lời của nó
// - laTraLoi = true: đây là câu trả lời (thụt vào, nhỏ hơn, không có trả lời con)
// - children: chỗ để cha nhét ô nhập trả lời vào cuối (nếu đang trả lời bình luận này)
// Component tự gọi lại chính nó để vẽ các câu trả lời.
// =============================================================
function BinhLuan({ binhLuan, bayGio, laTraLoi = false, khiThich, khiBamTraLoi, khiMoTrangCaNhan, children }) {
  const luotThich = binhLuan.luotThich ?? 0; // bình luận cũ chưa có trường này -> coi là 0
  const danhSachTraLoi = binhLuan.traLoi ?? [];

  return (
    <li className={laTraLoi ? "binh-luan la-tra-loi" : "binh-luan"}>
      <img src={layDuongDanAnh(binhLuan.anhDaiDien)} alt="" />

      <div className="cot-binh-luan">
        <div className="bong-binh-luan">
          <button type="button" className="nut-ten" onClick={() => khiMoTrangCaNhan(binhLuan.tenDangNhap)}>
            {binhLuan.tacGia}
          </button>
          <p>{binhLuan.noiDung}</p>

          {/* Có người thích thì hiện huy hiệu ❤️ số lượt */}
          {luotThich > 0 && <span className="huy-hieu-thich">❤️ {luotThich}</span>}
        </div>

        {/* Hàng thao tác: thời gian · Thích · Trả lời */}
        <div className="thao-tac-binh-luan">
          <small title={thoiGianDayDu(binhLuan.thoiGian)}>{thoiGianTuongDoi(binhLuan.thoiGian, bayGio)}</small>
          <button
            type="button"
            className={binhLuan.daThich ? "nut-chu da-thich" : "nut-chu"}
            aria-pressed={!!binhLuan.daThich}
            onClick={() => khiThich(binhLuan.id)}
          >
            Thích
          </button>
          <button type="button" className="nut-chu" onClick={() => khiBamTraLoi(binhLuan)}>
            Trả lời
          </button>
        </div>

        {/* Các câu trả lời: vẽ lại chính component BinhLuan, đánh dấu laTraLoi */}
        {!laTraLoi && danhSachTraLoi.length > 0 && (
          <ul className="danh-sach-tra-loi">
            {danhSachTraLoi.map((traLoi) => (
              <BinhLuan
                key={traLoi.id}
                binhLuan={traLoi}
                bayGio={bayGio}
                laTraLoi
                khiThich={khiThich}
                khiBamTraLoi={khiBamTraLoi}
                khiMoTrangCaNhan={khiMoTrangCaNhan}
              />
            ))}
          </ul>
        )}

        {children}
      </div>
    </li>
  );
}

export default BinhLuan;
