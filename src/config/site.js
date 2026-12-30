// Thông tin cửa hàng, dùng chung cho header, footer và các nút liên hệ.
// Tên, số điện thoại, email và địa chỉ đang là mẫu: thay bằng thông tin thật trước khi mở bán
const HOTLINE = "0000 000 000";
const hotlineDigits = HOTLINE.replace(/\D/g, "");

const SITE = {
  name: "Tiệm Mật Ong",
  slogan: "Mật ong Kyrgyzstan từ núi Thiên Sơn",
  hotline: HOTLINE,
  hotlineUrl: `tel:${hotlineDigits}`,
  zaloUrl: `https://zalo.me/${hotlineDigits}`,
  email: "lienhe@example.com",
  address: "Số nhà, tên đường, quận, thành phố",
};

export default SITE;
