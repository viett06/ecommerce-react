import { useState } from "react";
import { getErrorMessage } from "@/apis/errors.js";
import { useCart } from "@/contexts/CartContext.js";
import { useToast } from "@/contexts/ToastContext.js";
import { formatPrice } from "@/utils/format.js";
import Button from "@components/Button/Button.jsx";
import MainLayout from "@components/Layout/Layout.jsx";
import Message from "@components/Message/Message.jsx";
import PageTitle from "@components/PageTitle/PageTitle.jsx";
import CartItem from "./CartItem.jsx";
import styles from "./styles.module.scss";

function CartPage() {
  const { container, list, clearBtn, summary, row, note, warning } = styles;
  const { cart, error, isLoading, refresh, updateItem, removeItem, clear } = useCart();
  const showToast = useToast();
  // Mỗi lúc chỉ đổi một thứ, để kết quả về sau không ghi đè kết quả mới hơn
  const [isUpdating, setIsUpdating] = useState(false);

  const change = async (action) => {
    setIsUpdating(true);
    try {
      await action();
    } catch (error) {
      showToast(getErrorMessage(error), "error");
      await refresh(); // kho có thể đã thay đổi
    } finally {
      setIsUpdating(false);
    }
  };

  if (isLoading) return <Message title="Đang tải giỏ hàng..." />;
  if (error) {
    return (
      <Message title="Không tải được giỏ hàng" description={getErrorMessage(error)}>
        <Button content="Thử lại" onClick={refresh} />
      </Message>
    );
  }
  if (cart.items.length === 0) {
    return (
      <Message title="Giỏ hàng đang trống">
        <Button content="Xem sản phẩm" to="/shop" />
      </Message>
    );
  }

  const canCheckout = cart.items.every((item) => item.available);
  return (
    <MainLayout>
      <PageTitle>Giỏ hàng</PageTitle>
      <div className={container}>
        <div>
          <ul className={list}>
            {cart.items.map((item) => (
              <CartItem
                key={item.productId}
                item={item}
                disabled={isUpdating}
                onChangeQuantity={(quantity) =>
                  change(() => updateItem(item.productId, quantity))
                }
                onRemove={() => change(() => removeItem(item.productId))}
              />
            ))}
          </ul>
          <button
            type="button"
            className={clearBtn}
            disabled={isUpdating}
            onClick={() => change(clear)}
          >
            Xóa tất cả
          </button>
        </div>
        <aside className={summary}>
          <div className={row}>
            <span>Số lượng</span>
            <span>{cart.totalQuantity}</span>
          </div>
          <div className={row}>
            <span>Tổng cộng</span>
            <strong>{formatPrice(cart.totalAmount)}</strong>
          </div>
          <p className={note}>Phí giao hàng được tính khi đặt hàng.</p>
          {canCheckout ? (
            <Button content="Đặt hàng" to="/checkout" isFullWidth />
          ) : (
            <p className={warning}>
              Có sản phẩm không đủ hàng. Vui lòng giảm số lượng hoặc xóa khỏi giỏ để tiếp
              tục.
            </p>
          )}
        </aside>
      </div>
    </MainLayout>
  );
}

export default CartPage;
