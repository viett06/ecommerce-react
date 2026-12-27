import Button from "@components/Button/Button.jsx";
import Message from "./Message.jsx";

function NotFoundPage() {
  return (
    <Message title="Page not found">
      <Button content="Go to Shop" to="/shop" />
    </Message>
  );
}

function ErrorPage() {
  return (
    <Message
      title="Something went wrong"
      description="Please reload the page and try again."
    >
      <Button content="Reload" onClick={() => window.location.reload()} />
    </Message>
  );
}

export { NotFoundPage, ErrorPage };
