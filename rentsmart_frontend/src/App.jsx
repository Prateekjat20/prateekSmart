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

import React, { useState } from 'react';
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";

// --- Layout Components ---
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import Chatbot from "./components/layout/Chatbot.jsx";

// --- Page Components ---
import HomePage from "./pages/HomePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import MapPage from "./pages/MapPage.jsx";
import CategoryPage from "./pages/Categorypage.jsx";
import UploadItemPage from "./pages/UploadItemPage.jsx";
import ProfilePage from './pages/ProfilePage.jsx';
import EditItemPage from './pages/EditItemPage.jsx';
import ItemDetailsPage from './pages/ItemDetailsPage.jsx';

// --- Profile Section Components ---
import Dashboard from './components/profile/Dashboard.jsx';
import MyItems from './components/profile/MyItems.jsx';
import MyRentals from './components/profile/MyRentals.jsx';
import Settings from './components/profile/Settings.jsx';
import IncomingRequests from './components/profile/IncomingRequests.jsx'; // 👈 Naya import

// --- Utilities ---
import ProtectedRoute from "./utils/ProtectedRoute";

export default function App() {
    const [isChatbotOpen, setIsChatbotOpen] = useState(false);

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Navbar />
            <main className="container mx-auto px-4 py-6 flex-1">
                <Routes>
                    {/* --- Public Routes --- */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/category/:categoryName" element={<CategoryPage />} />
                    <Route path="/map/:city" element={<MapPage />} />
                    <Route path="/item/:id" element={<ItemDetailsPage />} />

                    {/* --- Protected Routes --- */}
                    <Route path="/upload-item" element={<ProtectedRoute><UploadItemPage /></ProtectedRoute>} />
                    <Route path="/item/edit/:id" element={<ProtectedRoute><EditItemPage /></ProtectedRoute>} />
                    
                    {/* --- Profile Page Nested Routes --- */}
                    <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>}>
                        <Route index element={<Dashboard />} />
                        <Route path="items" element={<MyItems />} />
                        <Route path="rentals" element={<MyRentals />} />
                        <Route path="settings" element={<Settings />} />
                        {/* === YEH NAYA ROUTE HAI === */}
                        <Route path="incoming-requests" element={<IncomingRequests />} />
                    </Route>

                    {/* --- Fallback Route --- */}
                    <Route path="*" element={
                        <div className="text-center py-20">
                            <h1 className="text-4xl font-bold">404 - Not Found</h1>
                            <p className="text-gray-600 mt-2">The page you are looking for does not exist.</p>
                        </div>
                    } />
                </Routes>
            </main>
            
            <Footer />

            {/* --- Chatbot --- */}
            <button
                onClick={() => setIsChatbotOpen(prev => !prev)}
                className="fixed bottom-5 right-5 bg-teal-600 text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center text-3xl z-50 transform hover:scale-110 transition-transform"
                aria-label="Toggle Chatbot"
            >
                💬
            </button>
            {isChatbotOpen && <Chatbot closeChatbot={() => setIsChatbotOpen(false)} />}
            
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
        </div>
    );
}