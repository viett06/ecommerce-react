import classNames from "classnames";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getErrorMessage } from "@/apis/errors.js";
import { formatDate, formatPrice } from "@/utils/format.js";
import { ORDER_STATUSES, PAYMENT_STATUSES } from "@/utils/orderOptions.js";
import Message from "@components/Message/Message.jsx";
import Pagination from "@components/Pagination/Pagination.jsx";
import styles from "./styles.module.scss";

const PAGE_SIZE = 10;

// Đổi trang hay bộ lọc thì nơi gọi phải đổi key để tải lại từ đầu.
// basePath: địa chỉ trang chi tiết, empty: hiện khi không có đơn nào
function OrderList({ fetchOrders, page, status, keyword, basePath, empty, onPageChange }) {
  const { list, orderRow, adminRow, orderNumber } = styles;
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isActive = true;
    fetchOrders({ page: page - 1, size: PAGE_SIZE, status, keyword })
      .then((data) => isActive && setResult(data))
      .catch((error) => isActive && setError(error));
    return () => {
      isActive = false;
    };
  }, [fetchOrders, page, status, keyword]);

  if (error) {
    return <Message title="Không tải được đơn hàng" description={getErrorMessage(error)} />;
  }
  if (!result) return <Message title="Đang tải đơn hàng..." />;
  if (result.totalElements === 0) return empty;

  return (
    <>
      <ul className={list}>
        {result.content.map((order) => (
          <li key={order.orderId}>
            <Link
              to={`${basePath}/${order.orderId}`}
              className={classNames(orderRow, { [adminRow]: order.customer })}
            >
              <span className={orderNumber}>{order.orderNumber}</span>
              {order.customer && <span>{order.customer.username}</span>}
              <span>{formatDate(order.createdAt)}</span>
              <span>{ORDER_STATUSES[order.status] ?? order.status}</span>
              {order.customer && (
                <span>{PAYMENT_STATUSES[order.paymentResponse.status]}</span>
              )}
              <span>{formatPrice(order.totalAmount)}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Pagination page={page} totalPages={result.totalPages} onChange={onPageChange} />
    </>
  );
}

export default OrderList;
