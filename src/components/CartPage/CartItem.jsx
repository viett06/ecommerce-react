import { Link } from "react-router-dom";
import { formatPrice } from "@/utils/format.js";
import QuantityInput from "@components/QuantityInput/QuantityInput.jsx";
import styles from "./styles.module.scss";

function CartItem({ item, disabled, onChangeQuantity, onRemove }) {
  const { itemRow, itemInfo, itemName, itemTotal, clearBtn, warning } = styles;
  const { productId, productName, image, unitPrice, quantity, totalPrice, stockQuantity } =
    item;
  return (
    <li className={itemRow}>
      <img src={image} alt="" />
      <div className={itemInfo}>
        <Link to={`/products/${productId}`} className={itemName}>
          {productName}
        </Link>
        <span>{formatPrice(unitPrice)}</span>
        {!item.available && (
          <span className={warning}>
            {stockQuantity > 0 ? `Only ${stockQuantity} left` : "Sold out"}
          </span>
        )}
        <button
          type="button"
          className={clearBtn}
          aria-label={`Remove ${productName}`}
          disabled={disabled}
          onClick={onRemove}
        >
          Remove
        </button>
      </div>
      <QuantityInput
        value={quantity}
        stock={stockQuantity}
        disabled={disabled || stockQuantity === 0}
        onChange={onChangeQuantity}
      />
      <span className={itemTotal}>{formatPrice(totalPrice)}</span>
    </li>
  );
}

export default CartItem;
