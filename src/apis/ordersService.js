import axiosClient from "./axiosClient.js";
import { nullIfNotFound } from "./errors.js";

// Backend có thể chờ MoMo tới 30 giây. Bỏ cuộc sớm hơn thì khách tưởng lỗi và đặt trùng đơn
const GATEWAY_TIMEOUT = { timeout: 45000 };

// Đơn của chính khách này, mới nhất trước: { content, totalPages, ... }, page bắt đầu từ 0
const getOrders = async ({ page, size }) => {
  const res = await axiosClient.get("/api/v1/orders", { params: { page, size } });
  return res.data.data;
};

// Trả về null nếu không có đơn này, hoặc là đơn của người khác
const getOrder = async (orderId) => {
  const res = await axiosClient.get(`/api/v1/orders/${orderId}`).catch(nullIfNotFound);
  return res && res.data.data;
};

const createOrderFromCart = async (order) => {
  const res = await axiosClient.post("/api/v1/orders/from-cart", order, GATEWAY_TIMEOUT);
  return res.data.data;
};

const createDirectOrder = async (order) => {
  const res = await axiosClient.post("/api/v1/orders/direct", order, GATEWAY_TIMEOUT);
  return res.data.data;
};

const reorder = async (orderId, paymentMethod) => {
  const res = await axiosClient.post(`/api/v1/orders/${orderId}/reorder`, null, {
    ...GATEWAY_TIMEOUT,
    params: { paymentMethod },
  });
  return res.data.data;
};

const cancelOrder = async (orderId, notes) => {
  await axiosClient.patch(`/api/v1/orders/${orderId}/cancel`, null, {
    params: { notes: notes || undefined },
  });
};

// Lấy link thanh toán mới cho đơn chưa trả tiền: { url, action, message, paymentId }
const initiatePayment = async (orderId) => {
  const res = await axiosClient.post("/api/payment/initiate", { orderId }, GATEWAY_TIMEOUT);
  return res.data;
};

// Chỉ dành cho admin: đơn của mọi khách, kèm customer. keyword tìm theo mã đơn, username, email
const searchOrders = async ({ status, keyword, page, size }) => {
  const res = await axiosClient.get("/api/v1/admin/orders", {
    params: { status: status || undefined, keyword: keyword || undefined, page, size },
  });
  return res.data.data;
};

const getAnyOrder = async (orderId) => {
  const res = await axiosClient.get(`/api/v1/admin/orders/${orderId}`).catch(nullIfNotFound);
  return res && res.data.data;
};

const updateOrderStatus = async (orderId, { orderStatus, paymentStatus, note }) => {
  await axiosClient.patch(`/api/v1/orders/${orderId}/confirm`, null, {
    params: { orderStatus, paymentStatus, note: note || undefined },
  });
};

const confirmPayment = async (paymentId) => {
  await axiosClient.post(`/api/payment/${paymentId}/confirm-manual`);
};

export {
  getOrders,
  getOrder,
  createOrderFromCart,
  createDirectOrder,
  reorder,
  cancelOrder,
  initiatePayment,
  searchOrders,
  getAnyOrder,
  updateOrderStatus,
  confirmPayment,
};
