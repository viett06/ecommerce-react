// Nhãn ở góc trái ảnh, theo tên danh mục. Chỉ gắn cho danh mục đặc biệt, gắn nhiều quá thì mất điểm nhấn.
// Backend chưa có số lượng đã bán và đánh giá, nên chưa có nhãn "Bán chạy" hay số sao
const CATEGORY_BADGES = {
  "Quà tặng": "Quà tặng",
};

// Còn từ số này trở xuống thì hiện nhãn "Sắp hết"
const LOW_STOCK = 10;

const getBadge = ({ stockQuantity, categoryName }) => {
  if (!stockQuantity) return { label: "Hết hàng", isMuted: true };
  if (stockQuantity <= LOW_STOCK) return { label: "Sắp hết" };
  const label = CATEGORY_BADGES[categoryName];
  return label ? { label } : null;
};

// Dung tích lấy từ tên: "... hũ 500g" thành "500g", "... 2 hũ 250g" thành "2 × 250g"
const getSize = (name) => {
  const match = name.match(/(?:(\d+)\s*hũ\s*)?(\d+(?:[.,]\d+)?)\s*(kg|g|ml)(?![\p{L}\d])/iu);
  if (!match) return null;
  const [, count, amount, unit] = match;
  return `${count ? `${count} × ` : ""}${amount}${unit.toLowerCase()}`;
};

export { getBadge, getSize };
