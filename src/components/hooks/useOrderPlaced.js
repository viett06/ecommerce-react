import { useNavigate } from "react-router-dom";
import { isOnlinePayment } from "@/utils/orderOptions.js";

// Dùng chung cho đặt hàng và đặt lại: mở trang đơn hàng, rồi sang cổng thanh toán nếu cần
const useOrderPlaced = () => {
  const navigate = useNavigate();

  return async (order) => {
    // Mở trang đơn hàng trước, để khách bấm Back từ cổng thanh toán thì về đây chứ không về checkout
    await navigate(`/orders/${order.orderId}`, { state: { placed: true } });

    const { paymentMethod, url } = order.paymentResponse;
    if (isOnlinePayment(paymentMethod) && url) window.location.assign(url);
  };
};

export default useOrderPlaced;
