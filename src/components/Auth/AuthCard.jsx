import styles from "./styles.module.scss";

function AuthCard({ title, description, error, onSubmit, children, footer }) {
  const { container, form, titles, des, errors, footers } = styles;
  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(Object.fromEntries(new FormData(event.target)));
  };
  return (
    <div className={container}>
      <h1 className={titles}>{title}</h1>
      {description && <p className={des}>{description}</p>}
      {error && (
        <p className={errors} role="alert">
          {error}
        </p>
      )}
      <form className={form} onSubmit={handleSubmit}>
        {children}
      </form>
      {footer && <div className={footers}>{footer}</div>}
    </div>
  );
}

export default AuthCard;
