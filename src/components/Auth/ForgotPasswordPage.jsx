import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  completePasswordReset,
  sendPasswordResetOtp,
  startPasswordReset,
} from "@/apis/authService.js";
import Button from "@components/Button/Button.jsx";
import FormField from "@components/FormField/FormField.jsx";
import useSubmit from "@components/hooks/useSubmit.js";
import { useToast } from "@/contexts/ToastContext.js";
import AuthCard from "./AuthCard.jsx";
import OtpField from "./OtpField.jsx";
import OtpMethodButtons from "./OtpMethodButtons.jsx";

function ForgotPasswordPage() {
  const navigate = useNavigate();
  const showToast = useToast();
  const { run, isSubmitting, errorMessage } = useSubmit();
  const [session, setSession] = useState(null); // { token, methods }
  const [sentTo, setSentTo] = useState(null);

  const sendOtp = async (token, method) => {
    await sendPasswordResetOtp(token, method);
    setSentTo(method);
  };

  const handleStart = ({ email }) =>
    run(async () => {
      const { sessionToken, availableMfaTypes } = await startPasswordReset(email);
      setSession({ token: sessionToken, methods: availableMfaTypes });
      if (availableMfaTypes.length === 1) {
        await sendOtp(sessionToken, availableMfaTypes[0]);
      }
    });

  const handleComplete = async ({ otpCode, newPassword }) => {
    const isDone = await run(() =>
      completePasswordReset({ sessionToken: session.token, otpCode, newPassword })
    );
    if (!isDone) return;
    showToast("Password changed. Please sign in.");
    navigate("/login");
  };

  const footer = <Link to="/login">Back to sign in</Link>;

  if (!session) {
    return (
      <AuthCard
        title="Reset your password"
        description="Enter the email of your account and we will send you a code."
        error={errorMessage}
        onSubmit={handleStart}
        footer={footer}
      >
        <FormField
          key="email"
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
        <Button
          content={isSubmitting ? "Please wait..." : "Continue"}
          type="submit"
          isFullWidth
          disabled={isSubmitting}
        />
      </AuthCard>
    );
  }

  if (!sentTo) {
    return (
      <AuthCard
        title="Verify it's you"
        description="How would you like to receive your code?"
        error={errorMessage}
        onSubmit={() => {}}
        footer={footer}
      >
        <OtpMethodButtons
          methods={session.methods}
          disabled={isSubmitting}
          onSelect={(method) => run(() => sendOtp(session.token, method))}
        />
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Choose a new password"
      description={`We sent a code to your ${sentTo === "SMS" ? "phone" : "email"}. It expires in 5 minutes.`}
      error={errorMessage}
      onSubmit={handleComplete}
      footer={footer}
    >
      <OtpField key="otp" />
      <FormField
        key="newPassword"
        label="New password"
        name="newPassword"
        type="password"
        autoComplete="new-password"
        minLength={8}
        maxLength={72}
        hint="At least 8 characters"
        required
      />
      <Button
        content={isSubmitting ? "Please wait..." : "Change password"}
        type="submit"
        isFullWidth
        disabled={isSubmitting}
      />
    </AuthCard>
  );
}

export default ForgotPasswordPage;
