import classAvatar from "../assets/class-avatar.png";

function LeftSidebar() {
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

                <a
                    className="menu-item active"
                    href="#feed-area"
                >
                    🏠 Bảng tin
                </a>

                <button
                    className="menu-item"
                    disabled
                    title="Chức năng dành cho buổi 6"
                >
                    ✏️ Đăng bài
                </button>

                <button
                    className="menu-item"
                    disabled
                    title="Chưa triển khai"
                >
                    👥 Thành viên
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