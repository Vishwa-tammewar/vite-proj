import { useState } from 'react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loggedIn, setLoggedIn] = useState(() => {
    return localStorage.getItem('loggedIn') === 'true';
  });

  const handleLogin = () => {
    if (username === 'admin' && password === '1234') {
      localStorage.setItem('loggedIn', 'true');
      setLoggedIn(true);
      alert('Login Successful!');
    } else {
      alert('Invalid Credentials');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('loggedIn');
    setLoggedIn(false);
  };

  return (
    <div>
      <h2>Login Page</h2>

      {loggedIn ? (
        <div>
          <p>Welcome, Admin!</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <div>
          <input
            type="text"
            placeholder="Username: admin"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          /><br />
          <input
            type="password"
            placeholder="Password: 1234"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          /><br />
          <button onClick={handleLogin}>Login</button>
        </div>
      )}
    </div>
  );
}

