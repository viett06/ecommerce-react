import { Link } from "react-router-dom";
import SITE from "@/config/site.js";
import styles from "./styles.module.scss";

const SUPPORT_LINKS = [
  { content: "Theo dõi đơn hàng", href: "/orders" },
  { content: "Giỏ hàng", href: "/cart" },
  { content: "Tài khoản", href: "/account" },
  { content: "Câu hỏi thường gặp", href: "/#cau-hoi" },
  { content: "Cẩm nang mật ong", href: "/cam-nang" },
];

function Footer({ categories }) {
  const { container, columns, brand, slogan, bottom } = styles;
  return (
    <footer>
      <div className={container}>
        <div className={columns}>
          <div>
            <Link to="/" className={brand}>
              <img src="/favicon.svg" alt="" width={44} height={44} />
              {SITE.name}
            </Link>
            <p className={slogan}>{SITE.slogan}.</p>
            <p>
              Sản phẩm là thực phẩm, không phải là thuốc và không có tác dụng thay thế
              thuốc chữa bệnh.
            </p>
          </div>
          <div>
            <h2>Danh mục sản phẩm</h2>
            <ul>
              <li>
                <Link to="/shop">Tất cả sản phẩm</Link>
              </li>
              {categories.map(({ id, name }) => (
                <li key={id}>
                  <Link to={`/shop?categoryId=${id}`}>{name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Hỗ trợ khách hàng</h2>
            <ul>
              {SUPPORT_LINKS.map(({ content, href }) => (
                <li key={href}>
                  <Link to={href}>{content}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Liên hệ</h2>
            <ul>
              <li>
                Hotline: <a href={SITE.hotlineUrl}>{SITE.hotline}</a>
              </li>
              <li>
                <a href={SITE.zaloUrl} target="_blank" rel="noreferrer">
                  Nhắn Zalo
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li>{SITE.address}</li>
            </ul>
          </div>
        </div>
        <div className={bottom}>
          <p>
            © {new Date().getFullYear()} {SITE.name}
          </p>
          <p>Thanh toán: COD · Chuyển khoản VietQR · VNPay · MoMo</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
