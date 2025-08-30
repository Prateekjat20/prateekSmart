import React, { createContext, useContext, useEffect, useState } from 'react';
import io from 'socket.io-client';
import { useAuth } from './AuthContext'; // Your existing AuthContext

const SocketContext = createContext();

export const useSocket = () => {
    return useContext(SocketContext);
};

export const SocketProvider = ({ children }) => {
    const [socket, setSocket] = useState(null);
    const { user } = useAuth(); // Get the logged-in user

    useEffect(() => {
        // Only connect if the user is logged in
        if (user && user.token) {
            // Connect to your backend server
            const newSocket = io("http://localhost:5000");
            setSocket(newSocket);

            // Send the user's ID to the backend to link it with the socket ID
            newSocket.emit('addUser', user._id);

            // This is the cleanup function that runs when the component unmounts
            // or when the user logs out.
            return () => {
                newSocket.disconnect();
            };
        } else {
            // If there's no user, make sure any existing socket is disconnected.
            if (socket) {
                socket.disconnect();
                setSocket(null);
            }
        }
    }, [user]); // This effect depends on the user object

    return (
        <SocketContext.Provider value={socket}>
            {children}
        </SocketContext.Provider>
    );
};