import { confirmPayment } from "@/apis/ordersService.js";
import FormField from "@components/FormField/FormField.jsx";
import AdminForm from "./AdminForm.jsx";

function PaymentForm() {
  const handleSubmit = async (formData) => {
    const paymentId = formData.get("paymentId");
    await confirmPayment(paymentId);
    return `Payment ${paymentId} confirmed`;
  };

  return (
    <AdminForm title="Confirm a payment" submitLabel="Confirm payment" onSubmit={handleSubmit}>
      {() => (
        <FormField
          label="Payment ID"
          name="paymentId"
          type="number"
          min="1"
          required
          hint="For cash on delivery and bank transfers, after you have received the money"
        />
      )}
    </AdminForm>
  );
}

export default PaymentForm;
