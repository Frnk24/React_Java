import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function OAuth2RedirectHandler() {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const token = params.get('token');

        if (token) {
            localStorage.setItem('authToken', token);
            navigate('/principal');
        } else {
            alert('Error: No se recibió token del servidor.');
            navigate('/login');
        }
    }, [location, navigate]);

    return <div>Cargando...</div>;
}

export default OAuth2RedirectHandler;