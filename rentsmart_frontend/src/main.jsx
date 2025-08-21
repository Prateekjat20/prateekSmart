import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // <-- Naya import
import App from './App';
import { AuthProvider } from './contexts/AuthContext';
import { ItemProvider } from './contexts/ItemContext';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* Poori App ko BrowserRouter se wrap karein */}
    <BrowserRouter>
      <AuthProvider>
        <ItemProvider>
          <App />
        </ItemProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
