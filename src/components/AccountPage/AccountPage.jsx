import { useEffect, useState } from "react";
import { getErrorMessage } from "@/apis/errors.js";
import { getUser } from "@/apis/userService.js";
import { formatDate } from "@/utils/format.js";
import Button from "@components/Button/Button.jsx";
import MainLayout from "@components/Layout/Layout.jsx";
import Message from "@components/Message/Message.jsx";
import PageTitle from "@components/PageTitle/PageTitle.jsx";
import useAuth from "@components/hooks/useAuth.js";
import styles from "./styles.module.scss";

function AccountPage() {
  const { details, actions } = styles;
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

  if (error) {
    return <Message title="Cannot load your account" description={getErrorMessage(error)} />;
  }
  if (!profile) return <Message title="Loading your account..." />;

  const fields = [
    ["Username", profile.username],
    ["Full name", profile.fullName],
    ["Email", profile.email],
    ["Phone number", profile.phoneNumber],
    ["Address", profile.address],
    ["Member since", formatDate(profile.createdAt)],
  ];
  return (
    <MainLayout>
      <PageTitle>Account</PageTitle>
      <dl className={details}>
        {fields.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value || "Not provided"}</dd>
          </div>
        ))}
      </dl>
      <div className={actions}>
        <Button content="My orders" to="/orders" />
        <Button content="Reset password" to="/forgot-password" isPrimary={false} />
      </div>
    </MainLayout>
  );
}

export default AccountPage;
