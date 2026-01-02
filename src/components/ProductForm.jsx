import { useEffect, useState } from "react";

export default function ProductForm({ onSave, editProduct }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: ""
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editProduct) setForm(editProduct);
  }, [editProduct]);

  const validate = () => {
    const err = {};
    if (!form.name) err.name = "Name required";
    if (!form.price) err.price = "Price required";
    if (!form.category) err.category = "Category required";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return;
    onSave(form);
    setForm({ name: "", price: "", category: "", stock: "", description: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-5 gap-4 bg-gray-50 p-6 rounded-xl"
    >
      <div>
        <input
          className="input"
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
      </div>

      <div>
        <input
          type="number"
          className="input"
          placeholder="Price"
          value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })}
        />
        {errors.price && <p className="text-red-500 text-xs">{errors.price}</p>}
      </div>

      <div>
        <input
          className="input"
          placeholder="Category"
          value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })}
        />
        {errors.category && (
          <p className="text-red-500 text-xs">{errors.category}</p>
        )}
      </div>

      <input
        type="number"
        className="input"
        placeholder="Stock"
        value={form.stock}
        onChange={e => setForm({ ...form, stock: e.target.value })}
      />

      <button
        type="submit"
        className="bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition"
      >
        {editProduct ? "Update" : "Add"}
      </button>
    </form>
  );
}
