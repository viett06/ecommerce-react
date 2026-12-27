import Banner from "@components/Banner/Banner.jsx";
import styles from "./styles.module.scss";
import AdvanceHeadling from "@components/AdvanceHeadling/AdvanceHeadling.jsx";
import Info from "@components/Info/Info.jsx";
import HeadingListProdouct from "@components/HeadingListProduct/HaedingListProduct.jsx";
import Message from "@components/Message/Message.jsx";
import { useEffect, useState } from "react";
import { searchProducts } from "@/apis/productsService.js";
import { getErrorMessage } from "@/apis/errors.js";
import PopularProduct from "../PopularProduct/PopularProduct";
import SaleHomepage from "../SaleHomePage/SaleHomePage";

// 2 sản phẩm cạnh banner đếm ngược và 2 hàng 4 sản phẩm bên dưới
const PRODUCT_COUNT = 10;

function HomePage() {
  const [listProducts, setListProducts] = useState(null);
  const [error, setError] = useState(null);

  const { container } = styles;
  useEffect(() => {
    const controller = new AbortController();
    searchProducts({ size: PRODUCT_COUNT, sortBy: "created_at" }, controller.signal)
      .then((res) => setListProducts(res.content))
      .catch((error) => {
        if (!controller.signal.aborted) setError(error);
      });
    return () => controller.abort();
  }, []);

  return (
    <>
      <div className={container}>
        <Banner />
        <Info />
        <AdvanceHeadling />
        <HeadingListProdouct data={listProducts?.slice(0, 2) ?? []} />
        {error && (
          <Message title="Cannot load products" description={getErrorMessage(error)} />
        )}
        {listProducts?.length === 0 && (
          <Message title="New products are coming soon" />
        )}
        <PopularProduct data={listProducts?.slice(2) ?? []} />
        <SaleHomepage />
      </div>
    </>
  );
}

export default HomePage;
