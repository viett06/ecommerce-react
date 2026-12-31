import {
  NEXT_ORDER_STATUSES,
  ORDER_STATUSES,
  PAYMENT_STATUSES,
} from "@/utils/orderOptions.js";
import Button from "@components/Button/Button.jsx";
import FormField from "@components/FormField/FormField.jsx";
import styles from "./styles.module.scss";

function OrderStatusForm({ order, isSubmitting, onSubmit }) {
  const { form, columns } = styles;
  const { status, paymentResponse: payment } = order;
  const nextStatuses = NEXT_ORDER_STATUSES[status];
  if (!nextStatuses) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.target));
    // Đã trả tiền rồi thì form không có ô paymentStatus, gửi lại trạng thái cũ vì backend bắt buộc
    onSubmit({ paymentStatus: payment.status, ...values });
  };

  return (
    <form className={form} onSubmit={handleSubmit}>
      <h2>Cập nhật đơn hàng</h2>
      <div className={columns}>
        <FormField label="Trạng thái đơn" name="orderStatus" as="select">
          {nextStatuses.map((next) => (
            <option key={next} value={next}>
              {ORDER_STATUSES[next]}
            </option>
          ))}
        </FormField>
        {payment.status === "PENDING" && (
          <FormField label="Trạng thái thanh toán" name="paymentStatus" as="select">
            {["PENDING", "COMPLETED"].map((value) => (
              <option key={value} value={value}>
                {PAYMENT_STATUSES[value]}
              </option>
            ))}
          </FormField>
        )}
      </div>
      <FormField label="Ghi chú" name="note" hint="Khách hàng xem được ghi chú này" />
      <Button content="Cập nhật đơn" type="submit" disabled={isSubmitting} />
    </form>
  );
}

export default OrderStatusForm;
