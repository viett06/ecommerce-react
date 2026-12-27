import styles from "./styles.module.scss";

const MAX_QUANTITY = 20; // giới hạn của backend cho mỗi sản phẩm

function QuantityInput({ value, stock, onChange, disabled = false }) {
  const { container, btn, number } = styles;
  const max = Math.min(MAX_QUANTITY, stock ?? 0);
  return (
    <div className={container}>
      <button
        type="button"
        className={btn}
        aria-label="Decrease quantity"
        disabled={disabled || value <= 1}
        // Kho có thể đã giảm xuống dưới số đang chọn: bấm một lần là về mức còn đủ
        onClick={() => onChange(Math.max(1, Math.min(value - 1, max)))}
      >
        -
      </button>
      <span className={number}>{value}</span>
      <button
        type="button"
        className={btn}
        aria-label="Increase quantity"
        disabled={disabled || value >= max}
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  );
}

export default QuantityInput;
