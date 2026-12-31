import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { getErrorMessage } from "@/apis/errors.js";
import { useToast } from "@/contexts/ToastContext.js";
import Button from "@components/Button/Button.jsx";
import Icon from "@components/Icon/Icon.jsx";
import Message from "@components/Message/Message.jsx";
import AccountPanel from "./AccountPanel.jsx";
import OrderStats from "./OrderStats.jsx";
import ProfileForm from "./ProfileForm.jsx";
import styles from "./styles.module.scss";

const FIELDS = [
  { icon: "user", label: "Họ và tên", name: "fullName" },
  { icon: "at", label: "Tên đăng nhập", name: "username" },
  { icon: "mail", label: "Email", name: "email" },
  { icon: "phone", label: "Số điện thoại", name: "phoneNumber" },
  { icon: "pin", label: "Địa chỉ", name: "address" },
];

function AccountPage() {
  const { details, empty } = styles;
  const { profile, error, setProfile } = useOutletContext();
  const [isEditing, setIsEditing] = useState(false);
  const showToast = useToast();

  if (error) {
    return (
      <Message title="Không tải được tài khoản" description={getErrorMessage(error)} />
    );
  }
  if (!profile) return <Message title="Đang tải tài khoản..." />;

  if (isEditing) {
    return (
      <AccountPanel title="Chỉnh sửa thông tin">
        <ProfileForm
          profile={profile}
          onSaved={(data) => {
            setProfile(data);
            setIsEditing(false);
            showToast("Đã cập nhật thông tin tài khoản");
          }}
          onCancel={() => setIsEditing(false)}
        />
      </AccountPanel>
    );
  }

  return (
    <AccountPanel
      title="Thông tin tài khoản"
      action={
        <Button
          content={
            <>
              <Icon name="edit" size={16} />
              Chỉnh sửa
            </>
          }
          isPrimary={false}
          isSmall
          onClick={() => setIsEditing(true)}
        />
      }
      footer={<OrderStats />}
    >
      <dl className={details}>
        {FIELDS.map(({ icon, label, name }) => (
          <div key={name}>
            <dt>
              <Icon name={icon} size={16} strokeWidth={1.75} />
              {label}
            </dt>
            <dd>{profile[name] || <span className={empty}>Chưa cập nhật</span>}</dd>
          </div>
        ))}
      </dl>
    </AccountPanel>
  );
}

export default AccountPage;
