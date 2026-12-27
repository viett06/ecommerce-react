import axiosClient from "./axiosClient.js";
import { nullIfNotFound } from "./errors.js";

// Trả về một trang: { content, totalElements, totalPages, number }, number bắt đầu từ 0
const searchProducts = async (filters = {}, signal) => {
  const params = Object.fromEntries(
    Object.entries(filters).filter(([, value]) => value !== "" && value != null)
  );
  const res = await axiosClient.get("/api/v1/products/search", {
    params,
    signal,
    skipAuth: true,
  });
  return res.data;
};

// Trả về null nếu không có sản phẩm này. Cùng dạng với kết quả tìm kiếm
const getProduct = async (id) => {
  const res = await axiosClient
    .get(`/api/v1/products/${id}`, { skipAuth: true })
    .catch(nullIfNotFound);
  if (!res) return null;
  const { categoryDTO, inventoryDTO, ...product } = res.data.data;
  return {
    ...product,
    categoryId: categoryDTO.id,
    categoryName: categoryDTO.name,
    stockQuantity: inventoryDTO?.quantity ?? 0,
  };
};

// [{ id, name }], sắp xếp theo tiếng Việt vì database có thể xếp "Đ" sau "Z"
const getCategories = async () => {
  const res = await axiosClient.get("/api/v1/categories", { skipAuth: true });
  return res.data.data
    .map(({ categoryId, categoryName }) => ({ id: categoryId, name: categoryName }))
    .sort((a, b) => a.name.localeCompare(b.name, "vi"));
};

// Tên các hãng đang có sản phẩm
const getBrands = async () => {
  const res = await axiosClient.get("/api/v1/products/brands", { skipAuth: true });
  return res.data.data.sort((a, b) => a.localeCompare(b, "vi"));
};

// Chỉ dành cho admin
const createProduct = async (formData) => {
  const res = await axiosClient.post("/api/v1/products", formData, {
    timeout: 60000, // còn phải tải ảnh lên
  });
  return res.data.data;
};

const createCategory = async (category) => {
  const res = await axiosClient.post("/api/v1/categories", category);
  return res.data.data;
};

export {
  searchProducts,
  getProduct,
  getCategories,
  getBrands,
  createProduct,
  createCategory,
};
