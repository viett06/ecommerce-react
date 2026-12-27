import { updateOrderStatus } from "@/apis/ordersService.js";
import { ORDER_STATUSES, PAYMENT_STATUSES } from "@/utils/orderOptions.js";
import FormField from "@components/FormField/FormField.jsx";
import AdminForm from "./AdminForm.jsx";
import styles from "./styles.module.scss";

// Backend chỉ cho đi theo thứ tự: PENDING -> PROCESSING_FINISH -> SHIPPED -> DELIVERED, hoặc hủy
const NEXT_STATUSES = ["PROCESSING_FINISH", "SHIPPED", "DELIVERED", "CANCELLED"];
const PAYMENT_CHOICES = ["PENDING", "COMPLETED"];

function OrderStatusForm() {
  const handleSubmit = async (formData) => {
    const { orderId, ...changes } = Object.fromEntries(formData);
    await updateOrderStatus(orderId, changes);
    return `Order ${orderId} is now ${ORDER_STATUSES[changes.orderStatus].toLowerCase()}`;
  };

  return (
    <AdminForm title="Update an order" submitLabel="Update order" onSubmit={handleSubmit}>
      {() => (
        <>
          <FormField label="Order ID" name="orderId" type="number" min="1" required />
          <div className={styles.columns}>
            <FormField label="Order status" name="orderStatus" as="select">
              {NEXT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {ORDER_STATUSES[status]}
                </option>
              ))}
            </FormField>
            <FormField label="Payment status" name="paymentStatus" as="select">
              {PAYMENT_CHOICES.map((status) => (
                <option key={status} value={status}>
                  {PAYMENT_STATUSES[status]}
                </option>
              ))}
            </FormField>
          </div>
          <FormField label="Note" name="note" hint="The customer can see this" />
        </>
      )}
    </AdminForm>
  );
}

export default OrderStatusForm;
