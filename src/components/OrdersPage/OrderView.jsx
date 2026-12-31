import { formatDate, formatDay, formatPrice } from "@/utils/format.js";
import {
  ORDER_STATUSES,
  PAYMENT_STATUSES,
  SHIPPING_METHODS,
  getPaymentMethodLabel,
} from "@/utils/orderOptions.js";
import styles from "./styles.module.scss";

// Nội dung một đơn. children: các nút thao tác, sidebar: phần thêm dưới khung thông tin
function OrderView({ order, children, sidebar }) {
  const { container, details, list, row, amounts, subtitle, timeline } = styles;
  const {
    status,
    paymentResponse: payment,
    shipmentResponse: shipment,
    items,
    history,
    customer,
  } = order;
  const tracking = [shipment.carrier, shipment.trackingNumber].filter(Boolean).join(" · ");
  const isOnTheWay = !["DELIVERED", "CANCELLED", "FAIL"].includes(status);

  return (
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
        <div className={amounts}>
          <div className={row}>
            <span>Tiền hàng</span>
            <span>{formatPrice(order.subtotal)}</span>
          </div>
          <div className={row}>
            <span>Phí giao hàng</span>
            <span>
              {shipment.shippingCost > 0 ? formatPrice(shipment.shippingCost) : "Miễn phí"}
            </span>
          </div>
          <div className={row}>
            <span>Tổng cộng</span>
            <strong>{formatPrice(order.totalAmount)}</strong>
          </div>
        </div>

        {children}

        <h2 className={subtitle}>Lịch sử đơn hàng</h2>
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
          <dt>Trạng thái</dt>
          <dd>{ORDER_STATUSES[status] ?? status}</dd>
          <dt>Ngày đặt</dt>
          <dd>{formatDate(order.createdAt)}</dd>
          {customer && (
            <>
              <dt>Khách hàng</dt>
              <dd>
                {[customer.username, customer.email, customer.phoneNumber]
                  .filter(Boolean)
                  .join(" · ")}
              </dd>
            </>
          )}
          <dt>Giao đến</dt>
          <dd>
            {/* Đơn cũ đã ghép sẵn tên và số điện thoại vào địa chỉ */}
            {shipment.recipientName && (
              <>
                {shipment.recipientName} · {shipment.recipientPhone}
                <br />
              </>
            )}
            {order.shippingAddress}
          </dd>
          <dt>Cách giao</dt>
          <dd>{SHIPPING_METHODS[shipment.shippingMethod] ?? shipment.shippingMethod}</dd>
          {tracking && (
            <>
              <dt>Mã vận đơn</dt>
              <dd>{tracking}</dd>
            </>
          )}
          {isOnTheWay && shipment.estimatedDelivery && (
            <>
              <dt>Dự kiến giao</dt>
              <dd>{formatDay(shipment.estimatedDelivery)}</dd>
            </>
          )}
          {shipment.actualDelivery && (
            <>
              <dt>Ngày giao</dt>
              <dd>{formatDay(shipment.actualDelivery)}</dd>
            </>
          )}
          {order.billingAddress && (
            <>
              <dt>Địa chỉ hóa đơn</dt>
              <dd>{order.billingAddress}</dd>
            </>
          )}
          {order.notes && (
            <>
              <dt>Ghi chú</dt>
              <dd>{order.notes}</dd>
            </>
          )}
          <dt>Thanh toán</dt>
          <dd>
            {getPaymentMethodLabel(payment.paymentMethod)} ·{" "}
            {PAYMENT_STATUSES[payment.status] ?? payment.status}
          </dd>
        </dl>
        {sidebar}
      </aside>
    </div>
  );
}

export default OrderView;
