import { Link } from "react-router-dom";
import styles from "./styles.module.scss";
import cart from "@icons/svgs/cart.svg";
import useAddToCart from "@components/hooks/useAddToCart.js";
import { formatPrice } from "@/utils/format.js";
// product: một phần tử trong kết quả tìm kiếm của backend
function ProductItem({ product }) {
  const { boxImg, showFncWhenhover, boxIcon, title, price1, soldOut } = styles;
  const { addToCart, isAdding } = useAddToCart();
  const { id, name, image, price, stockQuantity } = product;
  const isSoldOut = !stockQuantity;
  // Gửi kèm product để trang chi tiết hiện ngay, không phải chờ tải
  const link = { to: `/products/${id}`, state: { product } };
  return (
    <div>
      <div className={boxImg}>
        <Link {...link} tabIndex={-1} aria-hidden="true">
          <img src={image} alt="" />
        </Link>
        {isSoldOut ? (
          <span className={soldOut}>Sold out</span>
        ) : (
          <div className={showFncWhenhover}>
            <button
              type="button"
              className={boxIcon}
              aria-label={`Add ${name} to cart`}
              disabled={isAdding}
              onClick={() => addToCart(product)}
            >
              <img src={cart} alt="" />
            </button>
          </div>
        )}
      </div>
      <Link {...link} className={title}>
        {name}
      </Link>
      <div className={price1}>{formatPrice(price)}</div>
    </div>
  );
}

export default ProductItem;
