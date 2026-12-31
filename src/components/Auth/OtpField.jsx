import FormField from "@components/FormField/FormField.jsx";

function OtpField(props) {
  return (
    <FormField
      label="Mã 6 số"
      name="otpCode"
      inputMode="numeric"
      autoComplete="one-time-code"
      pattern="\d{6}"
      maxLength={6}
      title="Nhập 6 số bạn nhận được"
      required
      autoFocus
      {...props}
    />
  );
}

export default OtpField;
