import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Button from "@components/Button/Button.jsx";
import FormField from "@components/FormField/FormField.jsx";
import styles from "./styles.module.scss";

function Filters({ filters, options, onApply }) {
  const { form, priceRange, checkbox } = styles;
  const [error, setError] = useState(null);
  const formRef = useRef(null);
  const location = useLocation();

  // Bấm "Search" trên header
  useEffect(() => {
    if (location.state?.focusSearch) formRef.current.elements.keyword.focus();
  }, [location]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.target));
    const { minPrice, maxPrice } = values;
    if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
      setError("Must not be lower than the minimum price");
      return;
    }
    setError(null);
    onApply({
      ...values,
      keyword: values.keyword.trim(),
      inStock: values.inStock ?? "",
    });
  };

  return (
    <form ref={formRef} className={form} onSubmit={handleSubmit}>
      <FormField
        label="Search"
        type="search"
        name="keyword"
        defaultValue={filters.keyword}
      />
      <FormField
        // options tải xong thì chọn lại giá trị trên URL
        key={`category-${options.categories.length}`}
        label="Category"
        as="select"
        name="categoryId"
        defaultValue={filters.categoryId}
      >
        <option value="">All categories</option>
        {options.categories.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </FormField>
      <FormField
        key={`brand-${options.brands.length}`}
        label="Brand"
        as="select"
        name="brand"
        defaultValue={filters.brand}
      >
        <option value="">All brands</option>
        {options.brands.map((brand) => (
          <option key={brand}>{brand}</option>
        ))}
      </FormField>
      <div className={priceRange}>
        <FormField
          label="Min price (₫)"
          type="number"
          name="minPrice"
          min="0"
          defaultValue={filters.minPrice}
        />
        <FormField
          label="Max price (₫)"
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
        In stock only
      </label>
      <Button content="Apply" type="submit" isFullWidth />
    </form>
  );
}

export default Filters;
