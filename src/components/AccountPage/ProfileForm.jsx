import { updateProfile } from "@/apis/userService.js";
import Button from "@components/Button/Button.jsx";
import FormField from "@components/FormField/FormField.jsx";
import useSubmit from "@components/hooks/useSubmit.js";
import styles from "./styles.module.scss";

function ProfileForm({ profile, onSaved, onCancel }) {
  const { form, actions, errors } = styles;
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
        label="Full name"
        name="fullName"
        autoComplete="name"
        maxLength={100}
        defaultValue={profile.fullName ?? ""}
        error={fieldErrors.fullName}
      />
      <FormField
        label="Phone number"
        name="phoneNumber"
        type="tel"
        autoComplete="tel"
        maxLength={15}
        pattern="[+]?[0-9 .\-]{8,15}"
        title="A phone number, for example 0912345678"
        defaultValue={profile.phoneNumber ?? ""}
        error={fieldErrors.phoneNumber}
      />
      <FormField
        label="Address"
        name="address"
        autoComplete="street-address"
        defaultValue={profile.address ?? ""}
        hint="Filled in for you at checkout"
        error={fieldErrors.address}
      />
      {errorMessage && (
        <p className={errors} role="alert">
          {errorMessage}
        </p>
      )}
      <div className={actions}>
        <Button content="Save" type="submit" disabled={isSubmitting} />
        <Button
          content="Cancel"
          isPrimary={false}
          disabled={isSubmitting}
          onClick={onCancel}
        />
      </div>
    </form>
  );
}

export default ProfileForm;
