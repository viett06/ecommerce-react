import honeycombImage from "@images/honeycomb.jpg";
import { QUESTIONS } from "./constants.js";
import Section from "./Section.jsx";
import styles from "./styles.module.scss";

function FaqSection() {
  const { faqLayout, faq } = styles;
  return (
    <Section id="cau-hoi" title="Câu hỏi thường gặp">
      <div className={faqLayout}>
        <img src={honeycombImage} alt="" loading="lazy" />
        <div className={faq}>
          {QUESTIONS.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

export default FaqSection;
