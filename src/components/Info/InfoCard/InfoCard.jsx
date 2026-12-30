import Icon from "@components/Icon/Icon.jsx";
import styles from "../styles.module.scss";
function InfoCard({ title, des, icon }) {
  const { containerCard, containerContent } = styles;
  return (
    <div className={containerCard}>
      <Icon name={icon} size={32} strokeWidth={1.5} />
      <div className={containerContent}>
        <strong>{title}</strong>
        <small>{des}</small>
      </div>
    </div>
  );
}

export default InfoCard;
