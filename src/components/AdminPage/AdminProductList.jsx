import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getErrorMessage } from "@/apis/errors.js";
import { deleteProduct, searchProducts } from "@/apis/productsService.js";
import { useToast } from "@/contexts/ToastContext.js";
import { formatPrice } from "@/utils/format.js";
import Button from "@components/Button/Button.jsx";
import FormField from "@components/FormField/FormField.jsx";
import Message from "@components/Message/Message.jsx";
import Pagination from "@components/Pagination/Pagination.jsx";
import useSubmit from "@components/hooks/useSubmit.js";
import styles from "./styles.module.scss";

const PAGE_SIZE = 10;

// version đổi thì tải lại danh sách
function AdminProductList({ version, onEdit, onDeleted }) {
  const { productSearch, productList, productRow, productInfo, rowActions } = styles;
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get("keyword") ?? "";
  const page = Math.max(1, Number.parseInt(searchParams.get("page"), 10) || 1);
  const showToast = useToast();
  const { run, isSubmitting } = useSubmit();
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  // Sản phẩm đang chờ bấm lần hai để xóa
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    let isActive = true;
    searchProducts({ keyword, page: page - 1, size: PAGE_SIZE })
      .then((data) => {
        if (!isActive) return;
        setResult(data);
        setError(null);
      })
      .catch((error) => isActive && setError(error));
    return () => {
      isActive = false;
    };
  }, [keyword, page, version]);

  const handleSearch = (event) => {
    event.preventDefault();
    const value = new FormData(event.target).get("keyword").trim();
    setSearchParams(value ? { keyword: value } : {});
  };

  const handleDelete = (product) =>
    run(async () => {
      try {
        await deleteProduct(product.id);
        showToast(`Deleted "${product.name}"`);
        onDeleted(product);
      } catch (error) {
        showToast(getErrorMessage(error), "error");
      }
      setDeletingId(null);
    });

  return (
    <section>
      <form key={keyword} className={productSearch} onSubmit={handleSearch}>
        <FormField
          label="Name, brand or description"
          type="search"
          name="keyword"
          defaultValue={keyword}
        />
        <Button content="Search" type="submit" />
      </form>

      {error && (
        <Message title="Cannot load the products" description={getErrorMessage(error)} />
      )}
      {!error && !result && <Message title="Loading products..." />}
      {!error && result?.content.length === 0 && <Message title="No products found" />}
      {!error && result && (
        <>
          <ul className={productList}>
            {result.content.map((product) => (
              <li key={product.id} className={productRow}>
                <img src={product.image} alt="" />
                <div className={productInfo}>
                  <strong>{product.name}</strong>
                  <span>
                    {product.brand} · {product.categoryName}
                  </span>
                </div>
                <span>{formatPrice(product.price)}</span>
                <span>{product.stockQuantity ?? 0} in stock</span>
                <div className={rowActions}>
                  {deletingId === product.id ? (
                    <>
                      <Button
                        content="Confirm delete"
                        disabled={isSubmitting}
                        onClick={() => handleDelete(product)}
                      />
                      <Button
                        content="Keep"
                        isPrimary={false}
                        disabled={isSubmitting}
                        onClick={() => setDeletingId(null)}
                      />
                    </>
                  ) : (
                    <>
                      <Button
                        content="Edit"
                        isPrimary={false}
                        aria-label={`Edit ${product.name}`}
                        onClick={() => onEdit(product)}
                      />
                      <Button
                        content="Delete"
                        isPrimary={false}
                        aria-label={`Delete ${product.name}`}
                        onClick={() => setDeletingId(product.id)}
                      />
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <Pagination
            page={page}
            totalPages={result.totalPages}
            onChange={(nextPage) =>
              setSearchParams({ ...(keyword && { keyword }), page: String(nextPage) })
            }
          />
        </>
      )}
    </section>
  );
}

export default AdminProductList;
