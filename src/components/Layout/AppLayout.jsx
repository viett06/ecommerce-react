import { useEffect, useState } from "react";
import { Outlet, ScrollRestoration, useMatches } from "react-router-dom";
import classNames from "classnames";
import { getCategories } from "@/apis/productsService.js";
import FloatingContact from "@components/FloatingContact/FloatingContact.jsx";
import Header from "@components/Header/Header.jsx";
import Footer from "@components/Footer/Footer.jsx";
import styles from "./styles.module.scss";

// Trang mở đầu tiên luôn có key "default", nên phải kèm đường dẫn để không lấy nhầm vị trí cuộn của trang khác
const getScrollKey = ({ key, pathname }) => (key === "default" ? pathname : key);

// Khung chung của mọi trang
function AppLayout() {
  const { app, page, padded } = styles;
  const [categories, setCategories] = useState([]);
  // Trang có dải màu chạy hết chiều ngang thì tự chừa lề, xem handle trong App.jsx
  const isFullWidth = useMatches().some(({ handle }) => handle?.isFullWidth);

  useEffect(() => {
    // Danh mục tạo trước đứng trước. Không tải được thì menu chỉ thiếu danh mục
    getCategories()
      .then((data) => setCategories(data.sort((a, b) => a.id - b.id)))
      .catch(() => {});
  }, []);

  return (
    <div className={app}>
      <Header categories={categories} />
      <div className={classNames(page, { [padded]: !isFullWidth })}>
        <Outlet context={{ categories }} />
      </div>
      <Footer categories={categories} />
      <FloatingContact />
      <ScrollRestoration getKey={getScrollKey} />
    </div>
  );
}

export default AppLayout;
