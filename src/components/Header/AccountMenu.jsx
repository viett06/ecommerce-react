import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Icon from "@components/Icon/Icon.jsx";
import useAuth from "@components/hooks/useAuth.js";
import useLogout from "@components/hooks/useLogout.js";
import styles from "./styles.module.scss";

// Chưa đăng nhập thì là link sang trang đăng nhập, đăng nhập rồi thì mở menu
function AccountMenu() {
  const { account, iconLink, dropdown, dropdownName } = styles;
  const { user, isAdmin } = useAuth();
  const logout = useLogout();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const closeOutside = (event) => {
      if (!menuRef.current?.contains(event.target)) setIsOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  if (!user) {
    return (
      <Link
        to="/login"
        className={iconLink}
        aria-label="Tài khoản, đăng nhập"
        // đang ở trang đăng nhập thì giữ nguyên trang cần quay lại
        state={location.state?.from ? location.state : { from: location }}
      >
        <Icon name="user" size={22} strokeWidth={1.5} />
        <small>Tài khoản</small>
      </Link>
    );
  }

  return (
    <div ref={menuRef} className={account}>
      <button
        type="button"
        className={iconLink}
        aria-label="Tài khoản"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <Icon name="user" size={22} strokeWidth={1.5} />
        <small>Tài khoản</small>
      </button>
      {isOpen && (
        <div className={dropdown} onClick={() => setIsOpen(false)}>
          <span className={dropdownName}>{user.username}</span>
          <Link to="/account">Tài khoản</Link>
          <Link to="/orders">Đơn hàng của tôi</Link>
          {isAdmin && <Link to="/admin">Quản trị</Link>}
          <button type="button" onClick={logout}>
            Đăng xuất
          </button>
        </div>
      )}
    </div>
  );
}

export default AccountMenu;
