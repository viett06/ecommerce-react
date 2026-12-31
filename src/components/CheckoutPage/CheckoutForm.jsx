import { useState } from "react";
import { getErrorMessage } from "@/apis/errors.js";
import { formatPrice } from "@/utils/format.js";
import Button from "@components/Button/Button.jsx";
import FormField from "@components/FormField/FormField.jsx";
import MainLayout from "@components/Layout/Layout.jsx";
import PageTitle from "@components/PageTitle/PageTitle.jsx";
import useOrderPlaced from "@components/hooks/useOrderPlaced.js";
import useShippingOptions from "@components/hooks/useShippingOptions.js";
import useSubmit from "@components/hooks/useSubmit.js";
import PaymentMethods from "./PaymentMethods.jsx";
import ShippingMethods from "./ShippingMethods.jsx";
import styles from "./styles.module.scss";

// subtotal: tiền hàng, phí giao được cộng thêm ở đây
function CheckoutForm({ profile, items, subtotal, onPlaceOrder }) {
  const { container, form, columns, summary, list, row, errors, shippingError } =
    styles;
  const { run, isSubmitting, error, errorMessage } = useSubmit();
  const onOrderPlaced = useOrderPlaced();
  const shipping = useShippingOptions(subtotal);
  const [shippingMethod, setShippingMethod] = useState("STANDARD");
  const shippingFee = shipping.options?.find(({ method }) => method === shippingMethod)?.fee;

  const handleSubmit = (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.target));
    run(async () => {
      const order = await onPlaceOrder({
        recipientName: values.fullName.trim(),
        recipientPhone: values.phoneNumber.trim(),
        shippingAddress: values.address.trim(),
        shippingMethod,
        billingAddress: values.billingAddress.trim() || null,
        notes: values.notes.trim() || null,
        paymentMethod: values.paymentMethod,
      });
      await onOrderPlaced(order);
    });
  };

  // Mất kết nối giữa chừng thì không biết đơn đã được tạo hay chưa
  const message =
    error && !error.response
      ? "Mất kết nối nên chưa rõ đơn đã được tạo hay chưa. Bạn hãy xem mục Đơn hàng của tôi hoặc liên hệ cửa hàng trước khi đặt lại."
      : errorMessage;

  return (
    <MainLayout>
      <PageTitle>Đặt hàng</PageTitle>
      <form className={container} onSubmit={handleSubmit}>
        <div className={form}>
          <div className={columns}>
            <FormField
              label="Tên người nhận"
              name="fullName"
              autoComplete="name"
              maxLength={100}
              defaultValue={profile?.fullName ?? ""}
              pattern=".*\S.*"
              required
            />
            <FormField
              label="Số điện thoại"
              name="phoneNumber"
              type="tel"
              autoComplete="tel"
              defaultValue={profile?.phoneNumber ?? ""}
              pattern="[+]?[0-9 .\-]{8,20}"
              title="Số điện thoại, ví dụ 0912345678"
              required
            />
          </div>
          <FormField
            label="Địa chỉ giao hàng"
            name="address"
            autoComplete="street-address"
            defaultValue={profile?.address ?? ""}
            pattern=".*\S.*"
            required
          />
          <FormField label="Địa chỉ hóa đơn (nếu khác)" name="billingAddress" />
          <FormField label="Ghi chú (không bắt buộc)" name="notes" as="textarea" />
          {shipping.options && (
            <ShippingMethods
              options={shipping.options}
              value={shippingMethod}
              onChange={setShippingMethod}
            />
          )}
          {shipping.error && (
            <div className={shippingError} role="alert">
              <p className={errors}>
                Không tải được phí giao hàng. {getErrorMessage(shipping.error)}
              </p>
              <Button content="Thử lại" isPrimary={false} onClick={shipping.retry} />
            </div>
          )}
          <PaymentMethods />
        </div>

        <aside className={summary}>
          <ul className={list}>
            {items.map(({ id, name, quantity, total }) => (
              <li key={id} className={row}>
                <span>
                  {name} × {quantity}
                </span>
                <span>{formatPrice(total)}</span>
              </li>
            ))}
          </ul>
          <div className={row}>
            <span>Tiền hàng</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className={row}>
            <span>Phí giao hàng</span>
            <span>
              {shippingFee === undefined
                ? "..."
                : shippingFee > 0
                  ? formatPrice(shippingFee)
                  : "Miễn phí"}
            </span>
          </div>
          <div className={row}>
            <span>Tổng cộng</span>
            <strong>{formatPrice(subtotal + (shippingFee ?? 0))}</strong>
          </div>
          {message && (
            <p className={errors} role="alert">
              {message}
            </p>
          )}
          <Button
            content={isSubmitting ? "Đang đặt hàng..." : "Đặt hàng"}
            type="submit"
            isFullWidth
            disabled={isSubmitting || shippingFee === undefined}
          />
        </aside>
      </form>
    </MainLayout>
  );
}

export default CheckoutForm;
