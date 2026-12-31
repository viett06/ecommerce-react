import { useId, useState } from "react";
import classNames from "classnames";
import FormField from "@components/FormField/FormField.jsx";
import Icon from "@components/Icon/Icon.jsx";
import OptionList from "./OptionList.jsx";
import styles from "./styles.module.scss";

// Tìm theo từ khóa nằm ở header. Danh mục, hãng và hàng còn sẵn bấm là lọc ngay, riêng giá phải bấm nút
function Filters({ filters, options, onApply }) {
  const { filterBox, toggleBtn, form, closedForm, group, groupTitle } = styles;
  const { priceRange, priceBtn, priceError, switchRow } = styles;
  const errorId = useId();
  const [error, setError] = useState(null);
  // Chỉ có tác dụng trên màn hình nhỏ, màn hình lớn luôn hiện bộ lọc
  const [isOpen, setIsOpen] = useState(false);

  const apply = (changes) => {
    onApply(changes);
    setIsOpen(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const minPrice = formData.get("minPrice");
    const maxPrice = formData.get("maxPrice");
    if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
      setError("Giá đến phải lớn hơn giá từ");
      return;
    }
    setError(null);
    apply({ minPrice, maxPrice });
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
        <OptionList
          title="Danh mục"
          name="categoryId"
          value={filters.categoryId}
          options={[
            { value: "", label: "Tất cả danh mục" },
            ...options.categories.map(({ id, name }) => ({ value: String(id), label: name })),
          ]}
          onChange={apply}
        />
        <OptionList
          title="Hãng"
          name="brand"
          value={filters.brand}
          options={[
            { value: "", label: "Tất cả hãng" },
            ...options.brands.map((brand) => ({ value: brand, label: brand })),
          ]}
          onChange={apply}
        />
        <div className={group}>
          <label className={switchRow}>
            Chỉ hiện hàng còn sẵn
            <input
              type="checkbox"
              role="switch"
              checked={filters.inStock === "true"}
              onChange={(event) => apply({ inStock: event.target.checked ? "true" : "" })}
            />
          </label>
        </div>
        {/* key: bấm Back hay bỏ lọc giá thì hai ô giá cũng đổi theo URL */}
        <fieldset key={`${filters.minPrice}|${filters.maxPrice}`} className={group}>
          <legend className={groupTitle}>Khoảng giá</legend>
          <div className={priceRange}>
            <FormField
              label="Từ (₫)"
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
              aria-invalid={Boolean(error)}
              aria-describedby={error ? errorId : undefined}
            />
            <button type="submit" className={priceBtn} aria-label="Lọc theo giá">
              <Icon name="right" size={18} />
            </button>
          </div>
          {error && (
            <p id={errorId} className={priceError} role="alert">
              {error}
            </p>
          )}
        </fieldset>
      </form>
    </div>
  );
}

export default Filters;
