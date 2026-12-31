import Button from "@components/Button/Button.jsx";
import FormField from "@components/FormField/FormField.jsx";
import styles from "./styles.module.scss";

function ShipmentForm({ shipment, isSubmitting, onSubmit }) {
  const { form, columns } = styles;

  const handleSubmit = (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.target));
    onSubmit({
      carrier: values.carrier.trim() || null,
      trackingNumber: values.trackingNumber.trim() || null,
      estimatedDelivery: values.estimatedDelivery || null,
    });
  };

  return (
    <form className={form} onSubmit={handleSubmit}>
      <h2>Giao hàng</h2>
      <div className={columns}>
        <FormField
          label="Đơn vị vận chuyển"
          name="carrier"
          maxLength={100}
          defaultValue={shipment.carrier ?? ""}
        />
        <FormField
          label="Mã vận đơn"
          name="trackingNumber"
          maxLength={50}
          defaultValue={shipment.trackingNumber ?? ""}
        />
      </div>
      <FormField
        label="Dự kiến giao"
        name="estimatedDelivery"
        type="date"
        defaultValue={shipment.estimatedDelivery ?? ""}
        hint="Khách hàng xem được các thông tin này"
      />
      <Button content="Lưu thông tin giao hàng" type="submit" disabled={isSubmitting} />
    </form>
  );
}

export default ShipmentForm;
