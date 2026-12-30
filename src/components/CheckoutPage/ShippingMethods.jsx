import { formatPrice } from "@/utils/format.js";
import { SHIPPING_METHODS } from "@/utils/orderOptions.js";
import styles from "./styles.module.scss";

function ShippingMethods({ options, value, onChange }) {
  const { methods, method: methodRow, methodText, methodFee } = styles;
  return (
    <fieldset className={methods}>
      <legend>Shipping method</legend>
      {options.map(({ method, fee, minDays, maxDays, freeFrom }) => (
        <label key={method} className={methodRow}>
          <input
            type="radio"
            name="shippingMethod"
            value={method}
            checked={value === method}
            onChange={() => onChange(method)}
          />
          <span className={methodText}>
            {SHIPPING_METHODS[method] ?? method}
            <small>
              {minDays}–{maxDays} days
              {fee > 0 && freeFrom && ` · Free for orders from ${formatPrice(freeFrom)}`}
            </small>
          </span>
          <span className={methodFee}>{fee > 0 ? formatPrice(fee) : "Free"}</span>
        </label>
      ))}
    </fieldset>
  );
}

export default ShippingMethods;
