import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext'; // Make sure this path is correct
import rentalService from '../../services/rentalService';
import Spinner from '../common/Spinner'; // Assuming you have a Spinner component

const IncomingRequests = () => {
    const { user } = useAuth(); // Get the user object from your AuthContext
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // This useEffect will run when the component loads, and whenever the 'user' object changes.
    useEffect(() => {
        // --- IMPORTANT ---
        // Double-check what your user object looks like.
        // You can uncomment the line below to see its structure in the console.
        // console.log('User object from context:', user);

        const fetchRequests = async () => {
            // This is the most critical part. We only make the API call
            // if we are sure that the user is logged in and we have a token.
            if (user && user.token) {
                try {
                    setLoading(true);
                    setError(''); // Clear previous errors
                    const data = await rentalService.getIncomingRequests(user.token);
                    
                    // Filter for requests that are still pending
                    setRequests(data.filter(req => req.status === 'pending'));

                } catch (err) {
                    setError('Could not fetch requests. Please try again later.');
                    console.error("Fetch error:", err);
                } finally {
                    setLoading(false);
                }
            } else {
                // If there's no user or token, we don't attempt to fetch data.
                setLoading(false);
            }
        };

        fetchRequests();
    }, [user]); // The dependency array ensures this runs when the user logs in.

    const handleStatusUpdate = async (id, status) => {
        try {
            // Optimistically remove the item from the UI
            setRequests(prevRequests => prevRequests.filter(req => req._id !== id));
            // Call the service to update the status in the backend
            await rentalService.updateRentalStatus(id, status, user.token);
        } catch (error) {
            setError(`Failed to ${status} the request. Please refresh and try again.`);
            console.error("Update error:", error);
            // NOTE: In a real app, you might want to add the request back to the list if the API call fails.
        }
    };

    if (loading) {
        return <Spinner />;
    }

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6">Incoming Rental Requests</h2>
            {error && <p className="text-red-500 bg-red-100 p-3 rounded-md">{error}</p>}
            
            {requests.length === 0 && !error ? (
                <p className="text-gray-500">You have no new rental requests.</p>
            ) : (
                <div className="space-y-4">
                    {requests.map((req) => (
                        <div key={req._id} className="bg-white p-4 rounded-lg shadow-sm border flex flex-col md:flex-row justify-between items-center">
                            <div>
                                <p className="font-bold">{req.itemId.name}</p>
                                <p className="text-sm text-gray-600">
                                    Requested by: <span className="font-semibold">{req.renterId.name}</span>
                                </p>
                                <p className="text-sm text-gray-500">
                                    Dates: {new Date(req.startDate).toLocaleDateString()} - {new Date(req.endDate).toLocaleDateString()}
                                </p>
                            </div>
                            <div className="flex gap-3 mt-4 md:mt-0">
                                <button 
                                    onClick={() => handleStatusUpdate(req._id, 'accepted')}
                                    className="bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600 transition-colors"
                                >
                                    Accept
                                </button>
                                <button 
                                    onClick={() => handleStatusUpdate(req._id, 'rejected')}
                                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                                >
                                    Reject
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default IncomingRequests;