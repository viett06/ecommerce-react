import { Link } from "react-router-dom";
import logo from "@images/Logo-shop.png";
import { PAYMENT_METHODS } from "@/utils/orderOptions.js";
import styles from "./styles.module.scss";

const links = [
  { content: "Our Shop", href: "/shop" },
  { content: "Cart", href: "/cart" },
  { content: "My Orders", href: "/orders" },
  { content: "Account", href: "/account" },
];

function Footer() {
  const { container, menu, payments } = styles;
  return (
    <footer className={container}>
      <img src={logo} alt="" width={153} height={53} />
      <nav className={menu}>
        {links.map(({ content, href }) => (
          <Link key={href} to={href}>
            {content}
          </Link>
        ))}
      </nav>
      <p className={payments}>
        We accept: {PAYMENT_METHODS.map(({ label }) => label).join(" · ")}
      </p>
    </footer>
  );
}

export default Footer;
