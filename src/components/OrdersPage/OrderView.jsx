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
            <span>Subtotal</span>
            <span>{formatPrice(order.subtotal)}</span>
          </div>
          <div className={row}>
            <span>Shipping</span>
            <span>
              {shipment.shippingCost > 0 ? formatPrice(shipment.shippingCost) : "Free"}
            </span>
          </div>
          <div className={row}>
            <span>Total</span>
            <strong>{formatPrice(order.totalAmount)}</strong>
          </div>
        </div>

        {children}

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
          {customer && (
            <>
              <dt>Customer</dt>
              <dd>
                {[customer.username, customer.email, customer.phoneNumber]
                  .filter(Boolean)
                  .join(" · ")}
              </dd>
            </>
          )}
          <dt>Ship to</dt>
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
          <dt>Shipping</dt>
          <dd>{SHIPPING_METHODS[shipment.shippingMethod] ?? shipment.shippingMethod}</dd>
          {tracking && (
            <>
              <dt>Tracking number</dt>
              <dd>{tracking}</dd>
            </>
          )}
          {isOnTheWay && shipment.estimatedDelivery && (
            <>
              <dt>Expected by</dt>
              <dd>{formatDay(shipment.estimatedDelivery)}</dd>
            </>
          )}
          {shipment.actualDelivery && (
            <>
              <dt>Delivered on</dt>
              <dd>{formatDay(shipment.actualDelivery)}</dd>
            </>
          )}
          {order.billingAddress && (
            <>
              <dt>Bill to</dt>
              <dd>{order.billingAddress}</dd>
            </>
          )}
          {order.notes && (
            <>
              <dt>Notes</dt>
              <dd>{order.notes}</dd>
            </>
          )}
          <dt>Payment</dt>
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
