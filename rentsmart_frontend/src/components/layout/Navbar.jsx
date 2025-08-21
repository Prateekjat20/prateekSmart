// import React from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../../contexts/AuthContext';
// // Assuming you have an Icon component like the one from previous examples
// // For now, we'll use simple text/emoji
// // import Icon from '../common/Icon'; 

// const Navbar = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate('/login');
//   };

//   return (
//     <header className="bg-white shadow-sm sticky top-0 z-50">
//       <div className="container mx-auto px-4">
//         <div className="flex items-center justify-between h-16">
//           <div className="flex items-center space-x-6">
//             <Link to="/" className="text-2xl font-bold text-teal-600">RentSmart</Link>
//             <div className="hidden md:flex items-center space-x-2 text-gray-600 border-l pl-6">
//               <span>📍</span>
//               <span>Indore</span>
//             </div>
//           </div>
//           <div className="flex items-center space-x-4">
//             <Link to="/cart" className="flex items-center space-x-2 text-gray-600 hover:text-teal-600">
//               <span>🛒</span>
//               <span className="hidden md:inline">Cart</span>
//             </Link>
//             {user ? (
//               <div className="flex items-center space-x-4">
//                  <Link to="/profile" className="font-semibold text-gray-600 hover:text-teal-600">{user.name}</Link>
//                  <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-full font-semibold hover:bg-red-600 transition-colors">
//                     Logout
//                  </button>
//               </div>
//             ) : (
//               <Link to="/login" className="bg-teal-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-teal-600 transition-colors">
//                 Login
//               </Link>
//             )}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import CitySelectorModal from './CitySelectorModal';

// --- Icon Component (for clean, consistent icons) ---
const Icon = ({ name, className }) => {
    const icons = {
        'MapPin': <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>,
        'ChevronDown': <path d="m6 9 6 6 6-6" />,
        'Search': <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></>,
        'ShoppingCart': <><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.16" /></>,
        'User': <><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>,
        'LogOut': <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" x2="9" y1="12" y2="12" /></>,
    };
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            {icons[name]}
        </svg>
    );
};


const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState('Indore');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            
            {/* Left Section: Logo & Location */}
            <div className="flex items-center space-x-6">
              <Link to="/" className="text-3xl font-bold text-teal-600">RentSmart</Link>
              <div className="h-8 border-l border-gray-200"></div>
              <div 
                onClick={() => setIsModalOpen(true)}
                className="hidden md:flex items-center space-x-2 text-gray-700 cursor-pointer group"
              >
                <Icon name="MapPin" className="h-5 w-5 text-gray-500 group-hover:text-teal-600 transition-colors" />
                <span className="font-medium">{selectedCity}</span>
                <Icon name="ChevronDown" className="h-4 w-4 text-gray-500 transform group-hover:translate-y-0.5 transition-transform" />
              </div>
            </div>
            
            {/* Center Section: Search Bar */}
            <div className="flex-1 max-w-lg hidden lg:block">
                <div className="relative">
                    <input 
                        type="text"
                        placeholder="Search for products (e.g. Sofa, TV...)"
                        className="w-full py-3 pl-12 pr-4 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-500 transition-shadow"
                    />
                    <div className="absolute inset-y-0 left-0 flex items-center pl-4">
                        <Icon name="Search" className="h-5 w-5 text-gray-400" />
                    </div>
                </div>
            </div>

            {/* Right Section: Actions */}
            <div className="flex items-center space-x-5">
              <Link to="/cart" className="relative text-gray-600 hover:text-teal-600 transition-colors">
                <Icon name="ShoppingCart" className="h-6 w-6" />
                {/* Add a badge for cart items later */}
                {/* <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span> */}
              </Link>

              <div className="h-8 border-l border-gray-200"></div>

              {user ? (
                <div className="flex items-center space-x-4">
                   <Link to="/profile" className="flex items-center space-x-2 group">
                        <Icon name="User" className="h-6 w-6 text-gray-600 group-hover:text-teal-600 transition-colors" />
                        <span className="font-semibold text-gray-700 hidden sm:block">{user.name}</span>
                   </Link>
                   <button onClick={handleLogout} className="text-gray-600 hover:text-red-600 transition-colors" title="Logout">
                      <Icon name="LogOut" className="h-6 w-6" />
                   </button>
                </div>
              ) : (
                <Link to="/login" className="bg-teal-500 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-teal-600 transition-colors shadow-sm hover:shadow-md">
                  Login / Signup
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>
      
      {isModalOpen && <CitySelectorModal setSelectedCity={setSelectedCity} closeModal={() => setIsModalOpen(false)} />}
    </>
  );
};

export default Navbar;