import classNames from "classnames";
import styles from "./styles.module.scss";

// Trang đầu, trang cuối và các trang quanh trang hiện tại
const getVisiblePages = (page, totalPages) =>
  Array.from({ length: totalPages }, (_, index) => index + 1).filter(
    (number) => number === 1 || number === totalPages || Math.abs(number - page) <= 1
  );

function Pagination({ page, totalPages, onChange }) {
  const { pagination, pageBtn, activePage } = styles;
  if (totalPages <= 1) return null;

  const pages = getVisiblePages(page, totalPages);
  return (
    <nav className={pagination} aria-label="Phân trang">
      {pages.map((number, index) => (
        <span key={number}>
          {index > 0 && number - pages[index - 1] > 1 && "… "}
          <button
            type="button"
            className={classNames(pageBtn, { [activePage]: number === page })}
            aria-current={number === page ? "page" : undefined}
            onClick={() => onChange(number)}
          >
            {number}
          </button>
        </span>
      ))}
    </nav>
  );
}

export default Pagination;
