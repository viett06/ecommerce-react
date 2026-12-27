import { useId } from "react";
import styles from "./styles.module.scss";

// as: "input" | "textarea" | "select". Với select, children là các option
function FormField({ label, error, hint, as = "input", ...props }) {
  const Control = as;
  const { container, labels, control, hints, errors } = styles;
  const id = useId();
  return (
    <div className={container}>
      <label className={labels} htmlFor={id}>
        {label}
      </label>
      <Control
        id={id}
        className={control}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? `${id}-note` : undefined}
        {...props}
      />
      {(error || hint) && (
        <span id={`${id}-note`} className={error ? errors : hints}>
          {error || hint}
        </span>
      )}
    </div>
  );
}

export default FormField;
