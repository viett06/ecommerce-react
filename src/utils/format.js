const priceFormat = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
});
const dateFormat = new Intl.DateTimeFormat("vi-VN", {
  dateStyle: "short",
  timeStyle: "short",
});
// Bỏ giờ phút, năm đủ 4 số: 31/12/2026
const dateOnlyFormat = new Intl.DateTimeFormat("vi-VN", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

// Ngày không có giờ ("2026-12-30") được hiểu là giờ UTC, nên cũng phải in theo UTC
const dayFormat = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeZone: "UTC" });

const formatPrice = (price) => priceFormat.format(price);
const formatDate = (date) => (date ? dateFormat.format(new Date(date)) : "");
const formatDateOnly = (date) => (date ? dateOnlyFormat.format(new Date(date)) : "");

const formatDay = (day) => (day ? dayFormat.format(new Date(day)) : "");

export { formatPrice, formatDate, formatDateOnly, formatDay };
