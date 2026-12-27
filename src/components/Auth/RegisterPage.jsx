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
    showToast("Account created. Please sign in.");
    navigate("/login", { state: { ...location.state, username: values.username } });
  };

  const hasFieldErrors = Object.keys(fieldErrors).length > 0;
  return (
    <AuthCard
      title="Create an account"
      error={hasFieldErrors ? null : errorMessage}
      onSubmit={handleSubmit}
      footer={
        <Link to="/login" state={location.state}>
          Already have an account? Sign in
        </Link>
      }
    >
      <FormField
        label="Username"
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
        hint="Your sign-in codes will be sent here"
        error={fieldErrors.email}
      />
      <FormField
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={8}
        maxLength={72}
        required
        hint="At least 8 characters"
        error={fieldErrors.password}
      />
      <FormField
        label="Confirm password"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        required
        error={isMismatch ? "Passwords do not match" : fieldErrors.passwordMatch}
      />
      <FormField
        label="Full name (optional)"
        name="fullName"
        autoComplete="name"
        maxLength={100}
        error={fieldErrors.fullName}
      />
      <FormField
        label="Phone number (optional)"
        name="phoneNumber"
        type="tel"
        autoComplete="tel"
        maxLength={15}
        error={fieldErrors.phoneNumber}
      />
      <FormField
        label="Address (optional)"
        name="address"
        autoComplete="street-address"
        error={fieldErrors.address}
      />
      <Button
        content={isSubmitting ? "Creating..." : "Create account"}
        type="submit"
        isFullWidth
        disabled={isSubmitting}
      />
    </AuthCard>
  );
}

export default RegisterPage;
