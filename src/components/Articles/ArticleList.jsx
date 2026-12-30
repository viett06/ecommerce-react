import { Link } from "react-router-dom";
import ARTICLES from "./articles.js";
import styles from "./styles.module.scss";

function ArticleList() {
  const { grid, card, cardImage, cardBody, tags, more } = styles;
  return (
    <div className={grid}>
      {ARTICLES.map(({ slug, tag, image, title, excerpt }) => (
        <Link key={slug} to={`/cam-nang/${slug}`} className={card}>
          <span className={cardImage}>
            <img src={image} alt="" loading="lazy" />
          </span>
          <span className={cardBody}>
            <span className={tags}>{tag}</span>
            <h3>{title}</h3>
            <p>{excerpt}</p>
            <span className={more}>Đọc tiếp →</span>
          </span>
        </Link>
      ))}
    </div>
  );
}

export default ArticleList;
