// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/layout/Navbar.jsx";
// import Home from "./pages/HomePage.jsx";
// import Login from "./pages/LoginPage.jsx";
// import Register from "./pages/RegisterPage.jsx";
// import { ToastContainer } from "react-toastify";

// export default function App() {
//   return (
//     <div className="min-h-screen flex flex-col">
//       <Navbar />
//       <main className="container mx-auto px-4 py-6 flex-1">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           {/* Uncomment only when pages are ready */}
//           {/* <Route path="/cart" element={<Cart />} /> */}
//           {/* <Route path="/profile" element={<Profile />} /> */}
//           {/* <Route path="/admin" element={<AdminDashboard />} /> */}
//           {/* <Route path="/items/:id" element={<ItemDetail />} /> */}

//           {/* fallback */}
//           <Route
//             path="*"
//             element={<div className="text-center">404 - Not found</div>}
//           />
//         </Routes>
//       </main>
//       <ToastContainer />
//     </div>
//   );
// }


// Layout Components

import React, { useState } from 'react'; // <-- Yahan badlav kiya gaya hai
import { Routes, Route } from "react-router-dom";

// Layout Components
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import Chatbot from "./components/layout/Chatbot.jsx";

// Page Components
import Home from "./pages/HomePage.jsx";
import Login from "./pages/LoginPage.jsx";
import Register from "./pages/RegisterPage.jsx";
import MapPage from "./pages/MapPage.jsx";
import CategoryPage from "./pages/Categorypage.jsx"// Naya import
// ... baaki imports
import ProtectedRoute from "./utils/ProtectedRoute"; 

import UploadItemPage from "./pages/UploadItemPage.jsx"; // Naye page ko import karein


// Other Imports
import { ToastContainer } from "react-toastify";

export default function App() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="container mx-auto px-4 py-6 flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/category/:categoryName" element={<CategoryPage />} />
          <Route path="/register" element={<Register />} />
           <Route 
            path="/upload-item" 
            element={
              <ProtectedRoute>
                <UploadItemPage />
              </ProtectedRoute>
            } 
          />
          {/* Map Route */}
          <Route path="/map/:city" element={<MapPage />} />

          <Route
            path="*"
            element={<div className="text-center">404 - Not found</div>}
          />
        </Routes>
      </main>
      
      <Footer /> 

      {/* Chatbot Toggle Button */}
      <button 
        onClick={() => setIsChatbotOpen(prev => !prev)}
        className="fixed bottom-5 right-5 bg-red-600 text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center text-3xl z-50 transform hover:scale-110 transition-transform"
      >
        💬
      </button>

      {/* Conditionally render Chatbot */}
      {isChatbotOpen && <Chatbot closeChatbot={() => setIsChatbotOpen(false)} />}
      
      <ToastContainer />
    </div>
  );
}