import { Link } from "react-router-dom";
import SITE from "@/config/site.js";
import Icon from "@components/Icon/Icon.jsx";
import styles from "./styles.module.scss";

// Máy tính: các nút tròn ở góc phải, rê chuột vào thì trượt ra dòng chữ (label).
// Điện thoại: một thanh ở đáy màn hình
function FloatingContact() {
  const { container, mobileOnly, desktopOnly, phone, zalo, label, icon, text } = styles;
  return (
    <aside className={container} aria-label="Liên hệ nhanh">
      <a href={SITE.hotlineUrl} className={phone} aria-label={`Gọi ${SITE.hotline}`}>
        <span className={label}>Gọi {SITE.hotline}</span>
        <span className={icon}>
          <Icon name="phone" size={19} />
        </span>
        <span className={text}>Gọi</span>
      </a>
      <a href={`mailto:${SITE.email}`} className={desktopOnly} aria-label="Gửi email">
        <span className={label}>Gửi email</span>
        <span className={icon}>
          <Icon name="mail" size={19} />
        </span>
      </a>
      {/* Chữ "Zalo" nằm sẵn trong nút tròn, nên chỉ cần trượt thêm chữ "Chat" */}
      <a
        href={SITE.zaloUrl}
        target="_blank"
        rel="noreferrer"
        className={zalo}
        aria-label="Chat Zalo"
      >
        <span className={label}>Chat</span>
        <span className={icon}>Zalo</span>
      </a>
      <Link to="/shop" className={mobileOnly}>
        <Icon name="jar" size={22} />
        Sản phẩm
      </Link>
    </aside>
  );
}

export default FloatingContact;
