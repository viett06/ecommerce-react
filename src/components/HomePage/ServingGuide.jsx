import { Link } from "react-router-dom";
import MoreLabel from "@components/MoreLabel/MoreLabel.jsx";
import { SERVINGS } from "./constants.js";
import Section from "./Section.jsx";
import styles from "./styles.module.scss";

function ServingGuide() {
  const { servingGrid, serving, servingImage, more } = styles;
  return (
    <Section
      id="cach-dung"
      title="Mật ong trên bàn trà Kyrgyz"
      description="Khách đến nhà được mời ngồi quanh dastorkon, bàn trà đầy bánh, mật ong và mứt."
    >
      <div className={servingGrid}>
        {SERVINGS.map(({ image, title, description, link, keyword }) => (
          <Link
            key={title}
            to={`/shop?${new URLSearchParams({ keyword })}`}
            className={serving}
          >
            <span className={servingImage}>
              <img src={image} alt="" loading="lazy" />
            </span>
            <h3>{title}</h3>
            <p>{description}</p>
            <MoreLabel content={link} className={more} />
          </Link>
        ))}
      </div>
    </Section>
  );
}

export default ServingGuide;
