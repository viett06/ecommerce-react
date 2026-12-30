import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { getProduct, searchProducts } from "@/apis/productsService.js";
import { getErrorMessage } from "@/apis/errors.js";
import SITE from "@/config/site.js";
import Button from "@components/Button/Button.jsx";
import Icon from "@components/Icon/Icon.jsx";
import Message from "@components/Message/Message.jsx";
import PageHero from "@components/PageHero/PageHero.jsx";
import ProductList from "@components/ProductList/ProductList.jsx";
import QuantityInput from "@components/QuantityInput/QuantityInput.jsx";
import useAddToCart from "@components/hooks/useAddToCart.js";
import { formatPrice } from "@/utils/format.js";
import styles from "./styles.module.scss";

const PERKS = [
  { icon: "leaf", title: "Nguồn gốc rõ ràng", description: "Ghi rõ hoa và vùng" },
  { icon: "truck", title: "Giao hàng tận nơi", description: "Theo dõi đơn trên web" },
  { icon: "box", title: "Nhận hàng rồi trả tiền", description: "Thanh toán COD" },
  { icon: "card", title: "Quét mã chuyển khoản", description: "VietQR, VNPay, MoMo" },
];

const RELATED_COUNT = 4;

function ProductDetail() {
  const { productId } = useParams();
  // key: sang sản phẩm khác thì bắt đầu lại từ đầu
  return <ProductContent key={productId} productId={Number(productId)} />;
}

function ProductContent({ productId }) {
  const {
    container,
    main,
    boxImg,
    prices,
    des,
    stock,
    soldOut,
    actions,
    hotline,
    perks,
    details,
    description: descriptionStyle,
  } = styles;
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
      return (
        <Message title="Không tải được sản phẩm" description={getErrorMessage(error)} />
      );
    }
    if (product === undefined) return <Message title="Đang tải sản phẩm..." />;
    return (
      <Message title="Không tìm thấy sản phẩm này">
        <Button content="Xem sản phẩm khác" to="/shop" />
      </Message>
    );
  }

  const { name, brand, image, price, description, categoryId, categoryName, stockQuantity } =
    product;
  const isSoldOut = !stockQuantity;
  // Đoạn đầu nằm cạnh ảnh, các đoạn sau nằm ở khung mô tả bên dưới
  const [summary, ...paragraphs] = (description ?? "").split(/\n+/).filter(Boolean);
  const category = { label: categoryName, to: `/shop?categoryId=${categoryId}` };

  return (
    <>
      <PageHero title={name} parents={[category]} />
      <main className={container}>
        <div className={main}>
          <div className={boxImg}>
            <img src={image} alt={name} />
          </div>
          <div>
            <p className={prices}>{formatPrice(price)}</p>
            {summary && <p className={des}>{summary}</p>}
            {isSoldOut ? (
              <p className={soldOut}>Hết hàng</p>
            ) : (
              <>
                <p className={stock}>Còn {stockQuantity} sản phẩm</p>
                <div className={actions}>
                  <QuantityInput
                    value={quantity}
                    stock={stockQuantity}
                    onChange={setQuantity}
                  />
                  <Button
                    content={isAdding ? "Đang thêm..." : "Thêm vào giỏ hàng"}
                    disabled={isAdding}
                    onClick={() => addToCart(product, quantity)}
                  />
                  <Button
                    content="Mua ngay"
                    isAccent
                    onClick={() =>
                      navigate(`/checkout?productId=${productId}&quantity=${quantity}`, {
                        state: { product },
                      })
                    }
                  />
                </div>
              </>
            )}
            <a href={SITE.hotlineUrl} className={hotline}>
              <Icon name="phone" />
              <span>
                <small>Cần tư vấn? Gọi ngay</small>
                <strong>{SITE.hotline}</strong>
              </span>
            </a>
            <ul className={perks}>
              {PERKS.map(({ icon, title, description }) => (
                <li key={title}>
                  <Icon name={icon} size={26} strokeWidth={1.6} />
                  <div>
                    <strong>{title}</strong>
                    <small>{description}</small>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section className={details}>
          <h2>Thông tin sản phẩm</h2>
          <dl>
            <dt>Hãng</dt>
            <dd>{brand}</dd>
            <dt>Danh mục</dt>
            <dd>
              <Link to={category.to}>{categoryName}</Link>
            </dd>
          </dl>
          {paragraphs.length > 0 && (
            <div className={descriptionStyle}>
              {paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>
          )}
        </section>

        <RelatedProducts productId={productId} categoryId={categoryId} />
      </main>
    </>
  );
}

// Sản phẩm khác cùng danh mục. Không tải được thì bỏ qua phần này
function RelatedProducts({ productId, categoryId }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    searchProducts({ categoryId, size: RELATED_COUNT + 1 }, controller.signal)
      .then(({ content }) =>
        setProducts(content.filter(({ id }) => id !== productId).slice(0, RELATED_COUNT))
      )
      .catch(() => {});
    return () => controller.abort();
  }, [productId, categoryId]);

  if (products.length === 0) return null;
  return (
    <section className={styles.related}>
      <h2>Sản phẩm cùng danh mục</h2>
      <ProductList products={products} />
    </section>
  );
}

export default ProductDetail;
