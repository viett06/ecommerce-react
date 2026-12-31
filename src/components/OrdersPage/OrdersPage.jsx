import { useSearchParams } from "react-router-dom";
import { getOrders } from "@/apis/ordersService.js";
import AccountPanel from "@components/AccountPage/AccountPanel.jsx";
import Button from "@components/Button/Button.jsx";
import Message from "@components/Message/Message.jsx";
import Notice from "./Notice.jsx";
import OrderList from "./OrderList.jsx";
import styles from "./styles.module.scss";

function OrdersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number.parseInt(searchParams.get("page"), 10) || 1);

  return (
    <AccountPanel title="Đơn hàng của tôi">
      {/* Backend chuyển về đây khi không xác minh được kết quả của cổng thanh toán */}
      {searchParams.get("payment_status") === "invalid" && (
        <Notice type="error">
          Chưa xác minh được kết quả thanh toán. Nếu bạn đã bị trừ tiền, vui lòng liên hệ
          cửa hàng.
        </Notice>
      )}
      <div className={styles.framed}>
        <OrderList
          key={page}
          fetchOrders={getOrders}
          page={page}
          basePath="/orders"
          empty={
            <Message title="Bạn chưa có đơn hàng nào" description="Đơn bạn đặt sẽ hiện ở đây.">
              <Button content="Xem sản phẩm" to="/shop" />
            </Message>
          }
          onPageChange={(nextPage) => setSearchParams({ page: String(nextPage) })}
        />
      </div>
    </AccountPanel>
  );
}

export default OrdersPage;
