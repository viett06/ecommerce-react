import Banner from "@components/Banner/Banner.jsx";
import useDocumentTitle from "@components/hooks/useDocumentTitle.js";

// Banner lớn của trang chủ, đặt ở đầu trang Tất cả sản phẩm
function ShopBanner({ title }) {
  useDocumentTitle(title);
  return <Banner />;
}

export default ShopBanner;
