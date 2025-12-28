import { useParams } from 'react-router-dom';
import { products } from '../data/products';
import { useContext } from 'react';
import { CartContext } from '../context/TempCartContext';
import ReviewBox from "./ReviewBox";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useContext(CartContext);

  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>{product.name}</h2>
      <img
        src={product.image}
        alt={product.name}
        style={{ width: '300px', height: '300px', objectFit: 'cover' }}
      />
      <p>Price: ₹{product.price}</p>
      <p>Category: {product.category}</p>
      <p>Rating: {product.rating}</p>
      <p>Description: {product.description}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
      <ReviewBox/>
    </div>
  );
}
