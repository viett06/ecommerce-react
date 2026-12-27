import styles from "./styles.module.scss";

// Dùng cho trạng thái trống, đang tải và lỗi. children là các nút bên dưới
function Message({ title, description, children }) {
  const { container, titles, des, actions } = styles;
  return (
    <div className={container} role="status">
      <p className={titles}>{title}</p>
      {description && <p className={des}>{description}</p>}
      {children && <div className={actions}>{children}</div>}
    </div>
  );
}

export default Message;
