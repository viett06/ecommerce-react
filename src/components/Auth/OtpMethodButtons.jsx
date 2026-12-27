import Button from "@components/Button/Button.jsx";

const LABELS = { EMAIL: "Send code by email", SMS: "Send code by SMS" };

function OtpMethodButtons({ methods, disabled, onSelect }) {
  return methods.map((method, index) => (
    <Button
      key={method}
      content={LABELS[method] ?? method}
      isPrimary={index === 0}
      isFullWidth
      disabled={disabled}
      onClick={() => onSelect(method)}
    />
  ));
}

export default OtpMethodButtons;
