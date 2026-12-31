import styles from "./styles.module.scss";

// Danh sách chọn một, bấm là lọc ngay. options: [{ value, label }], value rỗng là không lọc
function OptionList({ title, name, options, value, onChange }) {
  const { group, groupTitle, option } = styles;
  return (
    <fieldset className={group}>
      <legend className={groupTitle}>{title}</legend>
      {options.map(({ value: optionValue, label }) => (
        <label key={optionValue} className={option}>
          <input
            type="radio"
            name={name}
            value={optionValue}
            checked={value === optionValue}
            onChange={() => onChange({ [name]: optionValue })}
          />
          {label}
        </label>
      ))}
    </fieldset>
  );
}

export default OptionList;
