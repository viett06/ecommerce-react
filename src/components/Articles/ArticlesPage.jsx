import PageHero from "@components/PageHero/PageHero.jsx";
import ArticleList from "./ArticleList.jsx";
import styles from "./styles.module.scss";

function ArticlesPage() {
  return (
    <>
      <PageHero title="Cẩm nang mật ong" />
      <main className={styles.container}>
        <ArticleList />
      </main>
    </>
  );
}

export default ArticlesPage;
