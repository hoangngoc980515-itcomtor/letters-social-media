import { useEffect, useRef, useState } from "react";
import { CAC_CAM_XUC, layCamXuc } from "../tienIch/camXuc";
import { useBamRaNgoai } from "../tienIch/useBamRaNgoai";

// =============================================================
// COMPONENT: NutCamXuc - nút Thích có thanh chọn cảm xúc
// - Bấm nút: thích / bỏ thích như cũ (gọi khiBamThich)
// - Rê chuột vào (máy tính) hoặc nhấn giữ (điện thoại): hiện thanh 6 cảm xúc
// - Chọn 1 cảm xúc: gọi khiChonCamXuc("haha") báo lên App
// =============================================================
function NutCamXuc({ daThich, camXuc, khiBamThich, khiChonCamXuc }) {
  const [moThanh, setMoThanh] = useState(false); // thanh cảm xúc đang mở không

  // useRef giữ giá trị qua các lần render mà KHÔNG làm vẽ lại giao diện
  const henGio = useRef(null); // mã của setTimeout đang chờ
  const vuaNhanGiu = useRef(false); // vừa nhấn giữ để mở thanh -> bỏ qua cú click ngay sau đó
  const dungCamUng = useRef(false); // đang dùng màn hình cảm ứng -> bỏ qua sự kiện chuột giả
  const vung = useRef(null); // thẻ bao ngoài, để biết bấm ra ngoài

  // Bấm ra ngoài thì đóng thanh (tái sử dụng custom hook có sẵn)
  useBamRaNgoai(vung, () => setMoThanh(false));

  // Cleanup: component bị gỡ thì hủy hẹn giờ còn đang chờ
  useEffect(() => () => clearTimeout(henGio.current), []);

  function henDoi(moHayDong, miliGiay) {
    clearTimeout(henGio.current);
    henGio.current = setTimeout(() => setMoThanh(moHayDong), miliGiay);
  }

  function chonCamXuc(loai) {
    khiChonCamXuc(loai); // báo lên App
    clearTimeout(henGio.current);
    setMoThanh(false);
  }

  function xuLyBamNut() {
    if (vuaNhanGiu.current) {
      vuaNhanGiu.current = false; // cú click này là do nhả tay sau khi nhấn giữ -> bỏ qua
      return;
    }
    khiBamThich();
  }

  // Dữ liệu dẫn xuất: chữ và biểu tượng trên nút
  const camXucCuaToi = layCamXuc(camXuc);

  return (
    <div
      className="vung-cam-xuc"
      ref={vung}
      onMouseEnter={() => !dungCamUng.current && henDoi(true, 400)}
      onMouseLeave={() => !dungCamUng.current && henDoi(false, 300)}
    >
      {moThanh && (
        <div className="thanh-cam-xuc" role="menu" aria-label="Chọn cảm xúc">
          {CAC_CAM_XUC.map((muc) => (
            <button
              key={muc.loai}
              type="button"
              role="menuitem"
              className={daThich && camXucCuaToi.loai === muc.loai ? "cam-xuc dang-chon" : "cam-xuc"}
              title={muc.nhan}
              aria-label={muc.nhan}
              onClick={() => chonCamXuc(muc.loai)}
            >
              {muc.bieuTuong}
            </button>
          ))}
        </div>
      )}

      <button
        type="button"
        className={daThich ? "like-button da-thich" : "like-button"}
        data-cam-xuc={daThich ? camXucCuaToi.loai : undefined}
        aria-pressed={daThich}
        onClick={xuLyBamNut}
        onTouchStart={() => {
          dungCamUng.current = true;
          vuaNhanGiu.current = false;
          clearTimeout(henGio.current);
          henGio.current = setTimeout(() => {
            vuaNhanGiu.current = true; // nhấn giữ đủ lâu -> mở thanh
            setMoThanh(true);
          }, 450);
        }}
        onTouchEnd={() => clearTimeout(henGio.current)}
        onContextMenu={(suKien) => suKien.preventDefault()} // chặn menu khi nhấn giữ trên điện thoại
      >
        {daThich ? `${camXucCuaToi.bieuTuong} ${camXucCuaToi.nhan}` : "👍 Thích"}
      </button>
    </div>
  );
}

export default NutCamXuc;
