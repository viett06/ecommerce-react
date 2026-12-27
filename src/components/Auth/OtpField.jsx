import FormField from "@components/FormField/FormField.jsx";

function OtpField(props) {
  return (
    <FormField
      label="6-digit code"
      name="otpCode"
      inputMode="numeric"
      autoComplete="one-time-code"
      pattern="\d{6}"
      maxLength={6}
      title="Enter the 6 digits you received"
      required
      autoFocus
      {...props}
    />
  );
}

export default OtpField;
