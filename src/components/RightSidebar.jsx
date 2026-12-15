import merryChristmas from "../assets/merry-christmas.png";

function RightSidebar() {
  return (
    <aside className="right-sidebar" aria-label="Góc Giáng Sinh">
      <img
        className="christmas-banner"
        src={merryChristmas}
        alt="Merry Christmas"
      />

      <section className="panel event-card" id="christmas-events">
        <h2>📅 Sự kiện sắp tới</h2>

        <div className="event-content">
          <span className="event-icon" aria-hidden="true">
            🎄
          </span>

          <div>
            <strong>Giáng Sinh 2026</strong>
            <p>Thứ Sáu, 25/12/2026</p>
          </div>
        </div>
      </section>

      <section className="panel tips-card">
        <h2>❄️ Góc nhỏ Giáng Sinh</h2>

        <ul>
          <li>Trang trí giao diện theo chủ đề Noel.</li>

          <li>Thêm hiệu ứng tuyết rơi nhẹ nhàng.</li>

          <li>Giữ trải nghiệm dễ nhìn, dễ sử dụng.</li>
        </ul>
      </section>
    </aside>
  );
}

export default RightSidebar;
