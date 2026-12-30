import { Link } from "react-router-dom";
import styles from "./styles.module.scss";
import useAddToCart from "@components/hooks/useAddToCart.js";
import { formatPrice } from "@/utils/format.js";
// product: một phần tử trong kết quả tìm kiếm của backend
function ProductItem({ product }) {
  const { card, boxImg, body, title, price1, actions, detailBtn, cartBtn } = styles;
  const { addToCart, isAdding } = useAddToCart();
  const { id, name, image, price, stockQuantity } = product;
  const isSoldOut = !stockQuantity;
  // Gửi kèm product để trang chi tiết hiện ngay, không phải chờ tải
  const link = { to: `/products/${id}`, state: { product } };
  return (
    <article className={card}>
      <Link {...link} className={boxImg} tabIndex={-1} aria-hidden="true">
        <img src={image} alt="" loading="lazy" />
      </Link>
      <div className={body}>
        <h3 className={title}>
          <Link {...link}>{name}</Link>
        </h3>
        <div className={price1}>{formatPrice(price)}</div>
        <div className={actions}>
          <Link {...link} className={detailBtn} aria-label={`Xem chi tiết ${name}`}>
            Xem chi tiết
          </Link>
          <button
            type="button"
            className={cartBtn}
            aria-label={isSoldOut ? `${name} đã hết hàng` : `Thêm ${name} vào giỏ`}
            disabled={isAdding || isSoldOut}
            onClick={() => addToCart(product)}
          >
            {isSoldOut ? "Hết hàng" : "Thêm giỏ"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductItem;
