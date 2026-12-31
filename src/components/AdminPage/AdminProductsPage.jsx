import { useEffect, useRef, useState } from "react";
import { getErrorMessage } from "@/apis/errors.js";
import { getCategories } from "@/apis/productsService.js";
import AdminLayout from "./AdminLayout.jsx";
import AdminProductList from "./AdminProductList.jsx";
import CategoryForm from "./CategoryForm.jsx";
import ProductForm from "./ProductForm.jsx";
import styles from "./styles.module.scss";

function AdminProductsPage() {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null);
  const [version, setVersion] = useState(0);
  const formsRef = useRef(null);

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

  const handleSaved = () => {
    setEditing(null);
    setVersion((current) => current + 1);
  };

  const handleEdit = (product) => {
    setEditing(product);
    formsRef.current.scrollIntoView({ behavior: "smooth" });
  };

  const handleDeleted = (product) => {
    // Đang sửa đúng sản phẩm vừa xóa thì đóng form sửa
    if (editing?.id === product.id) setEditing(null);
    setVersion((current) => current + 1);
  };

  return (
    <AdminLayout title="Sản phẩm">
      <div className={styles.container} ref={formsRef}>
        <ProductForm
          key={editing?.id ?? "new"}
          product={editing}
          onSaved={handleSaved}
          onCancel={editing ? () => setEditing(null) : undefined}
          categories={categories}
          categoriesError={error && getErrorMessage(error)}
        />
        <CategoryForm onCreated={loadCategories} />
      </div>
      <h2 className={styles.listTitle}>Tất cả sản phẩm</h2>
      <AdminProductList version={version} onEdit={handleEdit} onDeleted={handleDeleted} />
    </AdminLayout>
  );
}

export default AdminProductsPage;
