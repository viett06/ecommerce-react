import { createCategory } from "@/apis/productsService.js";
import FormField from "@components/FormField/FormField.jsx";
import AdminForm from "./AdminForm.jsx";

function CategoryForm({ onCreated }) {
  const handleSubmit = async (formData) => {
    const { categoryId, categoryName } = await createCategory(
      Object.fromEntries(formData)
    );
    onCreated();
    return `Created category "${categoryName}" (ID ${categoryId})`;
  };

  return (
    <AdminForm title="New category" submitLabel="Create category" onSubmit={handleSubmit}>
      {(errors) => (
        <>
          <FormField
            label="Name"
            name="name"
            minLength={2}
            maxLength={100}
            required
            error={errors.name}
          />
          <FormField
            label="Description"
            name="description"
            as="textarea"
            maxLength={500}
            error={errors.description}
          />
        </>
      )}
    </AdminForm>
  );
}

export default CategoryForm;
