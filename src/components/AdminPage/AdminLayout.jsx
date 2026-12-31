import classNames from "classnames";
import { NavLink } from "react-router-dom";
import MainLayout from "@components/Layout/Layout.jsx";
import PageTitle from "@components/PageTitle/PageTitle.jsx";
import styles from "./styles.module.scss";

const PAGES = [
  { content: "Đơn hàng", href: "/admin/orders" },
  { content: "Sản phẩm", href: "/admin/products" },
];

function AdminLayout({ title, children }) {
  const { nav, navLink, activeLink } = styles;
  return (
    <MainLayout>
      <nav className={nav} aria-label="Quản trị">
        {PAGES.map(({ content, href }) => (
          <NavLink
            key={href}
            to={href}
            className={({ isActive }) => classNames(navLink, { [activeLink]: isActive })}
          >
            {content}
          </NavLink>
        ))}
      </nav>
      <PageTitle>{title}</PageTitle>
      {children}
    </MainLayout>
  );
}

export default AdminLayout;
