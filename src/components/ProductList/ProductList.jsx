import ProductItem from "@components/ProductItem/ProductItem.jsx";
import useRevealRows from "@components/hooks/useRevealRows.js";
import styles from "./styles.module.scss";

function ProductList({ products }) {
  const listRef = useRevealRows(products);
  return (
    <div ref={listRef} className={styles.container}>
      {products.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;
