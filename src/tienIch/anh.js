// =============================================================
// HÀM XỬ LÝ ẢNH (hàm tự viết, dùng API có sẵn của trình duyệt)
// =============================================================

// Ảnh mẫu lưu bằng TÊN TỆP (nằm trong public/images),
// ảnh người dùng tải lên lưu bằng CHUỖI "data:image/jpeg;base64,...".
export function layDuongDanAnh(anh) {
  return anh.startsWith("data:") ? anh : `${import.meta.env.BASE_URL}images/${anh}`;
}

// Đọc tệp ảnh người dùng chọn, THU NHỎ lại rồi trả về chuỗi data URL.
// Vì sao phải thu nhỏ? Ảnh chụp điện thoại nặng vài MB, mà localStorage
// chỉ chứa được khoảng 5 MB cho cả trang -> lưu vài tấm là đầy.
// Trả về Promise vì đọc tệp và vẽ ảnh là việc BẤT ĐỒNG BỘ (phải chờ).
export function thuNhoAnh(tepAnh, canhDaiNhat = 900, chatLuong = 0.8) {
  return new Promise((thanhCong, thatBai) => {
    const boDocTep = new FileReader();
    boDocTep.onerror = thatBai;

    // Bước 1: đọc xong tệp -> có chuỗi data URL của ảnh gốc
    boDocTep.onload = () => {
      const hinh = new Image();
      hinh.onerror = thatBai;

      // Bước 2: ảnh gốc tải xong -> vẽ lại lên canvas với kích thước nhỏ hơn
      hinh.onload = () => {
        const tiLe = Math.min(1, canhDaiNhat / Math.max(hinh.width, hinh.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(hinh.width * tiLe);
        canvas.height = Math.round(hinh.height * tiLe);

        const buc = canvas.getContext("2d");
        buc.fillStyle = "#fff"; // nền trắng cho ảnh PNG trong suốt
        buc.fillRect(0, 0, canvas.width, canvas.height);
        buc.drawImage(hinh, 0, 0, canvas.width, canvas.height);

        // Bước 3: xuất ra JPEG (nhẹ hơn PNG rất nhiều)
        thanhCong(canvas.toDataURL("image/jpeg", chatLuong));
      };
      hinh.src = boDocTep.result;
    };

    boDocTep.readAsDataURL(tepAnh);
  });
}
