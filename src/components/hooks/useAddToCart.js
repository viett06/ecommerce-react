import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getErrorMessage } from "@/apis/errors.js";
import { useCart } from "@/contexts/CartContext.js";
import { useToast } from "@/contexts/ToastContext.js";
import useAuth from "./useAuth.js";

const useAddToCart = () => {
  const { user } = useAuth();
  const { addItem } = useCart();
  const showToast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [isAdding, setIsAdding] = useState(false);

  const addToCart = async (product, quantity = 1) => {
    if (!user) {
      navigate("/login", { state: { from: location } });
      return;
    }
    setIsAdding(true);
    try {
      await addItem(product.id, quantity);
      showToast(`Đã thêm "${product.name}" vào giỏ hàng`);
    } catch (error) {
      showToast(getErrorMessage(error), "error");
    } finally {
      setIsAdding(false);
    }
  };

  return { addToCart, isAdding };
};

export default useAddToCart;
