import { useRef, useState } from "react";
import { useBamRaNgoai } from "../tienIch/useBamRaNgoai";

// =============================================================
// COMPONENT: MenuTuyChon (nút "⋯" trên bài viết của chính mình)
// Bấm "⋯" để mở menu có 2 lựa chọn: Sửa và Xóa.
// =============================================================
function MenuTuyChon({ khiSua, khiXoa }) {
  const [dangMo, setDangMo] = useState(false);

  // Bấm ra ngoài thì tự đóng menu (tái sử dụng custom hook đã viết ở phần 1)
  const khungMenu = useRef(null);
  useBamRaNgoai(khungMenu, () => setDangMo(false));

  function chon(hanhDong) {
    setDangMo(false);
    hanhDong();
  }

  return (
    <div className="menu-tuy-chon" ref={khungMenu}>
      <button
        type="button"
        className="nut-ba-cham"
        onClick={() => setDangMo((moCu) => !moCu)}
        aria-expanded={dangMo}
        aria-label="Tùy chọn bài viết"
      >
        ⋯
      </button>

      {dangMo && (
        <div className="hop-tha-xuong hop-nho">
          <button type="button" className="muc-menu" onClick={() => chon(khiSua)}>
            ✏️ Sửa bài viết
          </button>
          <button type="button" className="muc-menu muc-nguy-hiem" onClick={() => chon(khiXoa)}>
            🗑️ Xóa bài viết
          </button>
        </div>
      )}
    </div>
  );
}

export default MenuTuyChon;
