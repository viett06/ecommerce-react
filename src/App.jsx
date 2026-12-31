import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import AppLayout from "@components/Layout/AppLayout.jsx";
import RequireAuth from "@components/RequireAuth/RequireAuth.jsx";
import HomePage from "@components/HomePage/HomePage.jsx";
import ShopPage from "@components/ShopPage/ShopPage.jsx";
import ArticlesPage from "@components/Articles/ArticlesPage.jsx";
import ArticlePage from "@components/Articles/ArticlePage.jsx";
import ProductDetail from "@components/ProductDetail/ProductDetail.jsx";
import LoginPage from "@components/Auth/LoginPage.jsx";
import RegisterPage from "@components/Auth/RegisterPage.jsx";
import ForgotPasswordPage from "@components/Auth/ForgotPasswordPage.jsx";
import CartPage from "@components/CartPage/CartPage.jsx";
import CheckoutPage from "@components/CheckoutPage/CheckoutPage.jsx";
import OrdersPage from "@components/OrdersPage/OrdersPage.jsx";
import OrderDetail from "@components/OrdersPage/OrderDetail.jsx";
import AccountLayout from "@components/AccountPage/AccountLayout.jsx";
import AccountPage from "@components/AccountPage/AccountPage.jsx";
import AdminOrdersPage from "@components/AdminPage/AdminOrdersPage.jsx";
import AdminOrderDetail from "@components/AdminPage/AdminOrderDetail.jsx";
import AdminProductsPage from "@components/AdminPage/AdminProductsPage.jsx";
import { NotFoundPage, ErrorPage } from "@components/Message/pages.jsx";
import CartProvider from "@/contexts/CartProvider.jsx";
import ToastProvider from "@/contexts/ToastProvider.jsx";

// Trang có dải màu chạy hết chiều ngang màn hình, AppLayout không chừa lề
const FULL_WIDTH = { isFullWidth: true };

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/", element: <HomePage />, handle: FULL_WIDTH },
      { path: "/shop", element: <ShopPage />, handle: FULL_WIDTH },
      { path: "/products/:productId", element: <ProductDetail />, handle: FULL_WIDTH },
      { path: "/cam-nang", element: <ArticlesPage />, handle: FULL_WIDTH },
      { path: "/cam-nang/:slug", element: <ArticlePage />, handle: FULL_WIDTH },
      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },
      { path: "/forgot-password", element: <ForgotPasswordPage /> },
      {
        element: <RequireAuth />,
        children: [
          { path: "/cart", element: <CartPage /> },
          { path: "/checkout", element: <CheckoutPage /> },
          { path: "/orders/:orderId", element: <OrderDetail /> },
          {
            element: <AccountLayout />,
            children: [
              { path: "/account", element: <AccountPage /> },
              { path: "/orders", element: <OrdersPage /> },
            ],
          },
        ],
      },
      {
        element: <RequireAuth adminOnly />,
        children: [
          { path: "/admin", element: <Navigate to="/admin/orders" replace /> },
          { path: "/admin/orders", element: <AdminOrdersPage /> },
          { path: "/admin/orders/:orderId", element: <AdminOrderDetail /> },
          { path: "/admin/products", element: <AdminProductsPage /> },
        ],
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </ToastProvider>
  );
}

export default App;
