import { useState, useContext } from "react";
import { products } from "../data/products";
import { Link } from "react-router-dom";
import { CartContext } from "../context/TempCartContext";

export default function Home() {
  const { addToCart } = useContext(CartContext);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [priceFilter, setPriceFilter] = useState(100000);

  const filteredProducts = products.filter((product) => {
    return (
      product.name.toLowerCase().includes(search.toLowerCase()) &&
      (categoryFilter === "All" || product.category === categoryFilter) &&
      product.price <= priceFilter
    );
  });

  return (
    <div style={{ textAlign: "center" }}>
      {/* Filter Controls */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search product"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "8px",
            marginRight: "10px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          style={{
            padding: "8px",
            marginRight: "10px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Accessories">Accessories</option>
          <option value="Fashion">Fashion</option>
        </select>

        <input
          type="range"
          min="0"
          max="100000"
          value={priceFilter}
          onChange={(e) => setPriceFilter(Number(e.target.value))}
          style={{ verticalAlign: "middle" }}
        />
        <span style={{ marginLeft: "10px" }}>Up to ₹{priceFilter}</span>
      </div>

      {/* Products */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
        }}
      >
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              width: "220px",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
              textAlign: "center",
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "4px",
              }}
            />
            <h3 style={{ margin: "10px 0" }}>{product.name}</h3>
            <p style={{ color: "#2c3e50", fontWeight: "bold" }}>
              ₹{product.price}
            </p>
            <button
              onClick={() => addToCart(product)}
              style={{
                padding: "5px 10px",
                background: "#3498db",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
            <br />
            <Link
              to={`/product/${product.id}`}
              style={{ textDecoration: "none", color: "#2980b9", display: "block", marginTop: "5px" }}
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
