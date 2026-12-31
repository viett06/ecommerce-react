import classNames from "classnames";
import Button from "@components/Button/Button.jsx";
import { HONEY_PAIR } from "./constants.js";
import styles from "./styles.module.scss";

// Hai dòng mật đặt cạnh nhau để dễ so sánh
function HoneyPair() {
  const { pair, panel, dark, panelImage, panelBody, localName } = styles;
  return (
    <section id="hai-dong-mat" className={pair} aria-label="Hai dòng mật Kyrgyzstan">
      {HONEY_PAIR.map(({ name, kyrgyzName, image, summary, facts, action }, index) => (
        <div key={name} className={classNames(panel, { [dark]: index === 1 })}>
          <div className={panelImage}>
            <img src={image} alt="" loading="lazy" />
          </div>
          <div className={panelBody}>
            <p className={localName} lang="ky">
              {kyrgyzName}
            </p>
            <h2>{name}</h2>
            <p>{summary}</p>
            <dl>
              {facts.map(([term, detail]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
            <Button {...action} isPrimary={false} />
          </div>
        </div>
      ))}
    </section>
  );
}

export default HoneyPair;
