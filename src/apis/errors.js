// Lỗi kiểm tra dữ liệu của backend có dạng { tênTrường: "nội dung lỗi" }, các lỗi khác là { message }
const getFieldErrors = (error) => {
  const { status, data } = error.response ?? {};
  const isFieldErrors =
    status === 400 && data && typeof data === "object" && !data.message && !data.timestamp;
  return isFieldErrors ? data : {};
};

const getErrorMessage = (error) => {
  if (!error.response) {
    return "Cannot reach the server. Please check your connection and try again.";
  }
  const { status, data } = error.response;
  if (typeof data?.message === "string" && data.message) return data.message;

  const fieldErrors = Object.values(getFieldErrors(error));
  if (fieldErrors.length > 0) return fieldErrors.join(". ");
  if (status === 401) return "Your session has expired. Please sign in again.";
  if (status === 403) return "You don't have permission to do this.";
  if (status === 413) return "The file is too large.";
  return "Something went wrong. Please try again later.";
};

// Dùng với .catch(): không có dữ liệu thì trả về null thay vì lỗi. 400 là khi id trên URL không phải số
const nullIfNotFound = (error) => {
  if ([400, 404].includes(error.response?.status)) return null;
  throw error;
};

export { getErrorMessage, getFieldErrors, nullIfNotFound };
