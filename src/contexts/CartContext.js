import { createContext, useContext } from "react";

const CartContext = createContext(null);

const useCart = () => useContext(CartContext);

export { CartContext, useCart };
