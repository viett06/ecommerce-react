import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { getUser } from "@/apis/userService.js";
import MainLayout from "@components/Layout/Layout.jsx";
import useAuth from "@components/hooks/useAuth.js";
import AccountSidebar from "./AccountSidebar.jsx";
import styles from "./styles.module.scss";

// Khung 2 cột chung của trang tài khoản và danh sách đơn hàng.
// Thông tin khách tải ở đây, để sửa tên xong thì lời chào bên trái cũng đổi theo
function AccountLayout() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isActive = true;
    getUser(user.userId)
      .then((data) => isActive && setProfile(data))
      .catch((error) => isActive && setError(error));
    return () => {
      isActive = false;
    };
  }, [user.userId]);

  return (
    <MainLayout>
      <div className={styles.layout}>
        <AccountSidebar
          name={profile?.fullName || user.username}
          joinedAt={profile?.createdAt}
        />
        <Outlet context={{ profile, error, setProfile }} />
      </div>
    </MainLayout>
  );
}

export default AccountLayout;
