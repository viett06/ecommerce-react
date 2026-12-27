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
  { value: DEFAULT_SORT, label: "Newest", sortBy: "created_at", sortDir: "DESC" },
  { value: "price-asc", label: "Price: low to high", sortBy: "price", sortDir: "ASC" },
  { value: "price-desc", label: "Price: high to low", sortBy: "price", sortDir: "DESC" },
  { value: "name", label: "Name: A to Z", sortBy: "name", sortDir: "ASC" },
];

export { FILTER_NAMES, DEFAULT_SORT, SORT_OPTIONS };
