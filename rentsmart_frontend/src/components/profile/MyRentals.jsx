import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import rentalService from '../../services/rentalService';
import paymentService from '../../services/paymentService';
import reviewService from '../../services/reviewService'; // 👈 Nayi service
import Spinner from '../common/Spinner';
import StarRating from '../common/StarRating'; // 👈 Naya Star component
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

// --- Review Modal Component (Isi file mein banaya gaya hai) ---
const ReviewModal = ({ item, onClose, onReviewSubmit }) => {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (rating === 0) {
            toast.error("Please select a star rating.");
            return;
        }
        setIsLoading(true);
        try {
            await onReviewSubmit(item._id, { rating, comment });
            toast.success("Thank you for your review!");
            onClose();
        } catch (error) {
            toast.error(error.response?.data?.message || "Could not submit review.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4">
            <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Review "{item.name}"</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-center text-sm font-medium text-gray-700 mb-2">Your Rating</label>
                        <StarRating rating={rating} setRating={setRating} />
                    </div>
                    <div className="mb-6">
                        <label htmlFor="comment" className="block text-sm font-medium text-gray-700">Your Comments</label>
                        <textarea
                            id="comment"
                            rows="4"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500"
                            placeholder="How was your experience with the item and the owner?"
                            required
                        ></textarea>
                    </div>
                    <div className="flex justify-end gap-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
                        <button type="submit" disabled={isLoading} className="px-4 py-2 bg-teal-600 text-white font-semibold rounded-md hover:bg-teal-700 disabled:bg-gray-400">
                            {isLoading ? 'Submitting...' : 'Submit Review'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};


// --- MyRentals Page Component ---
const MyRentals = () => {
    const { user } = useAuth();
    const [rentals, setRentals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [payingRentalId, setPayingRentalId] = useState(null);

    // 👈 Naye States Review Modal ke liye
    const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
    const [selectedItemForReview, setSelectedItemForReview] = useState(null);

    useEffect(() => {
        const fetchMyRentals = async () => {
            if (user && user.token) {
                try {
                    setLoading(true);
                    const data = await rentalService.getMyRentals(user.token);
                    setRentals(data);
                } catch (err) {
                    setError('Failed to load your rentals.');
                    console.error(err);
                } finally {
                    setLoading(false);
                }
            } else {
                setLoading(false);
            }
        };
        fetchMyRentals();
    }, [user]);
    
    // 👈 Naye Functions Review ke liye
    const handleOpenReviewModal = (item) => {
        setSelectedItemForReview(item);
        setIsReviewModalOpen(true);
    };
    
    const handleReviewSubmit = async (itemId, reviewData) => {
        await reviewService.createReview(itemId, reviewData, user.token);
        // Optional: Update UI to show that review has been submitted
        setRentals(prevRentals => prevRentals.map(r => 
            r.itemId._id === itemId ? { ...r, alreadyReviewed: true } : r
        ));
    };

    const handlePayment = async (rental) => {
        // ... (Payment ka logic waise hi rahega)
        setPayingRentalId(rental._id);
        try {
            const orderData = await paymentService.createOrder(rental._id, user.token);
            const { data: order } = orderData;
            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                amount: order.amount,
                currency: order.currency,
                name: "RentSmart",
                description: `Payment for ${rental.itemId.name}`,
                order_id: order.id,
                handler: async function (response) {
                    await paymentService.verifyPayment({ ...response, rentalId: rental._id }, user.token);
                    toast.success("Payment Successful! Your rental is confirmed.");
                    setRentals(prevRentals => prevRentals.map(r => r._id === rental._id ? { ...r, status: 'paid', paymentStatus: 'success' } : r));
                },
                prefill: { name: user.name, email: user.email, contact: user.phone, },
                theme: { color: "#0D9488" }
            };
            const rzp = new window.Razorpay(options);
            rzp.open();
            rzp.on('payment.failed', function (response){ toast.error("Payment Failed. Please try again."); console.error(response.error); });
        } catch (err) {
            toast.error("Could not initiate payment. Please try again later.");
            console.error(err);
        } finally {
            setPayingRentalId(null);
        }
    };

    if (loading) return <Spinner />;

    const getStatusBadgeColor = (status) => {
        switch (status) {
            case 'accepted': return 'bg-green-100 text-green-800';
            case 'paid': return 'bg-cyan-100 text-cyan-800';
            case 'rejected': return 'bg-red-100 text-red-800';
            case 'completed': return 'bg-blue-100 text-blue-800';
            default: return 'bg-yellow-100 text-yellow-800';
        }
    };

    return (
        <div>
            {isReviewModalOpen && (
                <ReviewModal 
                    item={selectedItemForReview}
                    onClose={() => setIsReviewModalOpen(false)}
                    onReviewSubmit={handleReviewSubmit}
                />
            )}
            
            <h2 className="text-2xl font-bold mb-6">My Rentals</h2>
            {error && <p className="text-red-500 bg-red-100 p-3 rounded-md">{error}</p>}
            
            {rentals.length === 0 && !error ? ( <p className="text-gray-500">You haven't rented any items yet.</p> ) : (
                <div className="space-y-4">
                    {rentals.map((rental) => {
                        if (!rental.itemId) return null;
                        return (
                            <div key={rental._id} className="bg-white p-4 rounded-lg shadow-sm border flex flex-col sm:flex-row items-center gap-4">
                                <img src={rental.itemId.images[0]?.url || 'https://placehold.co/100x100/E2E8F0/4A5568?text=No+Image'} alt={rental.itemId.name} className="w-24 h-24 sm:w-20 sm:h-20 object-cover rounded-md" />
                                <div className="flex-grow text-center sm:text-left">
                                    <Link to={`/item/${rental.itemId._id}`} className="font-bold hover:underline">{rental.itemId.name}</Link>
                                    <p className="text-sm text-gray-600">Owner: <span className="font-semibold">{rental.ownerId.name}</span></p>
                                    <p className="text-sm text-gray-500">Total Price: ₹{rental.totalPrice.toLocaleString()}</p>
                                </div>
                                <div className="text-center sm:text-right space-y-2">
                                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusBadgeColor(rental.status)}`}>
                                        {rental.status.charAt(0).toUpperCase() + rental.status.slice(1)}
                                    </span>
                                    
                                    {/* --- Conditional Buttons --- */}
                                    {rental.status === 'accepted' && (
                                        <button onClick={() => handlePayment(rental)} disabled={payingRentalId === rental._id} className="w-full sm:w-auto bg-green-500 text-white px-4 py-2 text-sm font-semibold rounded-lg hover:bg-green-600 disabled:bg-gray-400">
                                            {payingRentalId === rental._id ? 'Processing...' : 'Pay Now'}
                                        </button>
                                    )}

                                    {/* 👈 NAYA BUTTON */}
                                    {rental.status === 'completed' && !rental.alreadyReviewed && (
                                        <button onClick={() => handleOpenReviewModal(rental.itemId)} className="w-full sm:w-auto bg-blue-500 text-white px-4 py-2 text-sm font-semibold rounded-lg hover:bg-blue-600">
                                            Leave a Review
                                        </button>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default MyRentals;