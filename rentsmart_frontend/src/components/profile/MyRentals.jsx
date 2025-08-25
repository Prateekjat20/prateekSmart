import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import userService from '../../services/userService'; // Humne userService pehle hi bana liya tha
import Spinner from '../common/Spinner';
import { Link } from 'react-router-dom';

const MyRentals = () => {
    const { user } = useAuth();
    const [rentals, setRentals] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRentals = async () => {
            if (user?.token) {
                try {
                    setLoading(true);
                    // userService mein naya function add karna hoga
                    const data = await userService.getMyRentals(user.token);
                    setRentals(data);
                } catch (error) {
                    console.error("Failed to fetch user rentals", error);
                } finally {
                    setLoading(false);
                }
            }
        };
        fetchRentals();
    }, [user]);

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">My Rentals</h1>
            
            {loading ? (
                <Spinner />
            ) : rentals.length > 0 ? (
                <div className="space-y-4">
                    {rentals.map(rental => (
                        <div key={rental._id} className="bg-white p-4 rounded-lg shadow-sm border flex items-center gap-4">
                            <img 
                                src={rental.item.images[0]?.url || 'https://placehold.co/100x100'} 
                                alt={rental.item.name}
                                className="w-20 h-20 rounded-md object-cover"
                            />
                            <div className="flex-grow">
                                <h3 className="font-bold text-lg text-gray-800">{rental.item.name}</h3>
                                <p className="text-sm text-gray-500">
                                    Rented until: {new Date(rental.rentEndDate).toLocaleDateString()}
                                </p>
                                <p className="text-sm text-gray-500">
                                    Owner: {rental.owner.name}
                                </p>
                            </div>
                            <div className="ml-4">
                                <button className="text-sm font-medium text-red-600 hover:text-red-800">
                                    Return Item
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <p className="text-gray-500">You haven't rented any items yet.</p>
                     <Link to="/items" className="mt-4 inline-block bg-teal-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-teal-600">
                        Explore Items
                    </Link>
                </div>
            )}
        </div>
    );
};

export default MyRentals;