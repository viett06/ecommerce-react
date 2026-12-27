import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "@components/Layout/AppLayout.jsx";
import RequireAuth from "@components/RequireAuth/RequireAuth.jsx";
import HomePage from "@components/HomePage/HomePage.jsx";
import ShopPage from "@components/ShopPage/ShopPage.jsx";
import ProductDetail from "@components/ProductDetail/ProductDetail.jsx";
import LoginPage from "@components/Auth/LoginPage.jsx";
import RegisterPage from "@components/Auth/RegisterPage.jsx";
import ForgotPasswordPage from "@components/Auth/ForgotPasswordPage.jsx";
import CartPage from "@components/CartPage/CartPage.jsx";
import CheckoutPage from "@components/CheckoutPage/CheckoutPage.jsx";
import OrdersPage from "@components/OrdersPage/OrdersPage.jsx";
import OrderDetail from "@components/OrdersPage/OrderDetail.jsx";
import AccountPage from "@components/AccountPage/AccountPage.jsx";
import AdminPage from "@components/AdminPage/AdminPage.jsx";
import { NotFoundPage, ErrorPage } from "@components/Message/pages.jsx";
import CartProvider from "@/contexts/CartProvider.jsx";
import ToastProvider from "@/contexts/ToastProvider.jsx";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/shop", element: <ShopPage /> },
      { path: "/products/:productId", element: <ProductDetail /> },
      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },
      { path: "/forgot-password", element: <ForgotPasswordPage /> },
      {
        element: <RequireAuth />,
        children: [
          { path: "/cart", element: <CartPage /> },
          { path: "/checkout", element: <CheckoutPage /> },
          { path: "/orders", element: <OrdersPage /> },
          { path: "/orders/:orderId", element: <OrderDetail /> },
          { path: "/account", element: <AccountPage /> },
        ],
      },
      {
        element: <RequireAuth adminOnly />,
        children: [{ path: "/admin", element: <AdminPage /> }],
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
