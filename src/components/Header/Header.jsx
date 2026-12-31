import { Link, NavLink, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import classNames from "classnames";
import SITE from "@/config/site.js";
import { useCart } from "@/contexts/CartContext.js";
import Icon from "@components/Icon/Icon.jsx";
import AccountMenu from "./AccountMenu.jsx";
import styles from "./styles.module.scss";

// Danh mục được tô đỏ trên menu
const HIGHLIGHTED_CATEGORY = "Quà tặng";

function Header({ categories }) {
  const {
    topBar,
    mainBar,
    mainBarInner,
    logo,
    search,
    hotline,
    userLinks,
    iconLink,
    cartCount,
    navBar,
    navList,
    activeLink,
    highlight,
  } = styles;
  const { cart } = useCart();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const isShop = pathname === "/shop";
  const keyword = (isShop && searchParams.get("keyword")) || "";
  const categoryId = isShop ? searchParams.get("categoryId") : null;

  const handleSearch = (event) => {
    event.preventDefault();
    const value = new FormData(event.target).get("keyword").trim();
    navigate(value ? `/shop?${new URLSearchParams({ keyword: value })}` : "/shop");
  };

  // Header không bọc trong một thẻ, để riêng thanh giữa dính lại khi cuộn trang
  return (
    <>
      <div className={topBar}>
        {SITE.commitments.map((commitment) => (
          <span key={commitment}>{commitment}</span>
        ))}
      </div>

      <header className={mainBar}>
        <div className={mainBarInner}>
          <Link to="/" className={logo}>
            <img src="/favicon.svg" alt="" width={46} height={46} />
            <span>
              <strong>{SITE.name}</strong>
              <small>{SITE.slogan}</small>
            </span>
          </Link>

          {/* key: từ khóa trên URL đổi thì ô tìm kiếm cũng đổi theo */}
          <form key={keyword} className={search} role="search" onSubmit={handleSearch}>
            <input
              type="search"
              name="keyword"
              aria-label="Tìm sản phẩm"
              placeholder="Tìm mật ong trắng, mật hoa núi..."
              defaultValue={keyword}
            />
            <button type="submit" aria-label="Tìm">
              <Icon name="search" size={19} />
            </button>
          </form>

          <a
            href={SITE.hotlineUrl}
            className={hotline}
            aria-label={`Hotline ${SITE.hotline}`}
          >
            <Icon name="phone" strokeWidth={1.5} />
            <span>
              <small>Hotline</small>
              <strong>{SITE.hotline}</strong>
            </span>
          </a>
          <div className={userLinks}>
            <AccountMenu />
            <Link
              to="/cart"
              className={iconLink}
              aria-label={`Giỏ hàng, ${cart.totalQuantity} sản phẩm`}
            >
              <Icon name="cart" size={22} strokeWidth={1.5} />
              <small>Giỏ hàng</small>
              <span className={cartCount}>{cart.totalQuantity}</span>
            </Link>
          </div>
        </div>
      </header>

      <nav className={navBar} aria-label="Danh mục sản phẩm">
        <ul className={navList}>
          <li>
            <Link
              to="/shop"
              className={classNames({ [activeLink]: isShop && !categoryId && !keyword })}
            >
              Tất cả sản phẩm
            </Link>
          </li>
          {categories.map(({ id, name }) => (
            <li key={id}>
              <Link
                to={`/shop?categoryId=${id}`}
                className={classNames({
                  [activeLink]: categoryId === String(id),
                  [highlight]: name === HIGHLIGHTED_CATEGORY,
                })}
              >
                {name}
              </Link>
            </li>
          ))}
          <li>
            <NavLink
              to="/cam-nang"
              className={({ isActive }) => classNames({ [activeLink]: isActive })}
            >
              Cẩm nang
            </NavLink>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default Header;
