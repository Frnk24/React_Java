// src/api.js
import axios from 'axios';

// La URL base de tu backend
const API_URL = 'http://localhost:8099';

const apiClient = axios.create({
  baseURL: API_URL,
});

// Esto se llama "interceptor". Es una función que se ejecuta
// ANTES de que cada petición sea enviada.
apiClient.interceptors.request.use(
  (config) => {
    // 1. Lee el token desde localStorage
    const token = localStorage.getItem('authToken');
    
    // 2. Si el token existe, lo añade a la cabecera 'Authorization'
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    // Maneja errores de la petición
    return Promise.reject(error);
  }
);

export default apiClient;