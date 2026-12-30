import Button from "@components/Button/Button.jsx";
import Message from "./Message.jsx";

function NotFoundPage() {
  return (
    <Message title="Không tìm thấy trang này">
      <Button content="Xem sản phẩm" to="/shop" />
    </Message>
  );
}

function ErrorPage() {
  return (
    <Message
      title="Có lỗi xảy ra"
      description="Vui lòng tải lại trang rồi thử lại."
    >
      <Button content="Tải lại" onClick={() => window.location.reload()} />
    </Message>
  );
}

export { NotFoundPage, ErrorPage };
