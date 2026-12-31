import { Link } from "react-router-dom";
import classNames from "classnames";
import fallbackImage from "@images/white-honey.jpg";
import MoreLabel from "@components/MoreLabel/MoreLabel.jsx";
import Section from "./Section.jsx";
import styles from "./styles.module.scss";

// Hai danh mục đầu là thẻ lớn, còn lại là thẻ nhỏ.
// Backend chưa có ảnh danh mục nên lấy ảnh sản phẩm mới nhất của danh mục đó
function CategoryGrid({ groups }) {
  const { largeGrid, smallGrid } = styles;
  if (groups.length === 0) return null;
  return (
    <Section title="Danh mục sản phẩm" description="Chọn nhóm sản phẩm bạn đang tìm.">
      <div className={largeGrid}>
        {groups.slice(0, 2).map((group) => (
          <CategoryCard key={group.id} group={group} isLarge />
        ))}
      </div>
      <div className={smallGrid}>
        {groups.slice(2).map((group) => (
          <CategoryCard key={group.id} group={group} />
        ))}
      </div>
    </Section>
  );
}

function CategoryCard({ group, isLarge = false }) {
  const { category, largeCategory, categoryImage, categoryBody, more } = styles;
  const { id, name, description, products } = group;
  return (
    <Link
      to={`/shop?categoryId=${id}`}
      className={classNames(category, { [largeCategory]: isLarge })}
    >
      <span className={categoryImage}>
        <img src={products[0]?.image ?? fallbackImage} alt="" loading="lazy" />
      </span>
      <span className={categoryBody}>
        <h3>{name}</h3>
        {description && <p>{description}</p>}
        <MoreLabel content="Khám phá" className={more} />
      </span>
    </Link>
  );
}

export default CategoryGrid;
