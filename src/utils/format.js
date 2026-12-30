const priceFormat = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
});
const dateFormat = new Intl.DateTimeFormat("vi-VN", {
  dateStyle: "short",
  timeStyle: "short",
});

// Ngày không có giờ ("2026-12-30") được hiểu là giờ UTC, nên cũng phải in theo UTC
const dayFormat = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeZone: "UTC" });

const formatPrice = (price) => priceFormat.format(price);
const formatDate = (date) => (date ? dateFormat.format(new Date(date)) : "");

const formatDay = (day) => (day ? dayFormat.format(new Date(day)) : "");

export { formatPrice, formatDate, formatDay };
