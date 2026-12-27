import styles from "./styles.module.scss";
import classNames from "classnames";
import { Link } from "react-router-dom";
// Có "to" thì là link sang trang khác, không có thì là nút bấm
function Button({
  content,
  isPrimary = true,
  isFullWidth = false,
  to,
  type = "button",
  ...props
}) {
  const { btn, primaryBtn, secondaryBtn, fullWidth } = styles;
  const className = classNames(btn, {
    [primaryBtn]: isPrimary,
    [secondaryBtn]: !isPrimary,
    [fullWidth]: isFullWidth,
  });
  return to ? (
    <Link to={to} className={className} {...props}>
      {content}
    </Link>
  ) : (
    <button type={type} className={className} {...props}>
      {content}
    </button>
  );
}

export default Button;
