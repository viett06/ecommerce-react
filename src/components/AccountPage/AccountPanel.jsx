import styles from "./styles.module.scss";

// Cột bên phải: tiêu đề, nút nhỏ ở góc (action) và khung nội dung. footer nằm dưới khung
function AccountPanel({ title, action, children, footer }) {
  const { panel, panelHeading, card } = styles;
  return (
    <section className={panel}>
      <div className={panelHeading}>
        <h1>{title}</h1>
        {action}
      </div>
      <div className={card}>{children}</div>
      {footer}
    </section>
  );
}

export default AccountPanel;
