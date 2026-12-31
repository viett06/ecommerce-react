import classNames from "classnames";
import styles from "./styles.module.scss";

// Dòng "Xem... →" ở cuối thẻ. Cả thẻ đã là link nên đây chỉ là chữ, không phải link riêng
function MoreLabel({ content, className }) {
  const { label, text, arrow } = styles;
  return (
    <span className={classNames(label, className)}>
      <span className={text}>{content}</span>
      <span className={arrow} aria-hidden="true">
        →
      </span>
    </span>
  );
}

export default MoreLabel;
