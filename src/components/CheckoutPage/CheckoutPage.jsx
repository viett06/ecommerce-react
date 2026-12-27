import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { createDirectOrder, createOrderFromCart } from "@/apis/ordersService.js";
import { getProduct } from "@/apis/productsService.js";
import { getUser } from "@/apis/userService.js";
import { getErrorMessage } from "@/apis/errors.js";
import { useCart } from "@/contexts/CartContext.js";
import Button from "@components/Button/Button.jsx";
import Message from "@components/Message/Message.jsx";
import useAuth from "@components/hooks/useAuth.js";
import CheckoutForm from "./CheckoutForm.jsx";

// /checkout: đặt cả giỏ hàng. /checkout?productId=1&quantity=2: mua ngay một sản phẩm
function CheckoutPage() {
  const [searchParams] = useSearchParams();
  const productId = Number(searchParams.get("productId"));
  const quantity = Math.max(1, Number.parseInt(searchParams.get("quantity"), 10) || 1);
  const profile = useProfile();

  if (profile === undefined) return <Message title="Loading..." />;
  return productId ? (
    <DirectCheckout productId={productId} quantity={quantity} profile={profile} />
  ) : (
    <CartCheckout profile={profile} />
  );
}

// Để điền sẵn địa chỉ. undefined: đang tải, null: không tải được thì khách tự điền
function useProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(undefined);
  useEffect(() => {
    let isActive = true;
    getUser(user.userId)
      .then((data) => isActive && setProfile(data))
      .catch(() => isActive && setProfile(null));
    return () => {
      isActive = false;
    };
  }, [user.userId]);
  return profile;
}

function CartCheckout({ profile }) {
  const { cart, isLoading, error, refresh } = useCart();
  // Đặt xong giỏ sẽ trống, giữ lại danh sách đang đặt cho tới khi chuyển trang
  const [placingCart, setPlacingCart] = useState(null);
  const { items, totalAmount } = placingCart ?? cart;

  if (isLoading) return <Message title="Loading your cart..." />;
  if (error) {
    return <Message title="Cannot load your cart" description={getErrorMessage(error)} />;
  }
  if (items.length === 0) {
    return (
      <Message title="Your cart is empty">
        <Button content="Go to Shop" to="/shop" />
      </Message>
    );
  }
  if (!placingCart && items.some((item) => !item.available)) {
    return (
      <Message title="Some products in your cart don't have enough stock">
        <Button content="Back to cart" to="/cart" />
      </Message>
    );
  }

  const placeOrder = async (request) => {
    setPlacingCart(cart);
    try {
      const order = await createOrderFromCart(request);
      await refresh();
      return order;
    } catch (error) {
      await refresh(); // hết hàng, hoặc mất mạng khi đơn đã được tạo
      setPlacingCart(null);
      throw error;
    }
  };

  return (
    <CheckoutForm
      profile={profile}
      items={items.map((item) => ({
        id: item.productId,
        name: item.productName,
        quantity: item.quantity,
        total: item.totalPrice,
      }))}
      totalAmount={totalAmount}
      onPlaceOrder={placeOrder}
    />
  );
}

function DirectCheckout({ productId, quantity, profile }) {
  const [product, setProduct] = useState(undefined);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isActive = true;
    getProduct(productId)
      .then((data) => isActive && setProduct(data))
      .catch((error) => isActive && setError(error));
    return () => {
      isActive = false;
    };
  }, [productId]);

  if (error) {
    return <Message title="Cannot load this product" description={getErrorMessage(error)} />;
  }
  if (product === undefined) return <Message title="Loading..." />;
  if (product === null) {
    return (
      <Message title="Product not found">
        <Button content="Go to Shop" to="/shop" />
      </Message>
    );
  }

  const total = product.price * quantity;
  return (
    <CheckoutForm
      profile={profile}
      items={[{ id: productId, name: product.name, quantity, total }]}
      totalAmount={total}
      onPlaceOrder={(request) => createDirectOrder({ ...request, productId, quantity })}
    />
  );
}

export default CheckoutPage;
