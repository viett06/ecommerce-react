import { PAYMENT_METHODS } from "@/utils/orderOptions.js";
import styles from "./styles.module.scss";

function PaymentMethods({ defaultValue = "COD" }) {
  const { methods, method, methodText } = styles;
  return (
    <fieldset className={methods}>
      <legend>Payment method</legend>
      {PAYMENT_METHODS.map(({ value, label, description }) => (
        <label key={value} className={method}>
          <input
            type="radio"
            name="paymentMethod"
            value={value}
            defaultChecked={value === defaultValue}
          />
          <span className={methodText}>
            {label}
            <small>{description}</small>
          </span>
        </label>
      ))}
    </fieldset>
  );
}

export default PaymentMethods;
