import SITE from "@/config/site.js";
import Button from "@components/Button/Button.jsx";
import styles from "./styles.module.scss";

function ContactSection() {
  const { contact, inner, buttons } = styles;
  return (
    <section id="lien-he" className={contact}>
      <div className={inner}>
        <h2>Bạn chưa biết nên chọn hũ nào?</h2>
        <p>Liên hệ để được tư vấn về dòng mật, vùng hoa và dung tích phù hợp.</p>
        <div className={buttons}>
          <Button content={`Gọi ${SITE.hotline}`} href={SITE.hotlineUrl} isAccent />
          <Button
            content="Nhắn Zalo"
            href={SITE.zaloUrl}
            target="_blank"
            rel="noreferrer"
            isPrimary={false}
          />
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
