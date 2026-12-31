import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  completePasswordReset,
  sendPasswordResetOtp,
  startPasswordReset,
} from "@/apis/authService.js";
import Button from "@components/Button/Button.jsx";
import FormField from "@components/FormField/FormField.jsx";
import useAuth from "@components/hooks/useAuth.js";
import useSubmit from "@components/hooks/useSubmit.js";
import { useToast } from "@/contexts/ToastContext.js";
import AuthCard from "./AuthCard.jsx";
import OtpField from "./OtpField.jsx";
import OtpMethodButtons from "./OtpMethodButtons.jsx";

// Khách đã đăng nhập cũng vào đây từ trang tài khoản để đổi mật khẩu
function ForgotPasswordPage() {
  const { user } = useAuth();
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
    showToast("Đã đổi mật khẩu. Mời bạn đăng nhập lại.");
    navigate("/login");
  };

  const footer = user ? (
    <Link to="/account">Quay lại tài khoản</Link>
  ) : (
    <Link to="/login">Quay lại đăng nhập</Link>
  );

  if (!session) {
    return (
      <AuthCard
        title={user ? "Đổi mật khẩu" : "Đặt lại mật khẩu"}
        description="Nhập email của tài khoản để nhận mã xác nhận."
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
          defaultValue={user?.email}
          required
        />
        <Button
          content={isSubmitting ? "Đang xử lý..." : "Tiếp tục"}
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
        title="Xác minh tài khoản"
        description="Bạn muốn nhận mã bằng cách nào?"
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
      title="Đặt mật khẩu mới"
      description={`Mã đã được gửi tới ${sentTo === "SMS" ? "điện thoại" : "email"} của bạn và có hiệu lực trong 5 phút.`}
      error={errorMessage}
      onSubmit={handleComplete}
      footer={footer}
    >
      <OtpField key="otp" />
      <FormField
        key="newPassword"
        label="Mật khẩu mới"
        name="newPassword"
        type="password"
        autoComplete="new-password"
        minLength={8}
        maxLength={72}
        hint="Ít nhất 8 ký tự"
        required
      />
      <Button
        content={isSubmitting ? "Đang xử lý..." : "Đổi mật khẩu"}
        type="submit"
        isFullWidth
        disabled={isSubmitting}
      />
    </AuthCard>
  );
}

export default ForgotPasswordPage;
