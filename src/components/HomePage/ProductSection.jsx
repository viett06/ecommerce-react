import ProductList from "@components/ProductList/ProductList.jsx";
import Section from "./Section.jsx";

const MAX_PRODUCTS = 4; // vừa một hàng trên máy tính

function ProductSection({ group, isGray }) {
  const { id, name, description, products } = group;
  return (
    <Section
      title={`${name} nổi bật`}
      description={description}
      action={{ content: "Xem tất cả", to: `/shop?categoryId=${id}` }}
      isGray={isGray}
    >
      <ProductList products={products.slice(0, MAX_PRODUCTS)} />
    </Section>
  );
}

export default ProductSection;
