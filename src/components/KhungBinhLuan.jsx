import { useState } from "react";
import BinhLuan from "./BinhLuan";
import ONhapBinhLuan from "./ONhapBinhLuan";

// =============================================================
// COMPONENT: KhungBinhLuan
// Hiện danh sách bình luận của 1 bài viết + ô nhập bình luận mới.
// Component này KHÔNG tự sửa dữ liệu bài viết: khi gửi / thích bình luận,
// nó gọi callback (khiGuiBinhLuan, khiThichBinhLuan) để báo lên App sửa state.
// =============================================================
function KhungBinhLuan({ danhSachBinhLuan, bayGio, khiGuiBinhLuan, khiThichBinhLuan, khiMoTrangCaNhan }) {
  // Đang trả lời bình luận nào? null = không trả lời ai.
  // Ví dụ: { idCha: 101, tenDangNhap: "quocbao" }
  const [dangTraLoi, setDangTraLoi] = useState(null);

  // Bấm "Trả lời" ở 1 bình luận (có thể là bình luận gốc hoặc 1 câu trả lời).
  // Chỉ cho lồng 1 tầng: trả lời một câu trả lời thì vẫn gắn vào bình luận GỐC.
  function batDauTraLoi(binhLuan, idBinhLuanGoc) {
    setDangTraLoi({ idCha: idBinhLuanGoc, tenDangNhap: binhLuan.tenDangNhap });
  }

  function guiTraLoi(noiDung) {
    khiGuiBinhLuan(noiDung, dangTraLoi.idCha); // báo lên App: có id cha -> là câu trả lời
    setDangTraLoi(null); // gửi xong thì đóng ô trả lời
  }

  return (
    <div className="khung-binh-luan">
      {danhSachBinhLuan.length === 0 && (
        <p className="chua-co-binh-luan">Chưa có bình luận nào. Hãy là người đầu tiên! ✨</p>
      )}

      <ul className="danh-sach-binh-luan">
        {danhSachBinhLuan.map((binhLuan) => (
          <BinhLuan
            key={binhLuan.id}
            binhLuan={binhLuan}
            bayGio={bayGio}
            khiThich={khiThichBinhLuan}
            khiBamTraLoi={(blDuocBam) => batDauTraLoi(blDuocBam, binhLuan.id)}
            khiMoTrangCaNhan={khiMoTrangCaNhan}
          >
            {/* Đang trả lời ĐÚNG bình luận này thì hiện ô nhập ngay bên dưới */}
            {dangTraLoi?.idCha === binhLuan.id && (
              <ONhapBinhLuan
                key={dangTraLoi.tenDangNhap} // đổi người được trả lời -> tạo ô mới với chữ @ mới
                chuBanDau={`@${dangTraLoi.tenDangNhap} `}
                goiY="Viết câu trả lời..."
                tuDongTroVao
                khiGui={guiTraLoi}
              />
            )}
          </BinhLuan>
        ))}
      </ul>

      {/* Ô viết bình luận mới (không có id cha) */}
      <ONhapBinhLuan khiGui={(noiDung) => khiGuiBinhLuan(noiDung, null)} />
    </div>
  );
}

export default KhungBinhLuan;
