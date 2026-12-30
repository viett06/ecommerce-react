import { useCallback, useEffect, useState } from "react";
import { getShippingOptions } from "@/apis/shippingService.js";

// Phí giao phụ thuộc tiền hàng nên tính lại khi giỏ hàng đổi. options là null khi chưa tải xong
const useShippingOptions = (subtotal) => {
  const [options, setOptions] = useState(null);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let isActive = true;
    getShippingOptions(subtotal)
      .then((data) => isActive && setOptions(data))
      .catch((error) => isActive && setError(error));
    return () => {
      isActive = false;
    };
  }, [subtotal, attempt]);

  const retry = useCallback(() => {
    setError(null);
    setAttempt((current) => current + 1);
  }, []);

  return { options, error, retry };
};

export default useShippingOptions;
