import { useParams } from "react-router-dom";
import Button from "@components/Button/Button.jsx";
import { NotFoundPage } from "@components/Message/pages.jsx";
import PageHero from "@components/PageHero/PageHero.jsx";
import ARTICLES from "./articles.js";
import styles from "./styles.module.scss";

function ArticlePage() {
  const { container, article, cover, lead } = styles;
  const { slug } = useParams();
  const content = ARTICLES.find((item) => item.slug === slug);
  if (!content) return <NotFoundPage />;

  const { title, image, excerpt, sections } = content;
  return (
    <>
      <PageHero title={title} parents={[{ label: "Cẩm nang", to: "/cam-nang" }]} />
      <main className={container}>
        <article className={article}>
          <img className={cover} src={image} alt="" />
          <p className={lead}>{excerpt}</p>
          {sections.map(({ heading, paragraphs }) => (
            <section key={heading}>
              <h2>{heading}</h2>
              {paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </section>
          ))}
          <Button content="Xem sản phẩm" to="/shop" />
        </article>
      </main>
    </>
  );
}

export default ArticlePage;
