// src/components/PrincipalPage.js
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // Añade Link
import apiClient from '../services/api';

function PrincipalPage() {
    const [usuario, setUsuario] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUsuario = async () => {
            try {
                const response = await apiClient.get('/api/usuarios/me');
                setUsuario(response.data);
            } catch (error) {
                console.error("Token inválido o expirado. Redirigiendo al login.", error);
                localStorage.removeItem('authToken');
                navigate('/login');
            }
        };
        fetchUsuario();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('authToken');
        navigate('/login');
    };

    if (!usuario) {
        return <div>Cargando información del usuario...</div>;
    }

    return (
        <div className="App-header">
            <h1>¡Bienvenido, {usuario.nombre}!</h1>
            <p>Has iniciado sesión correctamente con el email: {usuario.email}</p>
            <nav style={{ marginTop: '20px', display: 'flex', gap: '20px' }}>
            <Link to="/clientes">Gestionar Clientes</Link>
            <Link to="/productos">Gestionar Productos</Link>
             <Link to="/usuarios">Ver Usuarios</Link>
            {usuario.provider && usuario.provider.toUpperCase() === 'LOCAL' && <Link to="/change-password">Cambiar Contraseña</Link>}
        </nav>
            <button onClick={handleLogout} className="logout-button">Cerrar Sesión</button>
        </div>
    );
}

export default PrincipalPage;