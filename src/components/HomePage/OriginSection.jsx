import esparcetImage from "@images/esparcet.jpg";
import horsesImage from "@images/horses.jpg";
import yurtImage from "@images/yurt.jpg";
import { PLACES } from "./constants.js";
import styles from "./styles.module.scss";

const PHOTOS = [
  { image: yurtImage, caption: "Lều yurt ở thung lũng Altyn-Arashan, Kyrgyzstan" },
  { image: esparcetImage, caption: "Hoa esparcet, nguồn của mật ong trắng" },
  { image: horsesImage, caption: "Ngựa trên đồng cỏ Kyrgyzstan" },
];

// Vùng đất làm ra mật: ảnh thật và độ cao của từng nơi
function OriginSection() {
  const { origin, inner, originHeading, gallery, places, mainPlace } = styles;
  return (
    <section className={origin}>
      <div className={inner}>
        <div className={originHeading}>
          <h2>Đường lên đồng hoa</h2>
          <p>
            Hoa esparcet mọc dại trên cao nguyên At-Bashy. Mùa hè, khi băng trên hồ tan,
            người du mục cũng dắt ngựa và dựng lều yurt trên những đồng cỏ gọi là jailoo.
          </p>
        </div>
        <div className={gallery}>
          {PHOTOS.map(({ image, caption }) => (
            <figure key={caption}>
              <img src={image} alt="" loading="lazy" />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
        <ol className={places}>
          {PLACES.map(({ name, altitude, note, isMain }) => (
            <li key={name} className={isMain ? mainPlace : undefined}>
              <strong>{altitude.toLocaleString("vi-VN")} m</strong>
              <span>{name}</span>
              <small>{note}</small>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default OriginSection;
