import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../services/api';

function ChangePasswordPage() {
    const [passwords, setPasswords] = useState({
        currentPassword: '',
        newPassword: '',
        confirmationPassword: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPasswords(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (passwords.newPassword !== passwords.confirmationPassword) {
            alert("La nueva contraseña y la confirmación no coinciden.");
            return;
        }

        try {
            const response = await apiClient.post('/api/usuarios/change-password', passwords);
            alert(response.data.mensaje);
            navigate('/principal'); // Vuelve a la página principal
        } catch (error) {
            console.error("Error al cambiar la contraseña", error);
            alert("Error: " + (error.response?.data?.mensaje || 'No se pudo cambiar la contraseña.'));
        }
    };

    return (
        <div className="App-header">
            <h2>Cambiar Contraseña</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Contraseña Actual:</label>
                    <input type="password" name="currentPassword" value={passwords.currentPassword} onChange={handleChange} required />
                </div>
                <div>
                    <label>Nueva Contraseña:</label>
                    <input type="password" name="newPassword" value={passwords.newPassword} onChange={handleChange} required />
                </div>
                <div>
                    <label>Confirmar Nueva Contraseña:</label>
                    <input type="password" name="confirmationPassword" value={passwords.confirmationPassword} onChange={handleChange} required />
                </div>
                <button type="submit">Cambiar Contraseña</button>
            </form>
        </div>
    );
}

export default ChangePasswordPage;