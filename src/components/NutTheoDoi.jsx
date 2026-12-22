// =============================================================
// COMPONENT: NutTheoDoi - nút Theo dõi / Đang theo dõi
// Không có state: đang theo dõi hay chưa là do App quyết định (props).
// Dùng lại ở 2 nơi: trang Thành viên và trang cá nhân.
// =============================================================
function NutTheoDoi({ dangTheoDoi, khiBam }) {
  return (
    <button
      type="button"
      className={dangTheoDoi ? "nut-theo-doi dang-theo-doi" : "nut-theo-doi"}
      aria-pressed={dangTheoDoi}
      onClick={khiBam}
    >
      {dangTheoDoi ? "✓ Đang theo dõi" : "➕ Theo dõi"}
    </button>
  );
}

export default NutTheoDoi;
