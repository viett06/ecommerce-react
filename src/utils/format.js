const priceFormat = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
});
const dateFormat = new Intl.DateTimeFormat("vi-VN", {
  dateStyle: "short",
  timeStyle: "short",
});

const formatPrice = (price) => priceFormat.format(price);
const formatDate = (date) => (date ? dateFormat.format(new Date(date)) : "");

export { formatPrice, formatDate };
