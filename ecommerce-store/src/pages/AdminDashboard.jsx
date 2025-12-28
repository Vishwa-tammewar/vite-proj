import { useState, useEffect } from "react";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    name: "",
    price: "",
    category: "",
    rating: "",
    description: "",
    image: "/images/default.jpeg", // path to your local image
  };

  const [form, setForm] = useState(emptyForm);

  // ✅ Load products from localStorage on first load
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("adminProducts")) || [];
    setProducts(saved);
  }, []);

  // ✅ Save products to localStorage
  const saveProducts = (data) => {
    localStorage.setItem("adminProducts", JSON.stringify(data));
    setProducts(data);
  };

  // ✅ Create or Update product
  const handleSubmit = (e) => {
    e.preventDefault();
    const productData = {
      ...form,
      price: parseFloat(form.price),
      rating: parseFloat(form.rating),
    };

    if (editingId) {
      // Update
      const updated = products.map((p) =>
        p.id === editingId ? { ...productData, id: editingId } : p
      );
      saveProducts(updated);
      setEditingId(null);
    } else {
      // Create
      const newProduct = { ...productData, id: Date.now() };
      saveProducts([...products, newProduct]);
    }

    setForm(emptyForm);
  };

  // ✅ Load product into form for editing
  const handleEdit = (product) => {
    setForm(product);
    setEditingId(product.id);
  };

  // ✅ Delete product
  const handleDelete = (id) => {
    const confirmed = window.confirm("Delete this product?");
    if (!confirmed) return;

    const filtered = products.filter((p) => p.id !== id);
    saveProducts(filtered);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛠 Admin Dashboard</h2>

      {/* 🧾 Add/Edit Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />{" "}
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />{" "}
        <input
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          required
        />{" "}
        <input
          type="number"
          placeholder="Rating"
          step="0.1"
          value={form.rating}
          onChange={(e) => setForm({ ...form, rating: e.target.value })}
          required
        />{" "}
        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />{" "}
        <input
          placeholder="Image Path (e.g., /images/tshirt.jpeg)"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />{" "}
        <button type="submit">{editingId ? "Update" : "Add"} Product</button>
      </form>

      {/* 📦 Product Table */}
      <h3>Product List ({products.length})</h3>
      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <table border="1" cellPadding="10" style={{ width: "100%" }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>₹ Price</th>
              <th>Category</th>
              <th>Rating</th>
              <th>Description</th>
              <th>Image</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.price}</td>
                <td>{p.category}</td>
                <td>{p.rating}</td>
                <td>{p.description}</td>
                <td>
                  <img src={p.image} alt={p.name} width="50" height="50" />
                </td>
                <td>
                  <button onClick={() => handleEdit(p)}>✏️ Edit</button>{" "}
                  <button onClick={() => handleDelete(p.id)}>🗑 Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}