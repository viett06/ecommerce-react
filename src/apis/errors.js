// Lỗi kiểm tra dữ liệu của backend có dạng { tênTrường: "nội dung lỗi" }, các lỗi khác là { message }
const getFieldErrors = (error) => {
  const { status, data } = error.response ?? {};
  const isFieldErrors =
    status === 400 && data && typeof data === "object" && !data.message && !data.timestamp;
  return isFieldErrors ? data : {};
};

const getErrorMessage = (error) => {
  if (!error.response) {
    return "Không kết nối được máy chủ. Vui lòng kiểm tra mạng rồi thử lại.";
  }
  const { status, data } = error.response;
  if (typeof data?.message === "string" && data.message) return data.message;

  const fieldErrors = Object.values(getFieldErrors(error));
  if (fieldErrors.length > 0) return fieldErrors.join(". ");
  if (status === 401) return "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.";
  if (status === 403) return "Bạn không có quyền thực hiện việc này.";
  if (status === 413) return "File quá lớn.";
  return "Có lỗi xảy ra. Vui lòng thử lại sau.";
};

// Dùng với .catch(): không có dữ liệu thì trả về null thay vì lỗi. 400 là khi id trên URL không phải số
const nullIfNotFound = (error) => {
  if ([400, 404].includes(error.response?.status)) return null;
  throw error;
};

export { getErrorMessage, getFieldErrors, nullIfNotFound };
