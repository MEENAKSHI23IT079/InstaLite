// src/components/Login.js
import React from 'react';
import { useNavigate } from 'react-router-dom';


const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/feed');
  };

  return (
    <div className="container">
      <div className="card" style={{ textAlign: 'center', padding: '30px' }}>
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input type="text" placeholder="Username" required /><br /><br />
          <input type="password" placeholder="Password" required /><br /><br />
          <button className="btn" type="submit">Login</button>
        </form>
        <p>Don't have an account? <a href="/signup">Sign up</a></p>
      </div>
    </div>
  );
};

export default Login;
