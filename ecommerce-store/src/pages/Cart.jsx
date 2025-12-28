import { useContext } from 'react';
import { CartContext } from '../context/TempCartContext';

export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  const total = Array.isArray(cart)
    ? cart.reduce((sum, item) => sum + item.price, 0)
    : 0;

  return (
    <div style={{ padding: '20px' }}>
      <h2>Your Cart</h2>

      {Array.isArray(cart) && cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {cart.map((item, index) => (
            <div
              key={index}
              style={{ borderBottom: '1px solid gray', padding: '10px 0' }}
            >
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          ))}

          <h3>Total: ₹{total}</h3>
          <button>Checkout</button>
        </div>
      )}
    </div>
  );
}





