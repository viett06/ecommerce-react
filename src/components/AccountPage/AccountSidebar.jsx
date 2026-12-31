import classNames from "classnames";
import { NavLink } from "react-router-dom";
import { formatDateOnly } from "@/utils/format.js";
import Icon from "@components/Icon/Icon.jsx";
import useLogout from "@components/hooks/useLogout.js";
import styles from "./styles.module.scss";

const LINKS = [
  { icon: "user", content: "Thông tin tài khoản", href: "/account" },
  { icon: "box", content: "Đơn hàng của tôi", href: "/orders" },
  { icon: "lock", content: "Đổi mật khẩu", href: "/forgot-password" },
];

// Tên gọi của người Việt đứng cuối: "Lê Văn Việt" lấy chữ V
const getInitial = (name) => name.trim().split(/\s+/).at(-1).charAt(0).toUpperCase();

function AccountSidebar({ name, joinedAt }) {
  const { sidebar, owner, avatar, menu, menuItem, activeItem, logoutItem } = styles;
  const logout = useLogout();
  return (
    <aside className={sidebar}>
      <div className={owner}>
        <span className={avatar} aria-hidden="true">
          {getInitial(name)}
        </span>
        <p>
          Xin chào,
          <strong>{name}</strong>
          {joinedAt && <small>Tham gia từ {formatDateOnly(joinedAt)}</small>}
        </p>
      </div>
      <nav className={menu} aria-label="Tài khoản">
        {LINKS.map(({ icon, content, href }) => (
          <NavLink
            key={href}
            to={href}
            className={({ isActive }) => classNames(menuItem, { [activeItem]: isActive })}
          >
            <Icon name={icon} size={18} strokeWidth={1.75} />
            {content}
          </NavLink>
        ))}
        <button type="button" className={classNames(menuItem, logoutItem)} onClick={logout}>
          <Icon name="logout" size={18} strokeWidth={1.75} />
          Đăng xuất
        </button>
      </nav>
    </aside>
  );
}

export default AccountSidebar;
