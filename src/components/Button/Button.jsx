import styles from "./styles.module.scss";
import classNames from "classnames";
import { Link } from "react-router-dom";
// Có "to" thì là link sang trang khác, "href" là link ra ngoài web (gọi điện, Zalo),
// không có cả hai thì là nút bấm
function Button({
  content,
  isPrimary = true,
  isAccent = false,
  isFullWidth = false,
  to,
  href,
  type = "button",
  ...props
}) {
  const { btn, primaryBtn, secondaryBtn, accentBtn, fullWidth } = styles;
  const className = classNames(btn, {
    [accentBtn]: isAccent,
    [primaryBtn]: isPrimary && !isAccent,
    [secondaryBtn]: !isPrimary && !isAccent,
    [fullWidth]: isFullWidth,
  });
  if (to) {
    return (
      <Link to={to} className={className} {...props}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={className} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={className} {...props}>
      {content}
    </button>
  );
}

export default Button;
