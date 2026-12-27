import { useToast } from "@/contexts/ToastContext.js";
import Button from "@components/Button/Button.jsx";
import useSubmit from "@components/hooks/useSubmit.js";
import styles from "./styles.module.scss";

// onSubmit nhận FormData và trả về lời báo thành công.
// children nhận lỗi của từng ô để hiện ngay dưới ô đó
function AdminForm({ title, submitLabel, onSubmit, children }) {
  const { form, errors } = styles;
  const showToast = useToast();
  const { run, isSubmitting, errorMessage, fieldErrors } = useSubmit();

  const handleSubmit = (event) => {
    event.preventDefault();
    const formElement = event.target;
    run(async () => {
      showToast(await onSubmit(new FormData(formElement)));
      formElement.reset();
    });
  };

  return (
    <form className={form} onSubmit={handleSubmit}>
      <h2>{title}</h2>
      {children(fieldErrors)}
      {errorMessage && (
        <p className={errors} role="alert">
          {errorMessage}
        </p>
      )}
      <Button
        content={isSubmitting ? "Please wait..." : submitLabel}
        type="submit"
        disabled={isSubmitting}
      />
    </form>
  );
}

export default AdminForm;
