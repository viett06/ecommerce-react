import ProductItem from "@components/ProductItem/ProductItem.jsx";
import styles from "./styles.module.scss";

function ProductList({ products }) {
  return (
    <div className={styles.container}>
      {products.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;
