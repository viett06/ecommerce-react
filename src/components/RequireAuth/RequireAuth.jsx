import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuth from "@components/hooks/useAuth.js";
import Message from "@components/Message/Message.jsx";

// Chưa đăng nhập thì sang trang đăng nhập, xong sẽ quay lại trang này
function RequireAuth({ adminOnly = false }) {
  const { user, isAdmin } = useAuth();
  const location = useLocation();

  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  if (adminOnly && !isAdmin) {
    return <Message title="This page is for administrators only" />;
  }
  return <Outlet />;
}

export default RequireAuth;
