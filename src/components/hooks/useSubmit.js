import { useState } from "react";
import { getErrorMessage, getFieldErrors } from "@/apis/errors.js";

// Chạy một request của form: khóa nút trong lúc chờ và giữ lại lỗi để hiển thị.
// run trả về true nếu thành công
const useSubmit = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const run = async (action) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await action();
      return true;
    } catch (error) {
      setError(error);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    run,
    isSubmitting,
    error,
    errorMessage: error && getErrorMessage(error),
    fieldErrors: error ? getFieldErrors(error) : {},
  };
};

export default useSubmit;
