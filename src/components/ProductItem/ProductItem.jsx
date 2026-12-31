import { Link } from "react-router-dom";
import classNames from "classnames";
import Icon from "@components/Icon/Icon.jsx";
import { getBadge, getSize } from "./constants.js";
import styles from "./styles.module.scss";
import useAddToCart from "@components/hooks/useAddToCart.js";
import { formatPrice } from "@/utils/format.js";
// product: một phần tử trong kết quả tìm kiếm của backend
function ProductItem({ product }) {
  const { card, soldOut, boxImg, badge, mutedBadge, sizeBadge } = styles;
  const { body, title, price1, cartBtn } = styles;
  const { addToCart, isAdding } = useAddToCart();
  const { id, name, image, price, stockQuantity } = product;
  const isSoldOut = !stockQuantity;
  const productBadge = getBadge(product);
  const size = getSize(name);
  // Gửi kèm product để trang chi tiết hiện ngay, không phải chờ tải
  const link = { to: `/products/${id}`, state: { product } };
  return (
    <article className={classNames(card, { [soldOut]: isSoldOut })}>
      <Link {...link} className={boxImg} tabIndex={-1} aria-hidden="true">
        <img src={image} alt="" loading="lazy" />
      </Link>
      {productBadge && (
        <span className={classNames(badge, { [mutedBadge]: productBadge.isMuted })}>
          {productBadge.label}
        </span>
      )}
      {/* Tên sản phẩm đã có dung tích, nhãn này chỉ để nhìn nhanh */}
      {size && (
        <span className={sizeBadge} aria-hidden="true">
          {size}
        </span>
      )}
      <div className={body}>
        <h3 className={title}>
          <Link {...link}>{name}</Link>
        </h3>
        <div className={price1}>{formatPrice(price)}</div>
        <button
          type="button"
          className={cartBtn}
          aria-label={isSoldOut ? `Tạm hết hàng: ${name}` : `Thêm vào giỏ: ${name}`}
          disabled={isAdding || isSoldOut}
          onClick={() => addToCart(product)}
        >
          {!isSoldOut && <Icon name="cart" size={17} strokeWidth={1.75} />}
          {isSoldOut ? "Tạm hết hàng" : "Thêm vào giỏ"}
        </button>
      </div>
    </article>
  );
}

export default ProductItem;
