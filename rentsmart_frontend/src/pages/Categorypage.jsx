import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import itemService from '../services/itemService';
import ProductCard from '../components/item/ProductCard';
import Spinner from '../components/common/Spinner';

const CategoryPage = () => {
    const { categoryName } = useParams(); // URL se category ka naam lein
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchItems = async () => {
            try {
                setLoading(true);
                const allItems = await itemService.getItems();
                // Saare items mein se is category ke items ko filter karein
                const filteredItems = allItems.filter(
                    item => item.category.toLowerCase() === categoryName.toLowerCase()
                );
                setItems(filteredItems);
            } catch (err) {
                setError('Could not fetch items for this category.');
            } finally {
                setLoading(false);
            }
        };
        fetchItems();
    }, [categoryName]);

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 capitalize">
                {categoryName}
            </h1>
            {loading ? (
                <Spinner />
            ) : error ? (
                <p className="text-center text-red-500">{error}</p>
            ) : items.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {items.map(item => (
                        <ProductCard key={item._id} product={item} />
                    ))}
                </div>
            ) : (
                <p className="text-center text-gray-500">No items found in this category yet.</p>
            )}
        </div>
    );
};

export default CategoryPage;