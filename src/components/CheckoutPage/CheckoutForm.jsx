import { formatPrice } from "@/utils/format.js";
import Button from "@components/Button/Button.jsx";
import FormField from "@components/FormField/FormField.jsx";
import MainLayout from "@components/Layout/Layout.jsx";
import PageTitle from "@components/PageTitle/PageTitle.jsx";
import useOrderPlaced from "@components/hooks/useOrderPlaced.js";
import useSubmit from "@components/hooks/useSubmit.js";
import PaymentMethods from "./PaymentMethods.jsx";
import styles from "./styles.module.scss";

function CheckoutForm({ profile, items, totalAmount, onPlaceOrder }) {
  const { container, form, columns, summary, list, row, errors } = styles;
  const { run, isSubmitting, error, errorMessage } = useSubmit();
  const onOrderPlaced = useOrderPlaced();

  const handleSubmit = (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.target));
    const recipient = [values.fullName, values.phoneNumber, values.address];
    run(async () => {
      const order = await onPlaceOrder({
        // Backend chỉ có một ô địa chỉ, nên ghép cả tên và số điện thoại người nhận vào
        shippingAddress: recipient.map((value) => value.trim()).join(", "),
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
            <span>Total</span>
            <strong>{formatPrice(totalAmount)}</strong>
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
            disabled={isSubmitting}
          />
        </aside>
      </form>
    </MainLayout>
  );
}

export default CheckoutForm;
