import classNames from "classnames";
import { updateProfile } from "@/apis/userService.js";
import Button from "@components/Button/Button.jsx";
import FormField from "@components/FormField/FormField.jsx";
import useSubmit from "@components/hooks/useSubmit.js";
import styles from "./styles.module.scss";

function ProfileForm({ profile, onSaved, onCancel }) {
  const { form, wide, note, actions, errors } = styles;
  const { run, isSubmitting, errorMessage, fieldErrors } = useSubmit();

  const handleSubmit = (event) => {
    event.preventDefault();
    const values = Object.fromEntries(
      Array.from(new FormData(event.target), ([name, value]) => [name, value.trim() || null])
    );
    run(async () => onSaved(await updateProfile(profile.userId, values)));
  };

  return (
    <form className={form} onSubmit={handleSubmit}>
      <FormField
        label="Họ và tên"
        name="fullName"
        autoComplete="name"
        maxLength={100}
        defaultValue={profile.fullName ?? ""}
        error={fieldErrors.fullName}
      />
      <FormField
        label="Số điện thoại"
        name="phoneNumber"
        type="tel"
        autoComplete="tel"
        maxLength={15}
        pattern="[+]?[0-9 .\-]{8,15}"
        title="Số điện thoại, ví dụ 0912345678"
        defaultValue={profile.phoneNumber ?? ""}
        error={fieldErrors.phoneNumber}
      />
      <div className={wide}>
        <FormField
          label="Địa chỉ"
          name="address"
          autoComplete="street-address"
          defaultValue={profile.address ?? ""}
          hint="Tự điền sẵn khi bạn đặt hàng"
          error={fieldErrors.address}
        />
      </div>
      <p className={classNames(note, wide)}>Tên đăng nhập và email không đổi được.</p>
      {errorMessage && (
        <p className={classNames(errors, wide)} role="alert">
          {errorMessage}
        </p>
      )}
      <div className={classNames(actions, wide)}>
        <Button content="Lưu thay đổi" type="submit" disabled={isSubmitting} />
        <Button
          content="Hủy"
          isPrimary={false}
          disabled={isSubmitting}
          onClick={onCancel}
        />
      </div>
    </form>
  );
}

export default ProfileForm;
