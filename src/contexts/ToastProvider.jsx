import { useCallback, useRef, useState } from "react";
import classNames from "classnames";
import { ToastContext } from "./ToastContext.js";
import styles from "./toast.module.scss";

const DURATION = 4000;

function ToastProvider({ children }) {
  const { container, toast, error } = styles;
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(0);

  const showToast = useCallback((message, type = "success") => {
    const id = nextId.current++;
    setToasts((current) => [...current, { id, message, type }]);
    setTimeout(() => {
      setToasts((current) => current.filter((item) => item.id !== id));
    }, DURATION);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div className={container} role="status">
        {toasts.map(({ id, message, type }) => (
          <div
            key={id}
            className={classNames(toast, { [error]: type === "error" })}
          >
            {message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export default ToastProvider;
