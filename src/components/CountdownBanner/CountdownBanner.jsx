import styles from "./styles.module.scss";
import CountdownTimer from "@components/CountdownTimer/CountdownTimer.jsx";
import Button from "@components/Button/Button.jsx";
function CountdownBanner() {
  const { container, containerTimer, title, boxBtn } = styles;
  const targetDate = "2027-02-06T00:00:00"; // Mùng 1 Tết Đinh Mùi
  return (
    <div className={container}>
      <div className={containerTimer}>
        <CountdownTimer targetDate={targetDate} />
      </div>
      <p className={title}>The classics make a comeback</p>
      <div className={boxBtn}>
        <Button content="Buy now" to="/shop" />
      </div>
    </div>
  );
}

export default CountdownBanner;
