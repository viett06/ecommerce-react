import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { searchProducts } from "@/apis/productsService.js";
import { getErrorMessage } from "@/apis/errors.js";
import ArticleList from "@components/Articles/ArticleList.jsx";
import Banner from "@components/Banner/Banner.jsx";
import Info from "@components/Info/Info.jsx";
import Message from "@components/Message/Message.jsx";
import CategoryGrid from "./CategoryGrid.jsx";
import ContactSection from "./ContactSection.jsx";
import FaqSection from "./FaqSection.jsx";
import HoneyPair from "./HoneyPair.jsx";
import OriginSection from "./OriginSection.jsx";
import ProductSection from "./ProductSection.jsx";
import ReasonSection from "./ReasonSection.jsx";
import Section from "./Section.jsx";
import ServingGuide from "./ServingGuide.jsx";

// Backend trả tối đa 100 sản phẩm một lần, đủ để chia theo danh mục mà không phải gọi nhiều lần
const PRODUCT_COUNT = 100;

function HomePage() {
  const { categories } = useOutletContext();
  const [products, setProducts] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    searchProducts({ size: PRODUCT_COUNT, sortBy: "created_at" }, controller.signal)
      .then((res) => setProducts(res.content))
      .catch((error) => {
        if (!controller.signal.aborted) setError(error);
      });
    return () => controller.abort();
  }, []);

  const groups = categories.map((category) => ({
    ...category,
    products: products?.filter(({ categoryId }) => categoryId === category.id) ?? [],
  }));
  // Hai danh mục đầu tiên có sản phẩm được trưng bày trên trang chủ
  const [first, second] = groups.filter(({ products }) => products.length > 0);

  return (
    <>
      <Banner />
      <Info />
      <CategoryGrid groups={groups} />
      {error && (
        <Message title="Không tải được sản phẩm" description={getErrorMessage(error)} />
      )}
      {products?.length === 0 && (
        <Message
          title="Sản phẩm đang được cập nhật"
          description="Mời bạn quay lại sau, hoặc liên hệ để được tư vấn."
        />
      )}
      {first && <ProductSection group={first} isGray />}
      <HoneyPair />
      {second && <ProductSection group={second} />}
      <OriginSection />
      <ServingGuide />
      <ReasonSection />
      <FaqSection />
      <Section
        title="Kiến thức & mẹo sử dụng"
        description="Chuyện về mật ong, văn hóa Kyrgyz và cách dùng hằng ngày."
        action={{ content: "Xem tất cả", to: "/cam-nang" }}
        isGray
      >
        <ArticleList />
      </Section>
      <ContactSection />
    </>
  );
}

export default HomePage;
