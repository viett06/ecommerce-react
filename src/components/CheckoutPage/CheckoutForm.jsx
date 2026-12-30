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
      ? "We couldn't confirm your order because the connection was lost. It may have been placed already, so please contact the shop before ordering again."
      : errorMessage;

  return (
    <MainLayout>
      <PageTitle>Checkout</PageTitle>
      <form className={container} onSubmit={handleSubmit}>
        <div className={form}>
          <div className={columns}>
            <FormField
              label="Recipient's name"
              name="fullName"
              autoComplete="name"
              maxLength={100}
              defaultValue={profile?.fullName ?? ""}
              pattern=".*\S.*"
              required
            />
            <FormField
              label="Phone number"
              name="phoneNumber"
              type="tel"
              autoComplete="tel"
              defaultValue={profile?.phoneNumber ?? ""}
              pattern="[+]?[0-9 .\-]{8,20}"
              title="A phone number, for example 0912345678"
              required
            />
          </div>
          <FormField
            label="Shipping address"
            name="address"
            autoComplete="street-address"
            defaultValue={profile?.address ?? ""}
            pattern=".*\S.*"
            required
          />
          <FormField label="Billing address (if different)" name="billingAddress" />
          <FormField label="Notes (optional)" name="notes" as="textarea" />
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
                Cannot load the shipping fee. {getErrorMessage(shipping.error)}
              </p>
              <Button content="Try again" isPrimary={false} onClick={shipping.retry} />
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
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className={row}>
            <span>Shipping</span>
            <span>
              {shippingFee === undefined
                ? "..."
                : shippingFee > 0
                  ? formatPrice(shippingFee)
                  : "Free"}
            </span>
          </div>
          <div className={row}>
            <span>Total</span>
            <strong>{formatPrice(subtotal + (shippingFee ?? 0))}</strong>
          </div>
          {message && (
            <p className={errors} role="alert">
              {message}
            </p>
          )}
          <Button
            content={isSubmitting ? "Placing order..." : "Place order"}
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
