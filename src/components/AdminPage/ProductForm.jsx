import { useState } from "react";
import { createProduct } from "@/apis/productsService.js";
import FormField from "@components/FormField/FormField.jsx";
import AdminForm from "./AdminForm.jsx";
import styles from "./styles.module.scss";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // giới hạn của backend

function ProductForm({ categories, categoriesError }) {
  const [imageError, setImageError] = useState(null);

  const checkImage = (event) => {
    const file = event.target.files[0];
    const message = file?.size > MAX_IMAGE_SIZE ? "The image must be 5MB or smaller" : "";
    event.target.setCustomValidity(message); // chặn gửi form
    setImageError(message);
  };

  const handleSubmit = async (formData) => {
    const product = await createProduct(formData);
    return `Created "${product.name}" (ID ${product.id})`;
  };

  return (
    <AdminForm title="New product" submitLabel="Create product" onSubmit={handleSubmit}>
      {(errors) => (
        <>
          <FormField
            label="Name"
            name="name"
            minLength={3}
            maxLength={100}
            required
            error={errors.name}
          />
          <div className={styles.columns}>
            <FormField
              label="Brand"
              name="brand"
              minLength={2}
              maxLength={100}
              required
              error={errors.brand}
            />
            <FormField
              label="Category"
              name="categoryId"
              as="select"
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
              type="number"
              min="1"
              max="99999999"
              required
              error={errors.price}
            />
            <FormField
              label="Quantity"
              name="quantity"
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
            as="textarea"
            maxLength={2000}
            error={errors.description}
          />
          <FormField
            label="Image"
            name="image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            required
            onChange={checkImage}
            error={imageError || errors.image || errors.imageTypeValid}
            hint="JPEG, PNG or WebP, up to 5MB"
          />
        </>
      )}
    </AdminForm>
  );
}

export default ProductForm;
