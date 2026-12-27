import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { getProduct } from "@/apis/productsService.js";
import { getErrorMessage } from "@/apis/errors.js";
import Button from "@components/Button/Button.jsx";
import MainLayout from "@components/Layout/Layout.jsx";
import Message from "@components/Message/Message.jsx";
import QuantityInput from "@components/QuantityInput/QuantityInput.jsx";
import useAddToCart from "@components/hooks/useAddToCart.js";
import { formatPrice } from "@/utils/format.js";
import styles from "./styles.module.scss";

function ProductDetail() {
  const { productId } = useParams();
  // key: sang sản phẩm khác thì bắt đầu lại từ đầu
  return <ProductContent key={productId} productId={Number(productId)} />;
}

function ProductContent({ productId }) {
  const { container, boxImg, info, title, brands, prices, des, stock, actions } = styles;
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart, isAdding } = useAddToCart();
  // Hiện ngay dữ liệu từ trang trước, trong lúc tải giá và tồn kho mới nhất
  const [product, setProduct] = useState(location.state?.product);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    let isActive = true;
    getProduct(productId)
      .then((latest) => isActive && setProduct(latest))
      .catch((error) => isActive && setError(error));
    return () => {
      isActive = false;
    };
  }, [productId]);

  if (!product) {
    if (error) {
      return <Message title="Cannot load this product" description={getErrorMessage(error)} />;
    }
    if (product === undefined) return <Message title="Loading product..." />;
    return (
      <Message title="Product not found">
        <Button content="Go to Shop" to="/shop" />
      </Message>
    );
  }

  const { name, brand, image, price, description, categoryId, categoryName, stockQuantity } =
    product;
  const isSoldOut = !stockQuantity;

  return (
    <MainLayout>
      <div className={container}>
        <div className={boxImg}>
          <img src={image} alt={name} />
        </div>
        <div className={info}>
          <h1 className={title}>{name}</h1>
          <p className={brands}>
            {brand}
            {categoryId && (
              <>
                {" · "}
                <Link to={`/shop?categoryId=${categoryId}`}>{categoryName}</Link>
              </>
            )}
          </p>
          <p className={prices}>{formatPrice(price)}</p>
          {description && <p className={des}>{description}</p>}
          <p className={stock}>{isSoldOut ? "Sold out" : `${stockQuantity} in stock`}</p>
          {!isSoldOut && (
            <div className={actions}>
              <QuantityInput value={quantity} stock={stockQuantity} onChange={setQuantity} />
              <Button
                content={isAdding ? "Adding..." : "Add to cart"}
                disabled={isAdding}
                onClick={() => addToCart(product, quantity)}
              />
              <Button
                content="Buy now"
                isPrimary={false}
                onClick={() =>
                  navigate(`/checkout?productId=${productId}&quantity=${quantity}`, {
                    state: { product },
                  })
                }
              />
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}

export default ProductDetail;
