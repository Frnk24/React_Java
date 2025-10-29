import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import apiClient from '../services/api';

// Importa los iconos que vamos a usar
import { FaGoogle, FaFacebook } from 'react-icons/fa';

const API_URL = 'http://localhost:8099';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await apiClient.post('/auth/login', { email, password });
      localStorage.setItem('authToken', response.data.token);
      navigate('/principal');
    } catch (error) {
      alert('Error: ' + (error.response?.data?.mensaje || 'Credenciales inválidas'));
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = `${API_URL}/oauth2/authorization/google`;
  };

  const handleFacebookLogin = () => {
    window.location.href = `${API_URL}/oauth2/authorization/facebook`;
  };

  return (
    <div className="card-container">
      <div className="card">
        <h2>Iniciar Sesión</h2>
        <form onSubmit={handleLogin}>
          <div>
            <label htmlFor="email">Email:</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="password">Contraseña:</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit">Login</button>
        </form>

        <p style={{ marginTop: '1.5rem', fontSize: '0.9rem' }}>
          ¿No tienes una cuenta? <Link to="/register">Regístrate aquí</Link>
        </p>

        <hr />

        <h3 style={{ fontSize: '1rem', fontWeight: '400' }}>O inicia sesión con:</h3>
        <div style={{ display: 'flex', gap: '1rem', width: '100%', justifyContent: 'center' }}>
          <button 
            onClick={handleGoogleLogin} 
            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
          >
            <FaGoogle /> Google
          </button>
          <button 
            onClick={handleFacebookLogin} 
            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
          >
            <FaFacebook /> Facebook
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;