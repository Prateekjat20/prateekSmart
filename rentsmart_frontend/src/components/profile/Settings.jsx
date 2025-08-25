import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import userService from '../../services/userService';
import Spinner from '../common/Spinner';
import { toast } from 'react-toastify';

const Settings = () => {
    const { user, setUser } = useAuth(); // setUser ko AuthContext se lein
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        bio: '',
        address: { city: '', state: '' }
    });
    const [loading, setLoading] = useState(true);

    // Jab component load ho, user ki current details form mein bharein
    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                bio: user.bio || '',
                address: {
                    city: user.address?.city || '',
                    state: user.address?.state || ''
                }
            });
            setLoading(false);
        }
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    
    const handleAddressChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            address: { ...prev.address, [name]: value }
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const updatedUser = await userService.updateMyProfile(formData, user.token);
            // AuthContext mein bhi user ko update karein taaki poore app mein changes dikhein
            setUser(prev => ({ ...prev, ...updatedUser }));
            toast.success('Profile updated successfully!');
        } catch (error) {
            toast.error('Failed to update profile.');
            console.error(error);
        }
    };

    if (loading) return <Spinner />;

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Settings</h1>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Your Name</label>
                    <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className="mt-1 block w-full p-2 border rounded-md" />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                    <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} className="mt-1 block w-full p-2 border rounded-md" />
                </div>
                <div>
                    <label htmlFor="bio" className="block text-sm font-medium text-gray-700">Your Bio</label>
                    <textarea name="bio" id="bio" rows="3" value={formData.bio} onChange={handleChange} className="mt-1 block w-full p-2 border rounded-md"></textarea>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="city" className="block text-sm font-medium text-gray-700">City</label>
                        <input type="text" name="city" id="city" value={formData.address.city} onChange={handleAddressChange} className="mt-1 block w-full p-2 border rounded-md" />
                    </div>
                    <div>
                        <label htmlFor="state" className="block text-sm font-medium text-gray-700">State</label>
                        <input type="text" name="state" id="state" value={formData.address.state} onChange={handleAddressChange} className="mt-1 block w-full p-2 border rounded-md" />
                    </div>
                </div>
                <div className="flex justify-end">
                    <button type="submit" className="bg-teal-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-teal-600">
                        Save Changes
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Settings;