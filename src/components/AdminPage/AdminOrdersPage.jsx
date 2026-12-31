import { useSearchParams } from "react-router-dom";
import { searchOrders } from "@/apis/ordersService.js";
import { ORDER_STATUSES } from "@/utils/orderOptions.js";
import Button from "@components/Button/Button.jsx";
import FormField from "@components/FormField/FormField.jsx";
import Message from "@components/Message/Message.jsx";
import OrderList from "@components/OrdersPage/OrderList.jsx";
import AdminLayout from "./AdminLayout.jsx";
import styles from "./styles.module.scss";

// Bộ lọc nằm trên URL, nên mở một đơn rồi bấm Back vẫn giữ nguyên
function AdminOrdersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const status = searchParams.get("status") ?? "";
  const keyword = searchParams.get("keyword") ?? "";
  const page = Math.max(1, Number.parseInt(searchParams.get("page"), 10) || 1);

  const handleSubmit = (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.target));
    setSearchParams(
      Object.entries({ ...values, keyword: values.keyword.trim() }).filter(
        ([, value]) => value
      )
    );
  };

  return (
    <AdminLayout title="Đơn hàng">
      {/* key: bấm Back thì các ô nhập cũng đổi theo URL */}
      <form key={`${status}|${keyword}`} className={styles.filters} onSubmit={handleSubmit}>
        <FormField
          label="Mã đơn, tên đăng nhập hoặc email"
          type="search"
          name="keyword"
          defaultValue={keyword}
        />
        <FormField
          label="Trạng thái"
          as="select"
          name="status"
          defaultValue={status}
          onChange={(event) => event.target.form.requestSubmit()}
        >
          <option value="">Tất cả trạng thái</option>
          {Object.entries(ORDER_STATUSES).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </FormField>
        <Button content="Tìm" type="submit" />
      </form>
      <OrderList
        key={searchParams.toString()}
        fetchOrders={searchOrders}
        page={page}
        status={status}
        keyword={keyword}
        basePath="/admin/orders"
        empty={<Message title="Không tìm thấy đơn hàng nào" />}
        onPageChange={(nextPage) => {
          const next = new URLSearchParams(searchParams);
          next.set("page", nextPage);
          setSearchParams(next);
        }}
      />
    </AdminLayout>
  );
}

export default AdminOrdersPage;
