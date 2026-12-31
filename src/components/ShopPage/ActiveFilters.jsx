import { formatPrice } from "@/utils/format.js";
import styles from "./styles.module.scss";

const getPriceLabel = (min, max) => {
  if (min && max) return `${formatPrice(min)} – ${formatPrice(max)}`;
  return min ? `Từ ${formatPrice(min)}` : `Đến ${formatPrice(max)}`;
};

// Các bộ lọc đang dùng, bấm vào thẻ nào thì bỏ bộ lọc đó
function ActiveFilters({ filters, category, onApply, onClear }) {
  const { chips, chip, clearBtn } = styles;
  const { keyword, categoryId, brand, minPrice, maxPrice, inStock } = filters;
  const items = [
    keyword && { label: `“${keyword}”`, changes: { keyword: "" } },
    // Danh mục đang tải thì chưa có tên
    categoryId && category && { label: category.name, changes: { categoryId: "" } },
    brand && { label: brand, changes: { brand: "" } },
    (minPrice || maxPrice) && {
      label: getPriceLabel(minPrice, maxPrice),
      changes: { minPrice: "", maxPrice: "" },
    },
    inStock && { label: "Còn sẵn", changes: { inStock: "" } },
  ].filter(Boolean);

  if (items.length === 0) return null;
  return (
    <div className={chips}>
      {items.map(({ label, changes }) => (
        <button
          key={label}
          type="button"
          className={chip}
          aria-label={`Bỏ lọc ${label}`}
          onClick={() => onApply(changes)}
        >
          {label} <span aria-hidden="true">×</span>
        </button>
      ))}
      {items.length > 1 && (
        <button type="button" className={clearBtn} onClick={onClear}>
          Xóa tất cả
        </button>
      )}
    </div>
  );
}

export default ActiveFilters;
