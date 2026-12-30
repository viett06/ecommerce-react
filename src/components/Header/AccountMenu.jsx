import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { logout } from "@/apis/authService.js";
import Icon from "@components/Icon/Icon.jsx";
import useAuth from "@components/hooks/useAuth.js";
import styles from "./styles.module.scss";

// Chưa đăng nhập thì là link sang trang đăng nhập, đăng nhập rồi thì mở menu
function AccountMenu() {
  const { account, iconLink, dropdown, dropdownName } = styles;
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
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

  const handleLogout = async () => {
    // flushSync: rời trang hiện tại xong mới xóa phiên, nếu không RequireAuth sẽ đẩy sang trang đăng nhập
    await navigate("/", { flushSync: true });
    // Phiên trên máy này đã xóa rồi, máy chủ không trả lời cũng không sao
    logout().catch(() => {});
  };

  if (!user) {
    return (
      <Link
        to="/login"
        className={iconLink}
        aria-label="Đăng nhập"
        // đang ở trang đăng nhập thì giữ nguyên trang cần quay lại
        state={location.state?.from ? location.state : { from: location }}
      >
        <Icon name="user" />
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
        <Icon name="user" />
      </button>
      {isOpen && (
        <div className={dropdown} onClick={() => setIsOpen(false)}>
          <span className={dropdownName}>{user.username}</span>
          <Link to="/account">Tài khoản</Link>
          <Link to="/orders">Đơn hàng của tôi</Link>
          {isAdmin && <Link to="/admin">Quản trị</Link>}
          <button type="button" onClick={handleLogout}>
            Đăng xuất
          </button>
        </div>
      )}
    </div>
  );
}

export default AccountMenu;
