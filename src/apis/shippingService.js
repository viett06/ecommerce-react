import axiosClient from "./axiosClient.js";

// Các cách giao và phí của đơn có tiền hàng là subtotal:
// [{ method, fee, minDays, maxDays, freeFrom }]
const getShippingOptions = async (subtotal) => {
  const res = await axiosClient.get("/api/v1/shipping/options", {
    params: { subtotal },
    skipAuth: true,
  });
  return res.data.data;
};

// Chỉ dành cho admin. Trường nào null thì được xóa
const updateShipment = async (orderId, { carrier, trackingNumber, estimatedDelivery }) => {
  await axiosClient.put(`/api/v1/admin/orders/${orderId}/shipment`, {
    carrier,
    trackingNumber,
    estimatedDelivery,
  });
};

export { getShippingOptions, updateShipment };
