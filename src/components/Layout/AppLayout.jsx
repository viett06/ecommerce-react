import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import classNames from "classnames";
import Header from "@components/Header/Header.jsx";
import Footer from "@components/Footer/Footer.jsx";
import styles from "./styles.module.scss";

// Trang mở đầu tiên luôn có key "default", nên phải kèm đường dẫn để không lấy nhầm vị trí cuộn của trang khác
const getScrollKey = ({ key, pathname }) => (key === "default" ? pathname : key);

// Khung chung của mọi trang
function AppLayout() {
  const { app, page, belowHeader } = styles;
  const { pathname } = useLocation();
  // Ở trang chủ, header nằm đè lên banner
  const isHome = pathname === "/";
  return (
    <div className={app}>
      <Header />
      <div className={classNames(page, { [belowHeader]: !isHome })}>
        <Outlet />
      </div>
      <Footer />
      <ScrollRestoration getKey={getScrollKey} />
    </div>
  );
}

export default AppLayout;
