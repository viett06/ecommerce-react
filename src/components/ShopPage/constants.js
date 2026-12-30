// Tên trùng với tham số của GET /api/v1/products/search
const FILTER_NAMES = [
  "keyword",
  "categoryId",
  "brand",
  "minPrice",
  "maxPrice",
  "inStock",
];

const DEFAULT_SORT = "newest";

const SORT_OPTIONS = [
  { value: DEFAULT_SORT, label: "Mới nhất", sortBy: "created_at", sortDir: "DESC" },
  { value: "price-asc", label: "Giá thấp đến cao", sortBy: "price", sortDir: "ASC" },
  { value: "price-desc", label: "Giá cao đến thấp", sortBy: "price", sortDir: "DESC" },
  { value: "name", label: "Tên A đến Z", sortBy: "name", sortDir: "ASC" },
];

export { FILTER_NAMES, DEFAULT_SORT, SORT_OPTIONS };
