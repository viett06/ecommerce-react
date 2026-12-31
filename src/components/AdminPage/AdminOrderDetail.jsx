import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getErrorMessage } from "@/apis/errors.js";
import { confirmPayment, getAnyOrder, updateOrderStatus } from "@/apis/ordersService.js";
import { updateShipment } from "@/apis/shippingService.js";
import { useToast } from "@/contexts/ToastContext.js";
import { NEXT_ORDER_STATUSES, ORDER_STATUSES, isOnlinePayment } from "@/utils/orderOptions.js";
import Button from "@components/Button/Button.jsx";
import Message from "@components/Message/Message.jsx";
import Notice from "@components/OrdersPage/Notice.jsx";
import OrderView from "@components/OrdersPage/OrderView.jsx";
import useSubmit from "@components/hooks/useSubmit.js";
import AdminLayout from "./AdminLayout.jsx";
import OrderStatusForm from "./OrderStatusForm.jsx";
import ShipmentForm from "./ShipmentForm.jsx";
import styles from "./styles.module.scss";

function AdminOrderDetail() {
  const { orderId } = useParams();
  return <OrderLoader key={orderId} orderId={Number(orderId)} />;
}

function OrderLoader({ orderId }) {
  const showToast = useToast();
  const { run, isSubmitting, errorMessage } = useSubmit();
  // undefined: đang tải, null: không có đơn này
  const [order, setOrder] = useState(undefined);
  const [loadError, setLoadError] = useState(null);
  const load = useCallback(
    () => getAnyOrder(orderId).then(setOrder).catch(setLoadError),
    [orderId]
  );

  useEffect(() => {
    load();
  }, [load]);

  // Lỗi hiện ở trang chứ không ở form: khách vừa hủy đơn thì tải lại xong form không còn nữa
  const change = (action, successMessage) =>
    run(async () => {
      try {
        await action();
        showToast(successMessage);
      } finally {
        await load();
      }
    });

  if (loadError) {
    return (
      <Message title="Không tải được đơn hàng" description={getErrorMessage(loadError)} />
    );
  }
  if (order === undefined) return <Message title="Đang tải đơn hàng..." />;
  if (order === null) {
    return (
      <Message title="Không tìm thấy đơn hàng">
        <Button content="Tất cả đơn hàng" to="/admin/orders" />
      </Message>
    );
  }

  const { orderNumber, status, paymentResponse: payment } = order;
  // COD và chuyển khoản: admin xác nhận sau khi nhận được tiền. VNPay, MoMo tự báo về backend
  const canConfirmPayment =
    payment.status === "PENDING" && !isOnlinePayment(payment.paymentMethod);

  return (
    <AdminLayout title={`Đơn hàng ${orderNumber}`}>
      <OrderView order={order}>
        <div className={styles.orderActions}>
          {errorMessage && <Notice type="error">{errorMessage}</Notice>}
          {canConfirmPayment && (
            <Button
              content="Đánh dấu đã thanh toán"
              isPrimary={false}
              disabled={isSubmitting}
              onClick={() => change(() => confirmPayment(payment.id), "Đã xác nhận thanh toán")}
            />
          )}
          {NEXT_ORDER_STATUSES[status] && (
            <ShipmentForm
              shipment={order.shipmentResponse}
              isSubmitting={isSubmitting}
              onSubmit={(shipment) =>
                change(() => updateShipment(orderId, shipment), "Đã lưu thông tin giao hàng")
              }
            />
          )}
          {/* key: đơn sang bước mới thì làm lại form. Nếu không, trình duyệt giữ lựa chọn còn
              sót lại là "Đã hủy" và admin dễ hủy nhầm đơn */}
          <OrderStatusForm
            key={status}
            order={order}
            isSubmitting={isSubmitting}
            onSubmit={(changes) =>
              change(
                () => updateOrderStatus(orderId, changes),
                `Đơn đã chuyển sang "${ORDER_STATUSES[changes.orderStatus]}"`
              )
            }
          />
        </div>
      </OrderView>
    </AdminLayout>
  );
}

export default AdminOrderDetail;
