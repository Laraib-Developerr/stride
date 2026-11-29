import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { UsersProvider } from './context/UsersContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import './index.css';

// BrowserRouter -> page URLs (/login, /admin/users ...)
// UsersProvider -> the (mock) list of users that every page can read and change
// AuthProvider  -> who is logged in right now
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <UsersProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </UsersProvider>
    </BrowserRouter>
  </React.StrictMode>
);
