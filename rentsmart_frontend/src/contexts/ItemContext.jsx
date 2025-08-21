import React, { createContext, useState, useEffect, useContext } from 'react';
import itemService from '../services/itemService';

const ItemContext = createContext();

export const ItemProvider = ({ children }) => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAllItems = async () => {
            try {
                setLoading(true);
                const data = await itemService.getItems();
                setItems(data);
            } catch (err) {
                console.error('Failed to load items:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchAllItems();
    }, []);

    const addItem = (newItem) => {
        setItems(prevItems => [newItem, ...prevItems]);
    };

    const value = {
        items,
        loading,
        addItem,
        featuredItems: items.filter(item => item.isFeatured),
    };

    return (
        <ItemContext.Provider value={value}>
            {children}
        </ItemContext.Provider>
    );
};

export const useItems = () => {
    return useContext(ItemContext);
};