import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getErrorMessage } from "@/apis/errors.js";
import { getOrders } from "@/apis/ordersService.js";
import { formatDate, formatPrice } from "@/utils/format.js";
import { ORDER_STATUSES } from "@/utils/orderOptions.js";
import Button from "@components/Button/Button.jsx";
import MainLayout from "@components/Layout/Layout.jsx";
import Message from "@components/Message/Message.jsx";
import PageTitle from "@components/PageTitle/PageTitle.jsx";
import Pagination from "@components/Pagination/Pagination.jsx";
import Notice from "./Notice.jsx";
import styles from "./styles.module.scss";

const PAGE_SIZE = 10;

function OrdersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number.parseInt(searchParams.get("page"), 10) || 1);

  return (
    <MainLayout>
      <PageTitle>My orders</PageTitle>
      {/* Backend chuyển về đây khi không xác minh được kết quả của cổng thanh toán */}
      {searchParams.get("payment_status") === "invalid" && (
        <Notice type="error">
          We couldn&apos;t verify the payment result. If you were charged, please contact
          the shop.
        </Notice>
      )}
      {/* key: sang trang khác thì tải lại từ đầu */}
      <OrderList
        key={page}
        page={page}
        onPageChange={(nextPage) => setSearchParams({ page: String(nextPage) })}
      />
    </MainLayout>
  );
}

function OrderList({ page, onPageChange }) {
  const { list, orderRow, orderNumber } = styles;
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isActive = true;
    getOrders({ page: page - 1, size: PAGE_SIZE })
      .then((data) => isActive && setResult(data))
      .catch((error) => isActive && setError(error));
    return () => {
      isActive = false;
    };
  }, [page]);

  if (error) {
    return <Message title="Cannot load your orders" description={getErrorMessage(error)} />;
  }
  if (!result) return <Message title="Loading your orders..." />;
  if (result.totalElements === 0) {
    return (
      <Message title="No orders yet" description="Orders you place will appear here.">
        <Button content="Go to Shop" to="/shop" />
      </Message>
    );
  }

  return (
    <>
      <ul className={list}>
        {result.content.map((order) => (
          <li key={order.orderId}>
            <Link to={`/orders/${order.orderId}`} className={orderRow}>
              <span className={orderNumber}>{order.orderNumber}</span>
              <span>{formatDate(order.createdAt)}</span>
              <span>{ORDER_STATUSES[order.status] ?? order.status}</span>
              <span>{formatPrice(order.totalAmount)}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Pagination page={page} totalPages={result.totalPages} onChange={onPageChange} />
    </>
  );
}

export default OrdersPage;
