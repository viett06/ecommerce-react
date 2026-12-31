import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { register } from "@/apis/userService.js";
import Button from "@components/Button/Button.jsx";
import FormField from "@components/FormField/FormField.jsx";
import useAuth from "@components/hooks/useAuth.js";
import useSubmit from "@components/hooks/useSubmit.js";
import { useToast } from "@/contexts/ToastContext.js";
import AuthCard from "./AuthCard.jsx";

function RegisterPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const showToast = useToast();
  const { run, isSubmitting, errorMessage, fieldErrors } = useSubmit();
  const [isMismatch, setIsMismatch] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (values) => {
    const mismatch = values.password !== values.confirmPassword;
    setIsMismatch(mismatch);
    if (mismatch) return;

    const isDone = await run(() => register(values));
    if (!isDone) return;
    showToast("Đã tạo tài khoản. Mời bạn đăng nhập.");
    navigate("/login", { state: { ...location.state, username: values.username } });
  };

  const hasFieldErrors = Object.keys(fieldErrors).length > 0;
  return (
    <AuthCard
      title="Tạo tài khoản"
      error={hasFieldErrors ? null : errorMessage}
      onSubmit={handleSubmit}
      footer={
        <Link to="/login" state={location.state}>
          Đã có tài khoản? Đăng nhập
        </Link>
      }
    >
      <FormField
        label="Tên đăng nhập"
        name="username"
        autoComplete="username"
        minLength={3}
        maxLength={50}
        required
        error={fieldErrors.username}
      />
      <FormField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        maxLength={100}
        required
        hint="Mã đăng nhập sẽ được gửi tới đây"
        error={fieldErrors.email}
      />
      <FormField
        label="Mật khẩu"
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={8}
        maxLength={72}
        required
        hint="Ít nhất 8 ký tự"
        error={fieldErrors.password}
      />
      <FormField
        label="Nhập lại mật khẩu"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        required
        error={isMismatch ? "Hai mật khẩu không giống nhau" : fieldErrors.passwordMatch}
      />
      <FormField
        label="Họ và tên (không bắt buộc)"
        name="fullName"
        autoComplete="name"
        maxLength={100}
        error={fieldErrors.fullName}
      />
      <FormField
        label="Số điện thoại (không bắt buộc)"
        name="phoneNumber"
        type="tel"
        autoComplete="tel"
        maxLength={15}
        error={fieldErrors.phoneNumber}
      />
      <FormField
        label="Địa chỉ (không bắt buộc)"
        name="address"
        autoComplete="street-address"
        error={fieldErrors.address}
      />
      <Button
        content={isSubmitting ? "Đang tạo..." : "Tạo tài khoản"}
        type="submit"
        isFullWidth
        disabled={isSubmitting}
      />
    </AuthCard>
  );
}

export default RegisterPage;
