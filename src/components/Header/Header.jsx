import { Link, useLocation, useNavigate } from "react-router-dom";
import BoxIcon from "./BoxIcons/BoxIcon";
import { dataBoxIcon } from "./constants";
import { dataMenu } from "./constants";
import Menu from "./Menu/Menu";
import styles from "./styles.module.scss";
import logo from "@images/Logo-shop.png";
import { logout } from "@/apis/authService.js";
import { useCart } from "@/contexts/CartContext.js";
import useAuth from "@components/hooks/useAuth.js";
function Header() {
  const {
    containerBoxIcon,
    containerMenu,
    containerHeader,
    containerBox,
    container,
    cartLink,
    cartCount,
    socials,
  } = styles;
  const { user, isAdmin } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    // flushSync: rời trang hiện tại xong mới xóa phiên, nếu không RequireAuth sẽ đẩy sang trang đăng nhập
    await navigate("/", { flushSync: true });
    // Phiên trên máy này đã xóa rồi, máy chủ không trả lời cũng không sao
    logout().catch(() => {});
  };

  return (
    <>
      <header className={container}>
        <div className={containerHeader}>
          <div className={containerBox}>
            <div className={`${containerBoxIcon} ${socials}`}>
              {dataBoxIcon.map((item) => {
                return <BoxIcon key={item.type} type={item.type} />;
              })}
            </div>
            <nav className={containerMenu}>
              {dataMenu.map((item) => {
                return (
                  <Menu
                    key={item.content}
                    content={item.content}
                    href={item.href}
                  />
                );
              })}
            </nav>
          </div>
          <Link to="/">
            <img
              src={logo}
              alt="Home"
              style={{
                width: "153px",
                height: "53px",
              }}
            />
          </Link>
          <div className={containerBox}>
            <nav className={containerMenu}>
              <Menu content="Search" href="/shop" state={{ focusSearch: true }} />
              {isAdmin && <Menu content="Admin" href="/admin" />}
              {user ? (
                <>
                  <Menu content="Account" href="/account" />
                  <Menu content="Sign out" onClick={handleLogout} />
                </>
              ) : (
                <Menu
                  content="Sign in"
                  href="/login"
                  // đang ở trang đăng nhập thì giữ nguyên trang cần quay lại
                  state={location.state?.from ? location.state : { from: location }}
                />
              )}
            </nav>
            <Link
              to="/cart"
              className={cartLink}
              aria-label={`Cart, ${cart.totalQuantity} items`}
            >
              <BoxIcon type="ca" noStyle={true} />
              {cart.totalQuantity > 0 && (
                <span className={cartCount}>{cart.totalQuantity}</span>
              )}
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
