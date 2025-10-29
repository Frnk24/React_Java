import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../services/api';

function UsuarioList() {
    const [usuarios, setUsuarios] = useState([]);

    useEffect(() => {
        const fetchUsuarios = async () => {
            try {
                const response = await apiClient.get('/api/usuarios');
                setUsuarios(response.data);
            } catch (error) {
                console.error("Error al obtener usuarios", error);
            }
        };
        fetchUsuarios();
    }, []);

    return (
        <div className="App-header">
            <h2>Lista de Usuarios Registrados</h2>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Email</th>
                        <th>Proveedor</th>
                    </tr>
                </thead>
                <tbody>
                    {usuarios.map(usuario => (
                        <tr key={usuario.id}>
                            <td>{usuario.id}</td>
                            <td>{usuario.nombre}</td>
                            <td>{usuario.email}</td>
                            <td>{usuario.provider}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <Link to="/principal" style={{ marginTop: '2rem' }}>Volver a Principal</Link>
        </div>
    );
}

export default UsuarioList;