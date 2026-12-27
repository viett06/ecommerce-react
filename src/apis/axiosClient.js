import axios from "axios";
import { clearSession, getSession, setSession } from "./session.js";

// Không đặt sẵn Content-Type: axios tự chọn JSON cho object và multipart cho FormData
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8089",
  timeout: 10000,
});

// skipAuth: API công khai. Gửi kèm token hết hạn thì backend trả 401 cả với API công khai
axiosClient.interceptors.request.use((config) => {
  const accessToken = getSession()?.accessToken;
  if (accessToken && !config.skipAuth) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// Nhiều request cùng bị 401 thì chỉ refresh một lần
let refreshing = null;
const refreshAccessToken = () => {
  const { refreshToken } = getSession();
  refreshing ??= axiosClient
    .post("/api/v1/auth/refresh", { refreshToken }, { skipAuth: true })
    .then(({ data }) => {
      // người dùng có thể vừa đăng xuất trong lúc chờ
      if (getSession()?.refreshToken === refreshToken) {
        setSession({ accessToken: data.accessToken, refreshToken });
      }
    })
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
};

// Access token chỉ sống 15 phút: gặp 401 thì lấy token mới rồi gửi lại request
axiosClient.interceptors.response.use(undefined, async (error) => {
  const { config, response } = error;
  const canRetry =
    response?.status === 401 && !config.skipAuth && !config.retried;
  if (!canRetry || !getSession()) throw error;

  try {
    await refreshAccessToken();
  } catch (refreshError) {
    if (refreshError.response?.status !== 401) throw refreshError;
    clearSession(); // refresh token cũng hết hạn, phải đăng nhập lại
    throw error;
  }
  return axiosClient({ ...config, retried: true });
});

export default axiosClient;
