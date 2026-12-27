import classNames from "classnames";
import styles from "./styles.module.scss";

// type: "info" | "success" | "error"
function Notice({ type = "info", children }) {
  const { notice, success, failure } = styles;
  return (
    <p
      className={classNames(notice, {
        [success]: type === "success",
        [failure]: type === "error",
      })}
      role="status"
    >
      {children}
    </p>
  );
}

export default Notice;
