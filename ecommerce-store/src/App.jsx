import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import ProductDetail from './pages/ProductDetail';

function App() {
  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div
        style={{
          background: 'white',
          padding: '30px',
          borderRadius: '12px',
          boxShadow: '0 0 15px rgba(0,0,0,0.3)',
          width: '90%',
          maxWidth: '1000px',
          textAlign: 'center',
        }}
      >
        <h1 style={{ color: '#2c3e50', marginBottom: '5px' }}>
          My E-Commerce Store
        </h1>
        <p style={{ color: '#7f8c8d', marginBottom: '20px' }}>
          Find the best products at unbeatable prices!
        </p>

        <nav style={{ marginBottom: '30px' }}>
          {['Home', 'Cart', 'Login', 'Admin'].map((item) => (
            <Link
              key={item}
              to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
              style={{
                margin: '0 15px',
                textDecoration: 'none',
                color: '#2980b9',
                fontWeight: 'bold',
              }}
              onMouseOver={(e) => (e.target.style.color = '#1abc9c')}
              onMouseOut={(e) => (e.target.style.color = '#2980b9')}
            >
              {item}
            </Link>
          ))}
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>

        <footer style={{ marginTop: '30px', color: '#95a5a6', fontSize: '14px' }}>
          &copy; 2025 My E-Commerce Store. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

export default App;

