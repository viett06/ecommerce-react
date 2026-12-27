import { useSyncExternalStore } from "react";
import { getSession, subscribe } from "@/apis/session.js";

// user: { userId, username, email, role }, hoặc null khi chưa đăng nhập
const useAuth = () => {
  const session = useSyncExternalStore(subscribe, getSession);
  const user = session?.user ?? null;
  return { user, isAdmin: user?.role === "ADMIN" };
};

export default useAuth;
