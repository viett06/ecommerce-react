import { useEffect, useState } from "react";
import { useLocation, useParams, useSearchParams } from "react-router-dom";
import { getErrorMessage } from "@/apis/errors.js";
import { cancelOrder, getOrder, initiatePayment, reorder } from "@/apis/ordersService.js";
import { formatDate, formatPrice } from "@/utils/format.js";
import {
  ORDER_STATUSES,
  PAYMENT_STATUSES,
  getPaymentMethodLabel,
  isOnlinePayment,
} from "@/utils/orderOptions.js";
import Button from "@components/Button/Button.jsx";
import FormField from "@components/FormField/FormField.jsx";
import MainLayout from "@components/Layout/Layout.jsx";
import Message from "@components/Message/Message.jsx";
import PageTitle from "@components/PageTitle/PageTitle.jsx";
import useOrderPlaced from "@components/hooks/useOrderPlaced.js";
import useSubmit from "@components/hooks/useSubmit.js";
import Notice from "./Notice.jsx";
import styles from "./styles.module.scss";

// Cổng thanh toán báo cho backend và đưa khách về đây gần như cùng lúc, nên có thể phải chờ một chút
const RETRY_DELAY = 3000;
const MAX_RETRIES = 10;

// Backend thêm ?payment_status=... khi khách quay về từ VNPay hoặc MoMo. URL có thể đã cũ,
// nên phải xem cả trạng thái thật của đơn
const getPaymentNotice = (returnedStatus, order) => {
  const isCancelled = order.status === "CANCELLED";
  const isUnpaid = order.paymentResponse.status === "PENDING";

  if (returnedStatus === "completed") {
    if (isCancelled) {
      return {
        type: "error",
        text: "This order was already cancelled when your payment arrived. Please contact the shop for a refund.",
      };
    }
    return isUnpaid
      ? { type: "info", text: "Thank you! We are waiting for the payment provider to confirm your payment." }
      : { type: "success", text: "Payment received. Thank you!" };
  }
  if (returnedStatus === "failed" && (isCancelled || isUnpaid)) {
    return {
      type: "error",
      text: isCancelled
        ? "The payment did not go through, so this order was cancelled. You can order again."
        : "The payment did not go through.",
    };
  }
  if (returnedStatus === "pending" && isUnpaid && !isCancelled) {
    return { type: "info", text: "Your payment is being reviewed by the payment provider." };
  }
  return null;
};

function OrderDetail() {
  const { orderId } = useParams();
  // key: đặt lại đơn cũ sẽ mở đơn mới ngay trên trang này
  return <OrderLoader key={orderId} orderId={Number(orderId)} />;
}

function OrderLoader({ orderId }) {
  const [searchParams] = useSearchParams();
  const returnedStatus = searchParams.get("payment_status");
  const [order, setOrder] = useState(undefined);
  const [error, setError] = useState(null);
  const [retries, setRetries] = useState(0);

  useEffect(() => {
    let isActive = true;
    getOrder(orderId)
      .then((data) => isActive && setOrder(data))
      .catch((error) => isActive && setError(error));
    return () => {
      isActive = false;
    };
  }, [orderId, retries]);

  const isWaitingForResult =
    (returnedStatus === "completed" || returnedStatus === "failed") &&
    order?.status === "PENDING" &&
    order.paymentResponse.status === "PENDING";
  useEffect(() => {
    if (!isWaitingForResult || retries >= MAX_RETRIES) return undefined;
    const timer = setTimeout(() => setRetries(retries + 1), RETRY_DELAY);
    return () => clearTimeout(timer);
  }, [isWaitingForResult, retries]);

  if (order) {
    return (
      <OrderContent
        order={order}
        returnedStatus={returnedStatus}
        onChanged={async () => setOrder(await getOrder(orderId))}
      />
    );
  }
  if (error) {
    return <Message title="Cannot load this order" description={getErrorMessage(error)} />;
  }
  if (order === undefined) return <Message title="Loading your order..." />;
  return (
    <Message title="Order not found" description="It may belong to another account.">
      <Button content="My orders" to="/orders" />
    </Message>
  );
}

function OrderContent({ order, returnedStatus, onChanged }) {
  const { container, details, list, row, muted, actions, qr, cancelBox, subtitle, timeline } =
    styles;
  const location = useLocation();
  const onOrderPlaced = useOrderPlaced();
  const { run, isSubmitting, errorMessage } = useSubmit();
  const [isCancelling, setIsCancelling] = useState(false);

  const { orderId, status, paymentResponse: payment, items, history } = order;
  const notice = getPaymentNotice(returnedStatus, order);
  const isPending = status === "PENDING";
  const isUnpaid = isPending && payment.status === "PENDING";
  // Cổng đã nhận tiền hoặc đang kiểm tra thì không mời khách trả thêm lần nữa, cũng không cho hủy
  const canChange =
    isUnpaid && returnedStatus !== "completed" && returnedStatus !== "pending";
  const canPayOnline = canChange && isOnlinePayment(payment.paymentMethod);

  const handlePay = () =>
    run(async () => {
      const { url } = await initiatePayment(orderId);
      window.location.assign(url);
    });

  const handleReorder = () =>
    run(async () => onOrderPlaced(await reorder(orderId, payment.paymentMethod)));

  const handleCancel = (event) => {
    event.preventDefault();
    const reason = new FormData(event.target).get("reason").trim();
    run(async () => {
      await cancelOrder(orderId, reason);
      setIsCancelling(false);
      await onChanged();
    });
  };

  return (
    <MainLayout>
      <PageTitle>Order {order.orderNumber}</PageTitle>
      {notice && <Notice type={notice.type}>{notice.text}</Notice>}
      {location.state?.placed && isPending && (
        <Notice type="success">Your order has been placed. Thank you!</Notice>
      )}
      {errorMessage && <Notice type="error">{errorMessage}</Notice>}

      <div className={container}>
        <div>
          <ul className={list}>
            {items.map((item) => (
              <li key={item.id} className={row}>
                <span>
                  {item.productName} × {item.quantity}
                </span>
                <span>{formatPrice(item.totalPrice)}</span>
              </li>
            ))}
          </ul>
          <div className={row}>
            <span>Total</span>
            <strong>{formatPrice(order.totalAmount)}</strong>
          </div>

          <div className={actions}>
            {canPayOnline && (
              <Button
                content={`Pay with ${getPaymentMethodLabel(payment.paymentMethod)}`}
                disabled={isSubmitting}
                onClick={handlePay}
              />
            )}
            <Button
              content="Order again"
              isPrimary={false}
              disabled={isSubmitting}
              onClick={handleReorder}
            />
            {canChange && !isCancelling && (
              <Button
                content="Cancel order"
                isPrimary={false}
                disabled={isSubmitting}
                onClick={() => setIsCancelling(true)}
              />
            )}
          </div>
          {canPayOnline && (
            <p className={muted}>
              Please pay within 15 minutes of placing the order, otherwise it will be
              cancelled automatically.
            </p>
          )}

          {canChange && isCancelling && (
            <form className={cancelBox} onSubmit={handleCancel}>
              <FormField label="Why are you cancelling? (optional)" name="reason" />
              <div className={actions}>
                <Button content="Confirm cancel" type="submit" disabled={isSubmitting} />
                <Button
                  content="Keep order"
                  isPrimary={false}
                  disabled={isSubmitting}
                  onClick={() => setIsCancelling(false)}
                />
              </div>
            </form>
          )}

          <h2 className={subtitle}>Order history</h2>
          <ol className={timeline}>
            {history.map(({ id, newStatus, notes, createdAt }) => (
              <li key={id}>
                <strong>{ORDER_STATUSES[newStatus] ?? newStatus}</strong>
                <span>{formatDate(createdAt)}</span>
                {notes && <p>{notes}</p>}
              </li>
            ))}
          </ol>
        </div>

        <aside>
          <dl className={details}>
            <dt>Status</dt>
            <dd>{ORDER_STATUSES[status] ?? status}</dd>
            <dt>Placed at</dt>
            <dd>{formatDate(order.createdAt)}</dd>
            <dt>Ship to</dt>
            <dd>{order.shippingAddress}</dd>
            <dt>Payment</dt>
            <dd>
              {getPaymentMethodLabel(payment.paymentMethod)} ·{" "}
              {PAYMENT_STATUSES[payment.status] ?? payment.status}
            </dd>
            <dt>Order ID / Payment ID</dt>
            <dd>
              {orderId} / {payment.id}
            </dd>
          </dl>
          {isUnpaid && payment.paymentMethod === "BANK_TRANSFER" && payment.url && (
            <figure className={qr}>
              <img src={payment.url} alt="VietQR code for this order" />
              <figcaption>
                Scan with your banking app. Keep the transfer note {order.orderNumber} so we
                can find your payment.
              </figcaption>
            </figure>
          )}
        </aside>
      </div>
    </MainLayout>
  );
}

export default OrderDetail;
