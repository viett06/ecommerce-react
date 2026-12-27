import axiosClient from "./axiosClient.js";

// Mọi API giỏ hàng đều trả về giỏ mới nhất
const getCart = async () => {
  const res = await axiosClient.get("/api/v1/cart");
  return res.data.data;
};

const addCartItem = async (productId, quantity) => {
  const res = await axiosClient.post("/api/v1/cart/items", { productId, quantity });
  return res.data.data;
};

const updateCartItem = async (productId, quantity) => {
  const res = await axiosClient.patch(`/api/v1/cart/items/${productId}`, { quantity });
  return res.data.data;
};

const removeCartItem = async (productId) => {
  const res = await axiosClient.delete(`/api/v1/cart/items/${productId}`);
  return res.data.data;
};

const clearCart = async () => {
  const res = await axiosClient.delete("/api/v1/cart");
  return res.data.data;
};

export { getCart, addCartItem, updateCartItem, removeCartItem, clearCart };
