import MainLayout from "@components/Layout/Layout.jsx";
import styles from "./styles.module.scss";
import CountdownBanner from "@components/CountdownBanner/CountdownBanner.jsx";
import ProductItem from "@components/ProductItem/ProductItem.jsx";
function HeadingListProduct({ data }) {
  const { container, containerItem } = styles;

  return (
    <MainLayout>
      <div className={container}>
        <CountdownBanner />

        <div className={containerItem}>
          {data.map((item) => (
            <ProductItem key={item.id} product={item} />
          ))}
        </div>
      </div>
    </MainLayout>
  );
}

export default HeadingListProduct;
