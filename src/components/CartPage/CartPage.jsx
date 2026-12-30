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

  if (isLoading) return <Message title="Loading your cart..." />;
  if (error) {
    return (
      <Message title="Cannot load your cart" description={getErrorMessage(error)}>
        <Button content="Try again" onClick={refresh} />
      </Message>
    );
  }
  if (cart.items.length === 0) {
    return (
      <Message title="Your cart is empty">
        <Button content="Go to Shop" to="/shop" />
      </Message>
    );
  }

  const canCheckout = cart.items.every((item) => item.available);
  return (
    <MainLayout>
      <PageTitle>Your cart</PageTitle>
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
            Remove all
          </button>
        </div>
        <aside className={summary}>
          <div className={row}>
            <span>Items</span>
            <span>{cart.totalQuantity}</span>
          </div>
          <div className={row}>
            <span>Total</span>
            <strong>{formatPrice(cart.totalAmount)}</strong>
          </div>
          <p className={note}>Shipping is calculated at checkout.</p>
          {canCheckout ? (
            <Button content="Checkout" to="/checkout" isFullWidth />
          ) : (
            <p className={warning}>
              Some products don&apos;t have enough stock. Please reduce the quantity or
              remove them to continue.
            </p>
          )}
        </aside>
      </div>
    </MainLayout>
  );
}

export default CartPage;
