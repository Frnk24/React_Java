import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../services/api';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa'; // Iconos para las acciones

function ClienteList() {
    const [clientes, setClientes] = useState([]);

    useEffect(() => {
        fetchClientes();
    }, []);

    const fetchClientes = async () => {
        try {
            const response = await apiClient.get('/api/clientes');
            setClientes(response.data);
        } catch (error) {
            console.error("Error al obtener clientes", error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("¿Estás seguro de que quieres eliminar este cliente?")) {
            try {
                await apiClient.delete(`/api/clientes/${id}`);
                fetchClientes(); // Recarga la lista
            } catch (error) {
                console.error("Error al eliminar cliente", error);
                alert("No se pudo eliminar el cliente.");
            }
        }
    };

    return (
        <div className="card-container">
            <div className="card" style={{ maxWidth: '800px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h2>Lista de Clientes</h2>
                    <Link to="/clientes/nuevo" className="button-link" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <FaPlus /> Añadir Cliente
                    </Link>
                </div>
                
                <table>
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Apellido</th>
                            <th>Email</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {clientes.map(cliente => (
                            <tr key={cliente.id}>
                                <td>{cliente.nombre}</td>
                                <td>{cliente.apellido}</td>
                                <td>{cliente.email}</td>
                                <td style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                    <Link to={`/clientes/editar/${cliente.id}`} className="button-link" style={{ padding: '8px' }}>
                                        <FaEdit />
                                    </Link>
                                    <button onClick={() => handleDelete(cliente.id)} className="logout-button" style={{ padding: '8px' }}>
                                        <FaTrash />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <Link to="/principal" className="button-link" style={{ marginTop: '2rem', backgroundColor: '#636e72', alignSelf: 'center' }}>
                    Volver a Principal
                </Link>
            </div>
        </div>
    );
}

export default ClienteList;