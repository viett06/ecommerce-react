import axiosClient from "./axiosClient.js";
import { clearSession, getSession, setSession } from "./session.js";

const PUBLIC = { skipAuth: true };

// Backend bắt buộc có mã thiết bị khi đăng nhập
const getDeviceFingerprint = () => {
  const key = "aodai.device";
  let id = localStorage.getItem(key);
  if (!id) {
    id = Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) =>
      byte.toString(16).padStart(2, "0")
    ).join("");
    localStorage.setItem(key, id);
  }
  return id;
};

// Đăng nhập xong khi nextStep là COMPLETE, các bước khác còn phải nhập OTP
const saveIfComplete = (auth) => {
  if (auth.nextStep === "COMPLETE" && auth.accessToken) setSession(auth);
  return auth;
};

const login = async ({ username, password }) => {
  const res = await axiosClient.post(
    "/api/v1/auth/login",
    { username, password, deviceFingerprint: getDeviceFingerprint() },
    PUBLIC
  );
  return saveIfComplete(res.data);
};

const sendLoginOtp = async (sessionToken, mfaType) => {
  const res = await axiosClient.post(
    "/api/v1/auth/mfa/select",
    { sessionToken, mfaType },
    PUBLIC
  );
  return res.data;
};

const verifyLoginOtp = async (sessionToken, otpCode) => {
  const res = await axiosClient.post(
    "/api/v1/auth/mfa/verify",
    { sessionToken, otpCode },
    PUBLIC
  );
  return saveIfComplete(res.data);
};

const startPasswordReset = async (email) => {
  const res = await axiosClient.post(
    "/api/v1/auth/forgot-password/initiate",
    { email },
    PUBLIC
  );
  return res.data;
};

const sendPasswordResetOtp = async (sessionToken, mfaType) => {
  const res = await axiosClient.post(
    "/api/v1/auth/forgot-password/select-mfa",
    { sessionToken, mfaType },
    PUBLIC
  );
  return res.data;
};

const completePasswordReset = async ({ sessionToken, otpCode, newPassword }) => {
  const res = await axiosClient.post(
    "/api/v1/auth/forgot-password/complete",
    { sessionToken, otpCode, newPassword },
    PUBLIC
  );
  clearSession(); // backend đã hủy đăng nhập ở mọi thiết bị
  return res.data;
};

// Xóa phiên trên máy trước, nên mất mạng vẫn đăng xuất được
const logout = async () => {
  const session = getSession();
  if (!session) return;
  clearSession();
  await axiosClient.post(
    "/api/v1/auth/logout",
    { refreshToken: session.refreshToken },
    {
      ...PUBLIC,
      headers: { Authorization: `Bearer ${session.accessToken}` },
    }
  );
};

export {
  login,
  sendLoginOtp,
  verifyLoginOtp,
  startPasswordReset,
  sendPasswordResetOtp,
  completePasswordReset,
  logout,
};
