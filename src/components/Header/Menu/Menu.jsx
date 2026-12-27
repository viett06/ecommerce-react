import { Link } from "react-router-dom";
import styles from "../styles.module.scss";
// Có onClick thì là nút bấm (đăng xuất), không có thì là link
function Menu({ content, href, state, onClick }) {
  const { menu } = styles;
  return onClick ? (
    <button type="button" className={menu} onClick={onClick}>
      {content}
    </button>
  ) : (
    <Link className={menu} to={href} state={state}>
      {content}
    </Link>
  );
}

export default Menu;
