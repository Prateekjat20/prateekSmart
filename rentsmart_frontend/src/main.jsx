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
import { BrowserRouter } from "react-router-dom"; // Routing ke liye
import App from "./App";
import { AuthProvider } from "./contexts/AuthContext"; // User authentication ke liye
import { ItemProvider } from "./contexts/ItemContext";
import { LocationProvider } from "./contexts/LocationContext"; // 👈 Naya import
import "./index.css";

// React app ko HTML mein jodne ke liye root element select karein
const root = ReactDOM.createRoot(document.getElementById("root"));

// App ko render karein
root.render(
  // React.StrictMode development ke dauraan potential problems ko dhoondhne mein madad karta hai
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
         <LocationProvider>
        <ItemProvider>
          <App />
        </ItemProvider>
        </LocationProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
