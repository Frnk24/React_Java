// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import OAuth2RedirectHandler from './components/OAuth2RedirectHandler';
import PrincipalPage from './components/PrincipalPage';
import ProtectedRoute from './components/ProtectedRoute';
import ClienteList from './components/ClienteList';
import ClienteForm from './components/ClienteForm';
import ProductoList from './components/ProductoList';
import ProductoForm from './components/ProductoForm';
import ChangePasswordPage from './components/ChangePasswordPage';
import UsuarioList from './components/UsuarioList';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Rutas Públicas */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/oauth2/redirect" element={<OAuth2RedirectHandler />} />
          
          {/* Rutas Protegidas */}
          <Route path="/principal" element={ <ProtectedRoute> <PrincipalPage /> </ProtectedRoute> } />
          <Route path="/clientes" element={ <ProtectedRoute> <ClienteList /> </ProtectedRoute> } />
          <Route path="/clientes/nuevo" element={ <ProtectedRoute> <ClienteForm /> </ProtectedRoute> } />
          <Route path="/clientes/editar/:id" element={ <ProtectedRoute> <ClienteForm /> </ProtectedRoute> } />
          <Route path="/productos" element={ <ProtectedRoute> <ProductoList /> </ProtectedRoute> } />
          <Route path="/productos/nuevo" element={ <ProtectedRoute> <ProductoForm /> </ProtectedRoute> } />
          <Route path="/productos/editar/:id" element={ <ProtectedRoute> <ProductoForm /> </ProtectedRoute> } />
          <Route path="/change-password" element={ <ProtectedRoute> <ChangePasswordPage /> </ProtectedRoute> } />
          <Route path="/usuarios" element={ <ProtectedRoute> <UsuarioList /> </ProtectedRoute> } />
          {/* Rutas por Defecto */}
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="*" element={<Navigate to="/login" />} /> 
        </Routes>
      </div>
    </Router>
  );
}

export default App;