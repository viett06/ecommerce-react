import Icon from "@components/Icon/Icon.jsx";
import { REASONS } from "./constants.js";
import Section from "./Section.jsx";
import styles from "./styles.module.scss";

function ReasonSection() {
  const { reasonGrid, reason } = styles;
  return (
    <Section title="Vì sao mua hàng của chúng tôi" isGray>
      <div className={reasonGrid}>
        {REASONS.map(({ icon, title, description }) => (
          <div key={title} className={reason}>
            <Icon name={icon} size={36} strokeWidth={1.4} />
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export default ReasonSection;
