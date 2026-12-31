import { useEffect, useState } from "react";
import { useLocation, useParams, useSearchParams } from "react-router-dom";
import { getErrorMessage } from "@/apis/errors.js";
import { cancelOrder, getOrder, initiatePayment, reorder } from "@/apis/ordersService.js";
import { getPaymentMethodLabel, isOnlinePayment } from "@/utils/orderOptions.js";
import Button from "@components/Button/Button.jsx";
import FormField from "@components/FormField/FormField.jsx";
import MainLayout from "@components/Layout/Layout.jsx";
import Message from "@components/Message/Message.jsx";
import PageTitle from "@components/PageTitle/PageTitle.jsx";
import useOrderPlaced from "@components/hooks/useOrderPlaced.js";
import useSubmit from "@components/hooks/useSubmit.js";
import Notice from "./Notice.jsx";
import OrderView from "./OrderView.jsx";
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
        text: "Đơn đã bị hủy trước khi tiền của bạn đến. Vui lòng liên hệ cửa hàng để được hoàn tiền.",
      };
    }
    return isUnpaid
      ? { type: "info", text: "Cảm ơn bạn! Chúng tôi đang chờ cổng thanh toán xác nhận." }
      : { type: "success", text: "Đã nhận được thanh toán. Cảm ơn bạn!" };
  }
  if (returnedStatus === "failed" && (isCancelled || isUnpaid)) {
    return {
      type: "error",
      text: isCancelled
        ? "Thanh toán không thành công nên đơn đã bị hủy. Bạn có thể đặt lại."
        : "Thanh toán không thành công.",
    };
  }
  if (returnedStatus === "pending" && isUnpaid && !isCancelled) {
    return { type: "info", text: "Cổng thanh toán đang kiểm tra khoản thanh toán của bạn." };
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
    return <Message title="Không tải được đơn hàng" description={getErrorMessage(error)} />;
  }
  if (order === undefined) return <Message title="Đang tải đơn hàng..." />;
  return (
    <Message title="Không tìm thấy đơn hàng" description="Có thể đơn này thuộc tài khoản khác.">
      <Button content="Đơn hàng của tôi" to="/orders" />
    </Message>
  );
}

function OrderContent({ order, returnedStatus, onChanged }) {
  const { muted, actions, qr, cancelBox } = styles;
  const location = useLocation();
  const onOrderPlaced = useOrderPlaced();
  const { run, isSubmitting, errorMessage } = useSubmit();
  const [isCancelling, setIsCancelling] = useState(false);

  const { orderId, status, paymentResponse: payment } = order;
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

  const qrCode = isUnpaid && payment.paymentMethod === "BANK_TRANSFER" && payment.url && (
    <figure className={qr}>
      <img src={payment.url} alt="Mã VietQR của đơn hàng này" />
      <figcaption>
        Quét bằng ứng dụng ngân hàng. Giữ nguyên nội dung chuyển khoản {order.orderNumber}{" "}
        để cửa hàng nhận ra khoản tiền của bạn.
      </figcaption>
    </figure>
  );

  return (
    <MainLayout>
      <PageTitle>Đơn hàng {order.orderNumber}</PageTitle>
      {notice && <Notice type={notice.type}>{notice.text}</Notice>}
      {location.state?.placed && isPending && (
        <Notice type="success">Đặt hàng thành công. Cảm ơn bạn!</Notice>
      )}
      {errorMessage && <Notice type="error">{errorMessage}</Notice>}

      <OrderView order={order} sidebar={qrCode}>
        <div className={actions}>
          {canPayOnline && (
            <Button
              content={`Thanh toán bằng ${getPaymentMethodLabel(payment.paymentMethod)}`}
              disabled={isSubmitting}
              onClick={handlePay}
            />
          )}
          <Button
            content="Đặt lại"
            isPrimary={false}
            disabled={isSubmitting}
            onClick={handleReorder}
          />
          {canChange && !isCancelling && (
            <Button
              content="Hủy đơn"
              isPrimary={false}
              disabled={isSubmitting}
              onClick={() => setIsCancelling(true)}
            />
          )}
        </div>
        {canPayOnline && (
          <p className={muted}>
            Vui lòng thanh toán trong 15 phút kể từ lúc đặt, quá thời gian này đơn sẽ tự
            động bị hủy.
          </p>
        )}

        {canChange && isCancelling && (
          <form className={cancelBox} onSubmit={handleCancel}>
            <FormField label="Lý do hủy đơn (không bắt buộc)" name="reason" />
            <div className={actions}>
              <Button content="Xác nhận hủy" type="submit" disabled={isSubmitting} />
              <Button
                content="Giữ đơn"
                isPrimary={false}
                disabled={isSubmitting}
                onClick={() => setIsCancelling(false)}
              />
            </div>
          </form>
        )}
      </OrderView>
    </MainLayout>
  );
}

export default OrderDetail;
