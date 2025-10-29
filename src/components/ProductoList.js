import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../services/api';

function ProductoList() {
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        fetchProductos();
    }, []);

    const fetchProductos = async () => {
        const response = await apiClient.get('/api/productos');
        setProductos(response.data);
    };

    const handleDelete = async (id) => {
        if (window.confirm("¿Eliminar este producto?")) {
            await apiClient.delete(`/api/productos/${id}`);
            fetchProductos();
        }
    };

    return (
        <div>
            <h2>Lista de Productos</h2>
            <Link to="/productos/nuevo">Añadir Producto</Link>
            <table>
                <thead>
                    <tr>
                        <th>Producto</th>
                        <th>Descripción</th>
                        <th>Precio</th>
                        <th>Stock</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {productos.map(p => (
                        <tr key={p.id}>
                            <td>{p.producto}</td>
                            <td>{p.descripcion}</td>
                            <td>{p.precioUnitario}</td>
                            <td>{p.stock}</td>
                            <td>
                                <Link to={`/productos/editar/${p.id}`}>Editar</Link>
                                <button onClick={() => handleDelete(p.id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ProductoList;