import { useCallback, useEffect, useMemo, useState } from "react";
import {
  addCartItem,
  clearCart,
  getCart,
  removeCartItem,
  updateCartItem,
} from "@/apis/cartService.js";
import useAuth from "@components/hooks/useAuth.js";
import { CartContext } from "./CartContext.js";

const EMPTY_CART = { items: [], totalQuantity: 0, totalAmount: 0 };

function CartProvider({ children }) {
  const { user } = useAuth();
  const userId = user?.userId ?? null;
  // ownerId: giỏ này của ai, để đổi tài khoản thì không hiện giỏ của người trước
  const [state, setState] = useState({ ownerId: null, cart: EMPTY_CART, error: null });

  const refresh = useCallback(async () => {
    try {
      setState({ ownerId: userId, cart: await getCart(), error: null });
    } catch (error) {
      setState({ ownerId: userId, cart: EMPTY_CART, error });
    }
  }, [userId]);

  useEffect(() => {
    if (userId) refresh();
  }, [userId, refresh]);

  const value = useMemo(() => {
    const isLoaded = state.ownerId === userId;
    const change = (action) => async (...args) => {
      const cart = await action(...args);
      setState({ ownerId: userId, cart, error: null });
    };
    return {
      cart: isLoaded ? state.cart : EMPTY_CART,
      error: isLoaded ? state.error : null,
      isLoading: userId !== null && !isLoaded,
      refresh,
      addItem: change(addCartItem),
      updateItem: change(updateCartItem),
      removeItem: change(removeCartItem),
      clear: change(clearCart),
    };
  }, [state, userId, refresh]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export default CartProvider;
