// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import { BrowserRouter } from 'react-router-dom'; // <-- Naya import
// import App from './App';
// import { AuthProvider } from './contexts/AuthContext';
// import { ItemProvider } from './contexts/ItemContext';
// import './index.css';

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     {/* Poori App ko BrowserRouter se wrap karein */}
//     <BrowserRouter>
//       <AuthProvider>
//         <ItemProvider>
//           <App />
//         </ItemProvider>
//       </AuthProvider>
//     </BrowserRouter>
//   </React.StrictMode>
// );

//chnage 2

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./contexts/AuthContext";
import { ItemProvider } from "./contexts/ItemContext";
import { LocationProvider } from "./contexts/LocationContext";
import { SocketProvider } from "./contexts/SocketContext"; // 👈 Naya import
import "./index.css";

import 'react-toastify/dist/ReactToastify.css';

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <LocationProvider>
          <ItemProvider>
            <SocketProvider> {/* 👈 Naya Provider */}
              <App />
            </SocketProvider>
          </ItemProvider>
        </LocationProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
