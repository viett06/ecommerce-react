// Các giá trị này phải khớp với enum của backend
const PAYMENT_METHODS = [
  { value: "COD", label: "Cash on delivery", description: "Pay when you receive the order" },
  { value: "BANK_TRANSFER", label: "Bank transfer", description: "Scan a VietQR code with your banking app" },
  { value: "VNPAY", label: "VNPay", description: "You will be redirected to VNPay" },
  { value: "MOMO", label: "MoMo", description: "You will be redirected to MoMo" },
];

const ORDER_STATUSES = {
  PENDING: "Pending",
  PROCESSING_FINISH: "Confirmed",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
  FAIL: "Failed",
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
  ORDER_STATUSES,
  PAYMENT_STATUSES,
  isOnlinePayment,
  getPaymentMethodLabel,
};
