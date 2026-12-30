import classNames from "classnames";
import Button from "@components/Button/Button.jsx";
import styles from "./styles.module.scss";

// Khung chung của mỗi phần trên trang chủ. action: nút dưới tiêu đề { content, to }
function Section({ id, title, description, action, isGray = false, children }) {
  const { section, gray, inner, heading } = styles;
  return (
    <section id={id} className={classNames(section, { [gray]: isGray })}>
      <div className={inner}>
        <div className={heading}>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
          {action && <Button {...action} isPrimary={false} />}
        </div>
        {children}
      </div>
    </section>
  );
}

export default Section;
