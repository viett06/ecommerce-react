import { useEffect, useState } from "react";
import { getErrorMessage } from "@/apis/errors.js";
import { getCategories } from "@/apis/productsService.js";
import MainLayout from "@components/Layout/Layout.jsx";
import PageTitle from "@components/PageTitle/PageTitle.jsx";
import CategoryForm from "./CategoryForm.jsx";
import OrderStatusForm from "./OrderStatusForm.jsx";
import PaymentForm from "./PaymentForm.jsx";
import ProductForm from "./ProductForm.jsx";
import styles from "./styles.module.scss";

function AdminPage() {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);

  const loadCategories = () =>
    getCategories()
      .then((data) => {
        setCategories(data);
        setError(null);
      })
      .catch(setError);

  useEffect(() => {
    loadCategories();
  }, []);

  return (
    <MainLayout>
      <PageTitle>Admin</PageTitle>
      <div className={styles.container}>
        <ProductForm
          categories={categories}
          categoriesError={error && getErrorMessage(error)}
        />
        <CategoryForm onCreated={loadCategories} />
        <OrderStatusForm />
        <PaymentForm />
      </div>
    </MainLayout>
  );
}

export default AdminPage;
