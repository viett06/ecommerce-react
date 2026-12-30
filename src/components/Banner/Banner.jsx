import { useEffect, useState } from "react";
import classNames from "classnames";
import Button from "@components/Button/Button.jsx";
import Icon from "@components/Icon/Icon.jsx";
import { SLIDES } from "./constants.js";
import styles from "./styles.module.scss";

const SLIDE_DURATION = 9000;
const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Ảnh Kyrgyzstan trôi chậm làm nền, hũ mật đặt phía trước. Mỗi phần giới thiệu một nhóm sản phẩm
function Banner() {
  const { container, still, photo, activePhoto, inner, slide, activeSlide } = styles;
  const { text, eyebrow, titles, des, actions, productImage, caption } = styles;
  const { pauseBtn, tabs, activeTab } = styles;
  const [current, setCurrent] = useState(0);
  // Khách bấm nút dừng, hoặc máy đang bật chế độ giảm chuyển động
  const [isStopped, setIsStopped] = useState(prefersStill);
  // Tạm dừng tự chuyển khi khách đang rê chuột hoặc dùng bàn phím trong banner
  const [isHeld, setIsHeld] = useState(false);

  useEffect(() => {
    if (isStopped || isHeld) return;
    const timer = setTimeout(
      () => setCurrent((index) => (index + 1) % SLIDES.length),
      SLIDE_DURATION
    );
    return () => clearTimeout(timer);
  }, [current, isStopped, isHeld]);

  return (
    <section
      aria-label="Giới thiệu"
      onMouseEnter={() => setIsHeld(true)}
      onMouseLeave={() => setIsHeld(false)}
      onFocus={() => setIsHeld(true)}
      onBlur={() => setIsHeld(false)}
    >
      <div className={classNames(container, { [still]: isStopped })}>
        {SLIDES.map(({ background }, index) => (
          <img
            key={background}
            className={classNames(photo, { [activePhoto]: index === current })}
            src={background}
            alt=""
            fetchPriority={index === 0 ? "high" : "low"}
          />
        ))}
        <div className={inner}>
          {SLIDES.map(({ title, description, product, action, link, ...item }, index) => {
            const Title = index === 0 ? "h1" : "h2";
            return (
              // inert: không bấm Tab vào được các nút của phần đang ẩn
              <article
                key={title}
                className={classNames(slide, { [activeSlide]: index === current })}
                inert={index !== current}
              >
                <div className={text}>
                  <p className={eyebrow}>{item.eyebrow}</p>
                  <Title className={titles}>{title}</Title>
                  <p className={des}>{description}</p>
                  <div className={actions}>
                    <Button {...action} isAccent />
                    <Button {...link} isPrimary={false} />
                  </div>
                </div>
                <img className={productImage} src={product} alt="" />
              </article>
            );
          })}
        </div>
        <div className={caption}>
          <button
            type="button"
            className={pauseBtn}
            aria-label={isStopped ? "Chạy hoạt cảnh" : "Dừng hoạt cảnh"}
            onClick={() => setIsStopped(!isStopped)}
          >
            <Icon name={isStopped ? "play" : "pause"} size={14} />
          </button>
          <span>Ảnh nền: {SLIDES[current].place}</span>
        </div>
      </div>
      <div className={tabs}>
        {SLIDES.map(({ tab }, index) => (
          <button
            key={tab.title}
            type="button"
            className={classNames({ [activeTab]: index === current })}
            aria-pressed={index === current}
            onClick={() => setCurrent(index)}
          >
            <strong>{tab.title}</strong>
            <span>{tab.description}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
export default Banner;
