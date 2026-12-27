import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { login, sendLoginOtp, verifyLoginOtp } from "@/apis/authService.js";
import Button from "@components/Button/Button.jsx";
import FormField from "@components/FormField/FormField.jsx";
import useAuth from "@components/hooks/useAuth.js";
import useSubmit from "@components/hooks/useSubmit.js";
import AuthCard from "./AuthCard.jsx";
import OtpField from "./OtpField.jsx";
import OtpMethodButtons from "./OtpMethodButtons.jsx";
import styles from "./styles.module.scss";

// 3 bước giống backend: mật khẩu -> chọn cách nhận mã -> nhập mã.
// Tài khoản tắt OTP thì xong ngay sau bước 1
function LoginPage() {
  const { user } = useAuth();
  const location = useLocation();
  const { run, isSubmitting, errorMessage } = useSubmit();
  const [credentials, setCredentials] = useState(null);
  const [session, setSession] = useState(null); // { token, methods }
  const [sentTo, setSentTo] = useState(null);

  // Đăng nhập xong, hoặc đã đăng nhập từ trước
  if (user) {
    const from = location.state?.from;
    return <Navigate to={from ?? "/"} state={from?.state} replace />;
  }

  const sendOtp = async (token, method) => {
    await sendLoginOtp(token, method);
    setSentTo(method);
  };

  const handleLogin = (values) =>
    run(async () => {
      const auth = await login(values);
      if (auth.nextStep === "COMPLETE") return;
      setCredentials(values);
      setSession({ token: auth.sessionToken, methods: auth.availableMfaTypes });
      if (auth.availableMfaTypes.length === 1) {
        await sendOtp(auth.sessionToken, auth.availableMfaTypes[0]);
      }
    });

  // Mỗi phiên của backend chỉ gửi mã một lần, nên gửi lại phải tạo phiên mới
  const handleResend = () =>
    run(async () => {
      const auth = await login(credentials);
      setSession({ token: auth.sessionToken, methods: auth.availableMfaTypes });
      await sendOtp(auth.sessionToken, sentTo);
    });

  const restart = () => {
    setCredentials(null);
    setSession(null);
    setSentTo(null);
  };

  if (!session) {
    return (
      <AuthCard
        title="Sign in"
        error={errorMessage}
        onSubmit={handleLogin}
        footer={
          <>
            <Link to="/forgot-password">Forgot your password?</Link>
            <Link to="/register" state={location.state}>
              Create an account
            </Link>
          </>
        }
      >
        <FormField
          key="username"
          label="Username"
          name="username"
          autoComplete="username"
          defaultValue={location.state?.username}
          minLength={3}
          maxLength={50}
          required
        />
        <FormField
          key="password"
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          minLength={8}
          required
        />
        <Button
          content={isSubmitting ? "Signing in..." : "Sign in"}
          type="submit"
          isFullWidth
          disabled={isSubmitting}
        />
      </AuthCard>
    );
  }

  const footer = (
    <button type="button" className={styles.linkBtn} onClick={restart}>
      Use another account
    </button>
  );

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
      title="Enter your code"
      description={`We sent a code to your ${sentTo === "SMS" ? "phone" : "email"}. It expires in 5 minutes.`}
      error={errorMessage}
      onSubmit={({ otpCode }) => run(() => verifyLoginOtp(session.token, otpCode))}
      footer={
        <>
          <button
            type="button"
            className={styles.linkBtn}
            disabled={isSubmitting}
            onClick={handleResend}
          >
            Send a new code
          </button>
          {footer}
        </>
      }
    >
      <OtpField />
      <Button
        content={isSubmitting ? "Please wait..." : "Verify"}
        type="submit"
        isFullWidth
        disabled={isSubmitting}
      />
    </AuthCard>
  );
}

export default LoginPage;
