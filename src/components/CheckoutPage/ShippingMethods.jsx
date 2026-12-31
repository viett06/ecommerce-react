import { formatPrice } from "@/utils/format.js";
import { SHIPPING_METHODS } from "@/utils/orderOptions.js";
import styles from "./styles.module.scss";

function ShippingMethods({ options, value, onChange }) {
  const { methods, method: methodRow, methodText, methodFee } = styles;
  return (
    <fieldset className={methods}>
      <legend>Cách giao hàng</legend>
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
              {minDays}–{maxDays} ngày
              {fee > 0 && freeFrom && ` · Miễn phí cho đơn từ ${formatPrice(freeFrom)}`}
            </small>
          </span>
          <span className={methodFee}>{fee > 0 ? formatPrice(fee) : "Miễn phí"}</span>
        </label>
      ))}
    </fieldset>
  );
}

export default ShippingMethods;
