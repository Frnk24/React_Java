import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import apiClient from '../services/api';

function ClienteForm() {
    // El 'id' vendrá de la URL si estamos editando (ej. /clientes/editar/5)
    const { id } = useParams(); 
    const navigate = useNavigate();

    const [cliente, setCliente] = useState({
        nombre: '',
        apellido: '',
        email: ''
    });
    
    // Si hay un 'id', significa que estamos editando.
    // Usamos useEffect para buscar los datos del cliente y rellenar el formulario.
    useEffect(() => {
        if (id) {
            const fetchCliente = async () => {
                try {
                    const response = await apiClient.get(`/api/clientes/${id}`);
                    setCliente(response.data);
                } catch (error) {
                    console.error("Error al obtener el cliente", error);
                    alert("No se pudo cargar el cliente para editar.");
                }
            };
            fetchCliente();
        }
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCliente(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (id) {
                // Si hay ID, actualizamos (PUT)
                await apiClient.put(`/api/clientes/${id}`, cliente);
                alert('Cliente actualizado con éxito!');
            } else {
                // Si no hay ID, creamos (POST)
                await apiClient.post('/api/clientes', cliente);
                alert('Cliente creado con éxito!');
            }
            navigate('/clientes'); // Redirigimos a la lista de clientes
        } catch (error) {
            console.error("Error al guardar el cliente", error);
            alert("Hubo un error al guardar el cliente.");
        }
    };

    return (
        <div className="App-header">
            <h2>{id ? 'Editar Cliente' : 'Nuevo Cliente'}</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Nombre:</label>
                    <input type="text" name="nombre" value={cliente.nombre} onChange={handleChange} required />
                </div>
                <div>
                    <label>Apellido:</label>
                    <input type="text" name="apellido" value={cliente.apellido} onChange={handleChange} required />
                </div>
                <div>
                    <label>Email:</label>
                    <input type="email" name="email" value={cliente.email} onChange={handleChange} required />
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button type="submit">Guardar</button>

                    {/* --->>> AÑADE ESTE ENLACE/BOTÓN DE CANCELAR <<<--- */}
                    <Link to="/clientes" 
                          style={{ 
                            backgroundColor: '#636e72', 
                            color: 'white', 
                            padding: '12px 20px', 
                            borderRadius: '8px', 
                            textAlign: 'center', 
                            textDecoration: 'none',
                            fontSize: '1rem',
                            fontWeight: '600'
                          }}>
                        Cancelar
                    </Link>
                </div>
            </form>
        </div>
    );
}

export default ClienteForm;