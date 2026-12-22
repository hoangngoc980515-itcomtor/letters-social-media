import classAvatar from "../assets/class-avatar.png";
import { nguoiDungHienTai } from "../data/nguoiDungHienTai";

function LeftSidebar({ manHinh, khiChuyenManHinh, khiMoKhungDangBai, boLoc, khiMoBaiDaLuu }) {
    const dangXemBaiDaLuu = manHinh.loai === "bangTin" && boLoc === "daLuu";
    const laTrangCuaToi =
        manHinh.loai === "caNhan" && manHinh.tenDangNhap === nguoiDungHienTai.tenDangNhap;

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

            <nav className="side-menu" aria-label="Menu">

                <button
                    className={lopMenu(manHinh.loai === "bangTin" && !dangXemBaiDaLuu)}
                    onClick={() => khiChuyenManHinh({ loai: "bangTin" })}
                >
                    🏠 Bảng tin
                </button>

                <button
                    className="menu-item"
                    onClick={khiMoKhungDangBai}
                >
                    ✏️ Đăng bài
                </button>

                <button
                    className={lopMenu(manHinh.loai === "thanhVien")}
                    onClick={() => khiChuyenManHinh({ loai: "thanhVien" })}
                >
                    👥 Thành viên
                </button>

                <button
                    className={lopMenu(dangXemBaiDaLuu)}
                    onClick={khiMoBaiDaLuu}
                >
                    🔖 Đã lưu
                </button>

                <button
                    className={lopMenu(laTrangCuaToi)}
                    onClick={() =>
                        khiChuyenManHinh({ loai: "caNhan", tenDangNhap: nguoiDungHienTai.tenDangNhap })
                    }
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
