import styles from "./styles.module.scss";
import { dataInfo } from "./constants.js";
import InfoCard from "./InfoCard/InfoCard.jsx";
function Info() {
  const { container, cards } = styles;
  return (
    <section className={container} aria-label="Cam kết">
      <div className={cards}>
        {dataInfo.map((item) => {
          return (
            <InfoCard
              key={item.title}
              title={item.title}
              des={item.description}
              icon={item.icon}
            />
          );
        })}
      </div>
    </section>
  );
}

export default Info;
