import { createContext, useContext } from "react";

const ToastContext = createContext(null);

// showToast(message, "success" | "error")
const useToast = () => useContext(ToastContext);

export { ToastContext, useToast };
