// src/RegisterPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../services/api';

const API_URL = 'http://localhost:8099';

function RegisterPage() {
    const [nombre, setNombre] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await apiClient.post(`${API_URL}/auth/register`, { nombre, email, password });
            alert('¡Registro exitoso! Ahora puedes iniciar sesión.');
            navigate('/login'); // Redirige al usuario a la página de login
        } catch (error) {
            alert('Error en el registro: ' + (error.response?.data?.message || 'Inténtalo de nuevo'));
        }
    };

    return (
        <div className="App-header">
            <h2>Registrarse</h2>
            <form onSubmit={handleRegister}>
            <div><label>Nombre:</label><input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required /></div>
            <div><label>Email:</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
            <div><label>Contraseña:</label><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
            <button type="submit">Registrar</button>
        </form>
        </div>
    );
}

export default RegisterPage;