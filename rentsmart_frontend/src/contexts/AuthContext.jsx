// import React, { createContext, useState, useEffect, useContext } from 'react';
// import authService from '../services/authService';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//     // Local storage se user data nikalne ki koshish karein
//     const [user, setUser] = useState(() => {
//         try {
//             const storedUser = localStorage.getItem('user');
//             return storedUser ? JSON.parse(storedUser) : null;
//         } catch (error) {
//             return null;
//         }
//     });

//     // Jab user state badle, use local storage mein save karein
//     useEffect(() => {
//         if (user) {
//             localStorage.setItem('user', JSON.stringify(user));
//         } else {
//             localStorage.removeItem('user');
//         }
//     }, [user]);

//     const login = async (userData) => {
//         const response = await authService.login(userData);
//         if (response) {
//             setUser(response);
//         }
//         return response;
//     };

//     const logout = () => {
//         authService.logout();
//         setUser(null);
//     };
    
//     // YEH HISSA SABSE ZAROORI HAI 👇
//     const value = {
//         user,
//         setUser, // setUser ko yahan se bhejna zaroori hai
//         login,
//         logout,
//     };

//     return (
//         <AuthContext.Provider value={value}>
//             {children}
//         </AuthContext.Provider>
//     );
// };

// export const useAuth = () => {
//     return useContext(AuthContext);
// };

//chnage 2

import React, { createContext, useState, useEffect, useContext } from 'react';
import authService from '../services/authService';

// 1. Context ko create karein
const AuthContext = createContext();

// 2. Provider component banayein
export const AuthProvider = ({ children }) => {
    // User ki state ko manage karein, shuru mein local storage se data lene ki koshish karein
    const [user, setUser] = useState(() => {
        try {
            const storedUser = localStorage.getItem('user');
            return storedUser ? JSON.parse(storedUser) : null;
        } catch (error) {
            console.error("Failed to parse user from localStorage", error);
            return null;
        }
    });

    // Jab bhi user state badle, use local storage mein save/remove karein
    useEffect(() => {
        try {
            if (user) {
                localStorage.setItem('user', JSON.stringify(user));
            } else {
                localStorage.removeItem('user');
            }
        } catch (error) {
            console.error("Failed to save user to localStorage", error);
        }
    }, [user]);

    // Login function (Error handling ke saath)
    const login = async (userData) => {
        try {
            const response = await authService.login(userData);
            setUser(response); // User state ko update karein
            return response;
        } catch (error) {
            // Error ko aage bhej dein taaki login page use dikha sake
            throw error;
        }
    };
    
    // Register function (Aapke project ko complete karne ke liye)
    const register = async (userData) => {
        try {
            const newUser = await authService.register(userData);
            setUser(newUser);
            return newUser;
        } catch (error) {
            throw error;
        }
    };

    // Logout function
    const logout = () => {
        // authService.logout(); // Iski zaroorat nahi hai agar yeh sirf localStorage clear karta hai
        setUser(null); // State ko null set karne se useEffect localStorage ko saaf kar dega
    };
    
    // Context ki value jo poore app me available hogi
    // Hum 'setUser' ko direct nahi bhejte taaki state surakshit rahe
    const value = {
        user,
        login,
        register, // Register function ko bhi add karein
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// 3. Custom hook banayein context ko aasaani se use karne ke liye
export const useAuth = () => {
    return useContext(AuthContext);
};