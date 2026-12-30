import { Link } from "react-router-dom";
import SITE from "@/config/site.js";
import Icon from "@components/Icon/Icon.jsx";
import styles from "./styles.module.scss";

// Máy tính: các nút tròn ở góc phải. Điện thoại: một thanh ở đáy màn hình
function FloatingContact() {
  const { container, mobileOnly, desktopOnly, zalo, text } = styles;
  return (
    <aside className={container} aria-label="Liên hệ nhanh">
      <a href={SITE.hotlineUrl} aria-label={`Gọi ${SITE.hotline}`}>
        <Icon name="phone" size={22} />
        <span className={text}>Gọi</span>
      </a>
      <a href={`mailto:${SITE.email}`} className={desktopOnly} aria-label="Gửi email">
        <Icon name="mail" size={22} />
      </a>
      <a href={SITE.zaloUrl} target="_blank" rel="noreferrer" className={zalo}>
        Zalo
      </a>
      <Link to="/shop" className={mobileOnly}>
        <Icon name="jar" size={22} />
        Sản phẩm
      </Link>
    </aside>
  );
}

export default FloatingContact;
