// Các giá trị này phải khớp với enum của backend
const PAYMENT_METHODS = [
  { value: "COD", label: "Thanh toán khi nhận hàng", description: "Trả tiền khi nhận được hàng" },
  { value: "BANK_TRANSFER", label: "Chuyển khoản ngân hàng", description: "Quét mã VietQR bằng ứng dụng ngân hàng" },
  { value: "VNPAY", label: "VNPay", description: "Bạn sẽ được chuyển sang trang VNPay" },
  { value: "MOMO", label: "MoMo", description: "Bạn sẽ được chuyển sang trang MoMo" },
];

const SHIPPING_METHODS = {
  STANDARD: "Giao tiêu chuẩn",
  EXPRESS: "Giao nhanh",
};

const ORDER_STATUSES = {
  PENDING: "Chờ xác nhận",
  PROCESSING_FINISH: "Đã xác nhận",
  SHIPPED: "Đang giao",
  DELIVERED: "Đã giao",
  CANCELLED: "Đã hủy",
  FAIL: "Thất bại",
};

// Các bước admin được chuyển tới. Đơn đã giao hoặc đã hủy thì không đổi được nữa
const NEXT_ORDER_STATUSES = {
  PENDING: ["PROCESSING_FINISH", "CANCELLED"],
  PROCESSING_FINISH: ["SHIPPED", "CANCELLED"],
  SHIPPED: ["DELIVERED", "CANCELLED"],
};

const PAYMENT_STATUSES = {
  PENDING: "Chưa thanh toán",
  COMPLETED: "Đã thanh toán",
  FAILED: "Thanh toán lỗi",
  REFUNDED: "Đã hoàn tiền",
  CANCELED: "Đã hủy",
};

// Trả qua cổng thanh toán, phải chuyển khách sang trang khác
const isOnlinePayment = (method) => method === "VNPAY" || method === "MOMO";

const getPaymentMethodLabel = (method) =>
  PAYMENT_METHODS.find(({ value }) => value === method)?.label ?? method;

export {
  PAYMENT_METHODS,
  SHIPPING_METHODS,
  ORDER_STATUSES,
  NEXT_ORDER_STATUSES,
  PAYMENT_STATUSES,
  isOnlinePayment,
  getPaymentMethodLabel,
};
