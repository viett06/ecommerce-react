import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getOrders } from "@/apis/ordersService.js";
import Icon from "@components/Icon/Icon.jsx";
import styles from "./styles.module.scss";

// Backend trả tối đa 100 đơn một lần, mới nhất trước, nên đủ để đếm các đơn chưa giao xong
const ORDER_COUNT = 100;

const STATS = [
  { icon: "box", label: "Tổng đơn hàng", count: ({ totalElements }) => totalElements },
  {
    icon: "clock",
    label: "Đang chuẩn bị",
    count: ({ content }) =>
      content.filter(({ status }) => ["PENDING", "PROCESSING_FINISH"].includes(status)).length,
  },
  {
    icon: "truck",
    label: "Đang giao",
    count: ({ content }) => content.filter(({ status }) => status === "SHIPPED").length,
  },
];

function OrderStats() {
  const { stats, stat } = styles;
  const [orders, setOrders] = useState(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isActive = true;
    getOrders({ page: 0, size: ORDER_COUNT })
      .then((data) => isActive && setOrders(data))
      .catch(() => isActive && setHasError(true));
    return () => {
      isActive = false;
    };
  }, []);

  // Phần này chỉ để xem nhanh, không tải được thì ẩn đi
  if (hasError) return null;
  return (
    <ul className={stats}>
      {STATS.map(({ icon, label, count }) => (
        <li key={label}>
          <Link to="/orders" className={stat}>
            <Icon name={icon} size={24} strokeWidth={1.5} />
            <span>
              <strong>{orders ? count(orders) : "–"}</strong>
              {label}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default OrderStats;
