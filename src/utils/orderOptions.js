// Các giá trị này phải khớp với enum của backend
const PAYMENT_METHODS = [
  { value: "COD", label: "Cash on delivery", description: "Pay when you receive the order" },
  { value: "BANK_TRANSFER", label: "Bank transfer", description: "Scan a VietQR code with your banking app" },
  { value: "VNPAY", label: "VNPay", description: "You will be redirected to VNPay" },
  { value: "MOMO", label: "MoMo", description: "You will be redirected to MoMo" },
];

const SHIPPING_METHODS = {
  STANDARD: "Standard delivery",
  EXPRESS: "Express delivery",
};

const ORDER_STATUSES = {
  PENDING: "Pending",
  PROCESSING_FINISH: "Confirmed",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
  FAIL: "Failed",
};

// Các bước admin được chuyển tới. Đơn đã giao hoặc đã hủy thì không đổi được nữa
const NEXT_ORDER_STATUSES = {
  PENDING: ["PROCESSING_FINISH", "CANCELLED"],
  PROCESSING_FINISH: ["SHIPPED", "CANCELLED"],
  SHIPPED: ["DELIVERED", "CANCELLED"],
};

const PAYMENT_STATUSES = {
  PENDING: "Unpaid",
  COMPLETED: "Paid",
  FAILED: "Failed",
  REFUNDED: "Refunded",
  CANCELED: "Cancelled",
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
