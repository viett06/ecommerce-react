import { Link } from "react-router-dom";
import useDocumentTitle from "@components/hooks/useDocumentTitle.js";
import styles from "./styles.module.scss";

// Dải tiêu đề đầu trang. parents: các trang cha [{ label, to }], không tính trang chủ
function PageHero({ title, parents = [] }) {
  const { container, inner, breadcrumb, titles } = styles;
  useDocumentTitle(title);
  return (
    <div className={container}>
      <div className={inner}>
        <nav className={breadcrumb} aria-label="Đường dẫn">
          {[{ label: "Trang chủ", to: "/" }, ...parents].map(({ label, to }) => (
            <span key={to}>
              <Link to={to}>{label}</Link>
              <span aria-hidden="true"> › </span>
            </span>
          ))}
          <span aria-current="page">{title}</span>
        </nav>
        <h1 className={titles}>{title}</h1>
      </div>
    </div>
  );
}

export default PageHero;
