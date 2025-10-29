import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import apiClient from '../services/api';

function ProductoForm() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [producto, setProducto] = useState({
        producto: '',
        descripcion: '',
        precioUnitario: 0,
        stock: 0
    });

    useEffect(() => {
        if (id) {
            apiClient.get(`/api/productos/${id}`)
                .then(response => setProducto(response.data))
                .catch(error => console.error("Error al obtener producto", error));
        }
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProducto(prevState => ({ ...prevState, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (id) {
                await apiClient.put(`/api/productos/${id}`, producto);
            } else {
                await apiClient.post('/api/productos', producto);
            }
            navigate('/productos'); // ¡NECESITAREMOS ESTA RUTA!
        } catch (error) {
            console.error("Error al guardar producto", error);
        }
    };

    return (
        <div className="App-header">
            <h2>{id ? 'Editar Producto' : 'Nuevo Producto'}</h2>
            <form onSubmit={handleSubmit}>
                <div><label>Nombre:</label><input type="text" name="producto" value={producto.producto} onChange={handleChange} required /></div>
                <div><label>Descripción:</label><input type="text" name="descripcion" value={producto.descripcion} onChange={handleChange} /></div>
                <div><label>Precio:</label><input type="number" step="0.01" name="precioUnitario" value={producto.precioUnitario} onChange={handleChange} required /></div>
                <div><label>Stock:</label><input type="number" name="stock" value={producto.stock} onChange={handleChange} required /></div>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button type="submit">Guardar</button>
                    
                    {/* --->>> AÑADE ESTE ENLACE/BOTÓN DE CANCELAR <<<--- */}
                    <Link to="/productos" 
                          style={{ 
                            backgroundColor: '#636e72', 
                            padding: '12px 20px', 
                            borderRadius: '8px', 
                            textAlign: 'center',
                            color: 'white',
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

export default ProductoForm;