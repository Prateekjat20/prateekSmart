import React, { createContext, useState, useEffect, useContext } from 'react';
import authService from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    // Local storage se user data nikalne ki koshish karein
    const [user, setUser] = useState(() => {
        try {
            const storedUser = localStorage.getItem('user');
            return storedUser ? JSON.parse(storedUser) : null;
        } catch (error) {
            return null;
        }
    });

    // Jab user state badle, use local storage mein save karein
    useEffect(() => {
        if (user) {
            localStorage.setItem('user', JSON.stringify(user));
        } else {
            localStorage.removeItem('user');
        }
    }, [user]);

    const login = async (userData) => {
        const response = await authService.login(userData);
        if (response) {
            setUser(response);
        }
        return response;
    };

    const logout = () => {
        authService.logout();
        setUser(null);
    };
    
    // YEH HISSA SABSE ZAROORI HAI 👇
    const value = {
        user,
        setUser, // setUser ko yahan se bhejna zaroori hai
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};