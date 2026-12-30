import { useSearchParams } from "react-router-dom";
import { getOrders } from "@/apis/ordersService.js";
import Button from "@components/Button/Button.jsx";
import MainLayout from "@components/Layout/Layout.jsx";
import Message from "@components/Message/Message.jsx";
import PageTitle from "@components/PageTitle/PageTitle.jsx";
import Notice from "./Notice.jsx";
import OrderList from "./OrderList.jsx";

function OrdersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number.parseInt(searchParams.get("page"), 10) || 1);

  return (
    <MainLayout>
      <PageTitle>My orders</PageTitle>
      {/* Backend chuyển về đây khi không xác minh được kết quả của cổng thanh toán */}
      {searchParams.get("payment_status") === "invalid" && (
        <Notice type="error">
          We couldn&apos;t verify the payment result. If you were charged, please contact
          the shop.
        </Notice>
      )}
      <OrderList
        key={page}
        fetchOrders={getOrders}
        page={page}
        basePath="/orders"
        empty={
          <Message title="No orders yet" description="Orders you place will appear here.">
            <Button content="Go to Shop" to="/shop" />
          </Message>
        }
        onPageChange={(nextPage) => setSearchParams({ page: String(nextPage) })}
      />
    </MainLayout>
  );
}

export default OrdersPage;
