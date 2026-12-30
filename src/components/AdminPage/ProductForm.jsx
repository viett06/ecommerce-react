import { useState } from "react";
import { createProduct, updateProduct } from "@/apis/productsService.js";
import FormField from "@components/FormField/FormField.jsx";
import AdminForm from "./AdminForm.jsx";
import styles from "./styles.module.scss";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // giới hạn của backend

// Có product thì là form sửa, nơi gọi phải đặt key theo sản phẩm
function ProductForm({ product, categories, categoriesError, onSaved, onCancel }) {
  const [imageError, setImageError] = useState(null);

  const checkImage = (event) => {
    const file = event.target.files[0];
    const message = file?.size > MAX_IMAGE_SIZE ? "The image must be 5MB or smaller" : "";
    event.target.setCustomValidity(message); // chặn gửi form
    setImageError(message);
  };

  const handleSubmit = async (formData) => {
    if (!product) {
      const created = await createProduct(formData);
      onSaved();
      return `Created "${created.name}" (ID ${created.id})`;
    }
    // Không chọn ảnh mới thì trình duyệt gửi một file rỗng
    if (formData.get("image").size === 0) formData.delete("image");
    // Chỉ gửi tồn kho khi admin có sửa, để không ghi đè số vừa bị trừ vì có người đặt hàng
    if (Number(formData.get("quantity")) === product.stockQuantity) formData.delete("quantity");
    const updated = await updateProduct(product.id, formData);
    onSaved();
    return `Saved "${updated.name}"`;
  };

  return (
    <AdminForm
      title={product ? `Edit "${product.name}"` : "New product"}
      submitLabel={product ? "Save changes" : "Create product"}
      onSubmit={handleSubmit}
      onCancel={onCancel}
    >
      {(errors) => (
        <>
          <FormField
            label="Name"
            name="name"
            defaultValue={product?.name}
            minLength={3}
            maxLength={100}
            required
            error={errors.name}
          />
          <div className={styles.columns}>
            <FormField
              label="Brand"
              name="brand"
              defaultValue={product?.brand}
              minLength={2}
              maxLength={100}
              required
              error={errors.brand}
            />
            <FormField
              label="Category"
              // key: danh mục tải xong sau thì select mới chọn được giá trị ban đầu
              key={categories.length}
              name="categoryId"
              as="select"
              defaultValue={product?.categoryId}
              required
              error={categoriesError || errors.categoryId}
            >
              <option value="">Choose a category</option>
              {categories.map(({ id, name }) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </FormField>
            <FormField
              label="Price (₫)"
              name="price"
              defaultValue={product?.price}
              type="number"
              min="1"
              max="99999999"
              required
              error={errors.price}
            />
            <FormField
              label="Quantity"
              name="quantity"
              defaultValue={product?.stockQuantity}
              type="number"
              min="0"
              max="10000"
              required
              error={errors.quantity}
            />
          </div>
          <FormField
            label="Description"
            name="description"
            defaultValue={product?.description}
            as="textarea"
            maxLength={2000}
            error={errors.description}
          />
          <FormField
            label="Image"
            name="image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            required={!product}
            onChange={checkImage}
            error={imageError || errors.image || errors.imageTypeValid}
            hint={`JPEG, PNG or WebP, up to 5MB${product ? ". Leave empty to keep the current image" : ""}`}
          />
        </>
      )}
    </AdminForm>
  );
}

export default ProductForm;
