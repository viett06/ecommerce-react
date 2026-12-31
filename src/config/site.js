// Thông tin cửa hàng, dùng chung cho header, footer và các nút liên hệ.
// Tên đang là mẫu: thay bằng tên thật trước khi mở bán
const HOTLINE = "0337 257 055";
const hotlineDigits = HOTLINE.replace(/\D/g, "");

const SITE = {
  name: "Tiệm Mật Ong",
  slogan: "Mật ong Kyrgyzstan từ núi Thiên Sơn",
  // Cam kết trên thanh nâu đầu trang. Chỉ ghi điều cửa hàng thật sự làm được
  commitments: [
    "100% mật ong nguyên chất nhập khẩu Kyrgyzstan",
    "Kiểm tra hàng trước khi thanh toán",
  ],
  hotline: HOTLINE,
  hotlineUrl: `tel:${hotlineDigits}`,
  zaloUrl: `https://zalo.me/${hotlineDigits}`,
  email: "vanviet0611@gmail.com",
};

export default SITE;
