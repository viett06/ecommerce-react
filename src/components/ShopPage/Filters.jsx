import { useState } from "react";
import classNames from "classnames";
import Button from "@components/Button/Button.jsx";
import FormField from "@components/FormField/FormField.jsx";
import styles from "./styles.module.scss";

// Tìm theo từ khóa nằm ở header
function Filters({ filters, options, onApply }) {
  const { filterBox, toggleBtn, form, closedForm, priceRange, checkbox } = styles;
  const [error, setError] = useState(null);
  // Chỉ có tác dụng trên màn hình nhỏ, màn hình lớn luôn hiện bộ lọc
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.target));
    const { minPrice, maxPrice } = values;
    if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
      setError("Phải lớn hơn giá thấp nhất");
      return;
    }
    setError(null);
    onApply({ ...values, inStock: values.inStock ?? "" });
  };

  return (
    <div className={filterBox}>
      <button
        type="button"
        className={toggleBtn}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        Bộ lọc <span aria-hidden="true">{isOpen ? "–" : "+"}</span>
      </button>
      <form
        className={classNames(form, { [closedForm]: !isOpen })}
        onSubmit={handleSubmit}
      >
        <FormField
          // options tải xong thì chọn lại giá trị trên URL
          key={`category-${options.categories.length}`}
          label="Danh mục"
          as="select"
          name="categoryId"
          defaultValue={filters.categoryId}
        >
          <option value="">Tất cả danh mục</option>
          {options.categories.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </FormField>
        <FormField
          key={`brand-${options.brands.length}`}
          label="Hãng"
          as="select"
          name="brand"
          defaultValue={filters.brand}
        >
          <option value="">Tất cả hãng</option>
          {options.brands.map((brand) => (
            <option key={brand}>{brand}</option>
          ))}
        </FormField>
        <div className={priceRange}>
          <FormField
            label="Giá từ (₫)"
            type="number"
            name="minPrice"
            min="0"
            defaultValue={filters.minPrice}
          />
          <FormField
            label="Đến (₫)"
            type="number"
            name="maxPrice"
            min="0"
            defaultValue={filters.maxPrice}
            error={error}
          />
        </div>
        <label className={checkbox}>
          <input
            type="checkbox"
            name="inStock"
            value="true"
            defaultChecked={filters.inStock === "true"}
          />
          Chỉ hiện hàng còn trong kho
        </label>
        <Button content="Lọc sản phẩm" type="submit" isFullWidth />
      </form>
    </div>
  );
}

export default Filters;
