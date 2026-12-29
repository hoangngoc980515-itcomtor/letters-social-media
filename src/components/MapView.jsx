import { useEffect, useRef } from "react";
import * as mapboxgl from "mapbox-gl/esm";
import "mapbox-gl/dist/mapbox-gl.css";
import MapboxGeocoder from "@mapbox/mapbox-gl-geocoder";
import "@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css";
import { MAPBOX_TOKEN, CO_TOKEN_MAPBOX, TRUNG_TAM_HCM, VUNG_TPHCM } from "../services/banDoService";

// =============================================================
// COMPONENT: MapView - bản đồ Mapbox (Buổi 9 - Chương 6, mục 2.2)
// Mapbox GL JS là thư viện JavaScript THUẦN (không phải React), nó tự vẽ
// bản đồ vào một thẻ <div>. Vì vậy cần:
//  - useRef: giữ thẻ <div> chứa bản đồ (containerRef) và đối tượng Map, Marker
//  - useEffect: TẠO bản đồ khi component hiện lên (mount),
//               cleanup map.remove() khi component bị gỡ (unmount)
//
// Props:
//  - onLocationChange(viTri): callback báo vị trí đã chọn lên cha, viTri = { ten, lng, lat }
//  - viTri      : vị trí Marker đỏ đang hiển thị (null = chưa chọn)
//  - coTimKiem  : true thì có ô tìm kiếm địa điểm (Mapbox Geocoder)
//  - chiXem     : true thì chỉ để xem, bấm vào bản đồ không chọn vị trí
//  - cacDiem    : các điểm ghim thêm [{ id, lng, lat, mau, chuThich }]
//  - zoom, chieuCao: mức phóng to ban đầu và chiều cao khung bản đồ (px)
// =============================================================
function MapView({
  onLocationChange,
  viTri = null,
  coTimKiem = false,
  chiXem = false,
  cacDiem = [],
  zoom = 11,
  chieuCao = 320,
}) {
  const containerRef = useRef(null); // thẻ <div> để Mapbox vẽ bản đồ vào
  const mapRef = useRef(null); // đối tượng mapboxgl.Map
  const markerRef = useRef(null); // Marker đỏ = vị trí đang chọn
  const cacMarkerPhuRef = useRef([]); // các Marker của cacDiem

  // Giá trị lúc MỚI HIỆN để đặt tâm bản đồ (chỉ dùng 1 lần khi tạo bản đồ)
  const banDauRef = useRef({ viTri, zoom });

  // Luôn giữ callback MỚI NHẤT trong ref. Nhờ vậy sự kiện click (đăng ký 1 lần
  // lúc tạo bản đồ) vẫn gọi đúng hàm của lần render gần nhất, mà không phải
  // xóa bản đồ đi tạo lại mỗi khi cha render.
  const goiLaiRef = useRef(onLocationChange);
  useEffect(() => {
    goiLaiRef.current = onLocationChange;
  });

  // ---------- 1. MOUNT: tạo bản đồ | UNMOUNT: xóa bản đồ ----------
  useEffect(() => {
    if (!CO_TOKEN_MAPBOX) return; // chưa có token thì không tạo (xem phần return bên dưới)

    const { viTri: viTriBanDau, zoom: zoomBanDau } = banDauRef.current;
    const map = new mapboxgl.Map({
      container: containerRef.current, // thẻ <div> lấy từ useRef
      accessToken: MAPBOX_TOKEN,
      style: "mapbox://styles/mapbox/streets-v12",
      center: viTriBanDau ? [viTriBanDau.lng, viTriBanDau.lat] : TRUNG_TAM_HCM, // [longitude, latitude]
      zoom: zoomBanDau,
    });
    mapRef.current = map;
    map.addControl(new mapboxgl.NavigationControl(), "bottom-right"); // nút + / − / la bàn

    // Marker đỏ đánh dấu vị trí đang chọn (chưa gắn lên bản đồ cho tới khi có vị trí)
    const marker = new mapboxgl.Marker({ color: "#e63946" });
    markerRef.current = marker;

    // Chọn vị trí bằng cách BẤM vào bản đồ
    if (!chiXem) {
      map.on("click", (event) => {
        const { lng, lat } = event.lngLat; // 1-2. lấy kinh độ, vĩ độ chỗ vừa bấm
        marker.setLngLat([lng, lat]).addTo(map); // 3. Marker di chuyển tới đó
        goiLaiRef.current?.({ ten: null, lng, lat }); // 4. callback gửi tọa độ về cha
      }); //                                            5. cha setState -> React cập nhật giao diện
    }

    // Tìm kiếm địa điểm bằng Mapbox Geocoder (không phải tự viết thuật toán tìm kiếm)
    if (coTimKiem) {
      const geocoder = new MapboxGeocoder({
        accessToken: MAPBOX_TOKEN,
        mapboxgl, // để Geocoder bay bản đồ tới kết quả
        marker: false, // tự dùng Marker đỏ ở trên, không để Geocoder tạo thêm Marker
        language: "vi",
        countries: "vn",
        proximity: { longitude: TRUNG_TAM_HCM[0], latitude: TRUNG_TAM_HCM[1] }, // ưu tiên gần TP.HCM
        bbox: VUNG_TPHCM, // chỉ tìm trong TP.HCM
        placeholder: "Tìm địa điểm, vd: Chợ Bến Thành",
      });
      map.addControl(geocoder, "top-left");
      geocoder.on("result", (event) => {
        const [lng, lat] = event.result.center; // kết quả cũng theo thứ tự [lng, lat]
        marker.setLngLat([lng, lat]).addTo(map);
        goiLaiRef.current?.({ ten: event.result.place_name, lng, lat });
      });
    }

    // CLEANUP: gỡ bản đồ, giải phóng bộ nhớ và WebGL khi component bị gỡ (tránh rò rỉ bộ nhớ)
    return () => {
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
      cacMarkerPhuRef.current = [];
    };
  }, [chiXem, coTimKiem]);

  // ---------- 2. Đồng bộ Marker đỏ với prop viTri ----------
  // Khi cha đổi viTri (vd chọn từ chỗ khác, hoặc xóa vị trí) thì Marker đổi theo
  useEffect(() => {
    const map = mapRef.current;
    const marker = markerRef.current;
    if (!map || !marker) return;
    if (!viTri) {
      marker.remove();
      return;
    }
    marker.setLngLat([viTri.lng, viTri.lat]).addTo(map);
    if (chiXem) map.easeTo({ center: [viTri.lng, viTri.lat] }); // bản đồ chỉ xem: đưa tâm về vị trí mới
  }, [viTri, chiXem]);

  // ---------- 3. Các điểm ghim thêm (nhà thành viên, bài viết có vị trí) ----------
  // So sánh bằng chuỗi JSON để chỉ vẽ lại khi DỮ LIỆU đổi, không phải mỗi lần render
  const khoaCacDiem = JSON.stringify(cacDiem);
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const danhSachDiem = JSON.parse(khoaCacDiem);
    const cacMarker = danhSachDiem.map((diem) =>
      new mapboxgl.Marker({ color: diem.mau, scale: 0.8 })
        .setLngLat([diem.lng, diem.lat])
        .setPopup(new mapboxgl.Popup({ offset: 24 }).setText(diem.chuThich)) // setText: chống chèn mã HTML
        .addTo(map)
    );
    cacMarkerPhuRef.current = cacMarker;
    return () => cacMarker.forEach((m) => m.remove()); // dữ liệu đổi: xóa Marker cũ trước khi vẽ mới
  }, [khoaCacDiem]);

  // Chưa có token: không vẽ được bản đồ -> hiện hướng dẫn (conditional rendering)
  if (!CO_TOKEN_MAPBOX) {
    return (
      <div className="ban-do-thieu-token" style={{ minHeight: Math.min(chieuCao, 160) }}>
        <p>🗺️ Chưa có Mapbox token nên chưa hiện được bản đồ.</p>
        <p>
          Tạo file <code>.env.local</code> cạnh <code>package.json</code>, ghi{" "}
          <code>VITE_MAPBOX_TOKEN=pk....</code> rồi chạy lại <code>npm run dev</code>.
        </p>
      </div>
    );
  }

  return <div ref={containerRef} className="map-view" style={{ height: chieuCao }} />;
}

export default MapView;
