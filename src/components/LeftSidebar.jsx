import { NavLink, useLocation } from "react-router-dom";
import classAvatar from "../assets/class-avatar.png";
import BangThongKe from "./BangThongKe";

// Buổi 9: nhận thêm tenDangNhapHienTai (người đang đăng nhập) và dữ liệu cho BangThongKe
// Buổi 10: menu dùng NavLink của React Router; useLocation() cho biết đang ở trang nào
function LeftSidebar({
    boLoc,
    khiMoBangTin,
    khiMoBaiDaLuu,
    khiMoTrangCaNhan,
    tenDangNhapDangXem,
    tenDangNhapHienTai,
    danhSachBaiViet,
    chuDeDangChon,
    khiXemBaiViet,
    khiChonChuDe,
}) {
    const { pathname } = useLocation();
    const dangXemBaiDaLuu = pathname === "/" && boLoc === "daLuu";
    const laTrangCuaToi =
        pathname === "/trang-ca-nhan" && (tenDangNhapDangXem ?? tenDangNhapHienTai) === tenDangNhapHienTai;

    // Trả về class "active" cho mục đang được chọn
    const lopMenu = (dangChon) => (dangChon ? "menu-item active" : "menu-item");

    return (
        <aside className="left-sidebar" aria-label="Thông tin lớp">

            <section className="panel profile-card">

                <img
                    className="class-avatar"
                    src={classAvatar}
                    alt="Người tuyết Giáng Sinh"
                />

                <h2>Lớp Ứng dụng Web</h2>

                <p>Dự án nhỏ với React + Vite</p>

                <div className="profile-tag">
                    &lt;/&gt; Letters Social Mini
                </div>

            </section>

            {/* Buổi 9: thống kê bài nhiều 👍 / ❤️ nhất và theo chủ đề (đặt TRÊN menu) */}
            <BangThongKe
                danhSachBaiViet={danhSachBaiViet}
                chuDeDangChon={chuDeDangChon}
                khiXemBaiViet={khiXemBaiViet}
                khiChonChuDe={khiChonChuDe}
            />

            <nav className="side-menu" aria-label="Menu">

                {/* NavLink: bấm là đổi URL; className nhận hàm ({ isActive }) để tô mục đang chọn */}
                <NavLink
                    to="/"
                    end
                    className={({ isActive }) => lopMenu(isActive && !dangXemBaiDaLuu)}
                    onClick={khiMoBangTin}
                >
                    🏠 Bảng tin
                </NavLink>

                <NavLink to="/create" className={({ isActive }) => lopMenu(isActive)}>
                    ✏️ Đăng bài
                </NavLink>

                <NavLink to="/thanh-vien" className={({ isActive }) => lopMenu(isActive)}>
                    👥 Thành viên
                </NavLink>

                <button
                    className={lopMenu(dangXemBaiDaLuu)}
                    onClick={khiMoBaiDaLuu}
                >
                    🔖 Đã lưu
                </button>

                <button
                    className={lopMenu(laTrangCuaToi)}
                    onClick={() => khiMoTrangCaNhan(tenDangNhapHienTai)}
                >
                    👤 Trang của tôi
                </button>

                <a
                    className="menu-item"
                    href="#christmas-events"
                >
                    📅 Sự kiện
                </a>

            </nav>

        </aside>
    );
}

export default LeftSidebar;
