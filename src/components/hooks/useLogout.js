import { useNavigate } from "react-router-dom";
import { logout } from "@/apis/authService.js";

// Dùng chung cho menu ở đầu trang và cột bên trái của trang tài khoản
const useLogout = () => {
  const navigate = useNavigate();

  return async () => {
    // flushSync: rời trang hiện tại xong mới xóa phiên, nếu không RequireAuth sẽ đẩy sang trang đăng nhập
    await navigate("/", { flushSync: true });
    // Phiên trên máy này đã xóa rồi, máy chủ không trả lời cũng không sao
    logout().catch(() => {});
  };
};

export default useLogout;
