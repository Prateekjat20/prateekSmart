// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../../contexts/AuthContext';
// import userService from '../../services/userService';
// import Spinner from '../common/Spinner';
// import { Link } from 'react-router-dom';

// const MyItems = () => {
//     const { user } = useAuth();
//     const [items, setItems] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [activeTab, setActiveTab] = useState('active');

//     useEffect(() => {
//         const fetchItems = async () => {
//             if (user?.info?._id) {
//                 try {
//                     setLoading(true);
//                     const data = await userService.getUserItems(user.info._id);
//                     if (data.success) {
//                         setItems(data.items);
//                     }
//                 } catch (error) {
//                     console.error("Failed to fetch user items", error);
//                 } finally {
//                     setLoading(false);
//                 }
//             }
//         };
//         fetchItems();
//     }, [user]);

//     // Abhi ke liye, hum tabs ke liye data filter nahi kar rahe hain.
//     // Baad mein jab aapke paas item ka status hoga, tab aap yahan filter laga sakte hain.
//     const filteredItems = items; 

//     return (
//         <div>
//             <div className="flex justify-between items-center mb-6">
//                 <h1 className="text-3xl font-bold text-gray-800">My Items</h1>
//                 <Link to="/upload-item" className="bg-teal-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600">
//                     + List New Item
//                 </Link>
//             </div>

//             {/* --- Tabs --- */}
//             <div className="border-b border-gray-200 mb-6">
//                 <nav className="flex space-x-8" aria-label="Tabs">
//                     <button 
//                         onClick={() => setActiveTab('active')}
//                         className={`py-4 px-1 border-b-2 font-medium text-sm ${
//                             activeTab === 'active' 
//                             ? 'border-teal-500 text-teal-600' 
//                             : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
//                         }`}
//                     >
//                         Active
//                     </button>
//                     <button 
//                         onClick={() => setActiveTab('rented')}
//                         className={`py-4 px-1 border-b-2 font-medium text-sm ${
//                             activeTab === 'rented' 
//                             ? 'border-teal-500 text-teal-600' 
//                             : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
//                         }`}
//                     >
//                         Rented Out
//                     </button>
//                 </nav>
//             </div>

//             {/* --- Items List --- */}
//             {loading ? (
//                 <Spinner />
//             ) : filteredItems.length > 0 ? (
//                 <div className="space-y-4">
//                     {filteredItems.map(item => (
//                         <div key={item._id} className="bg-white p-4 rounded-lg shadow-sm border flex items-center">
//                             <img 
//                                 src={item.images[0]?.url || 'https://placehold.co/100x100'} 
//                                 alt={item.name}
//                                 className="w-20 h-20 rounded-md object-cover"
//                             />
//                             <div className="ml-4 flex-grow">
//                                 <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
//                                 <p className="text-sm text-gray-500">₹{item.price}/{item.listingType === 'rent' ? 'day' : ''}</p>
//                             </div>
//                             <div className="ml-4">
//                                 <button className="text-sm font-medium text-teal-600 hover:text-teal-800">Manage</button>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             ) : (
//                 <div className="text-center py-12 bg-gray-50 rounded-lg">
//                     <p className="text-gray-500">You haven't listed any items yet.</p>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default MyItems;

//change 2
// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../../contexts/AuthContext';
// import itemService from '../../services/itemService';
// import userService from '../../services/userService';
// import Spinner from '../common/Spinner';
// import { Link } from 'react-router-dom';

// const MyItems = () => {
//     const { user } = useAuth();
//     const [items, setItems] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [activeTab, setActiveTab] = useState('active');

//     // Items fetch karne ke liye function
//     const fetchItems = async () => {
//         if (user?._id) {
//             try {
//                 setLoading(true);
//                 const data = await userService.getUserItems(user._id);
//                 if (data.success) {
//                     setItems(data.items);
//                 }
//             } catch (error) {
//                 console.error("Failed to fetch user items", error);
//             } finally {
//                 setLoading(false);
//             }
//         }
//     };

//     useEffect(() => {
//         fetchItems();
//     }, [user]);

//     // Delete button ka logic
//     const handleDelete = async (itemId) => {
//         // User se confirmation poochein
//         if (window.confirm('Are you sure you want to delete this item? This action cannot be undone.')) {
//             try {
//                 await itemService.deleteItem(itemId, user.token);
//                 // Item delete hone ke baad list ko refresh karein
//                 fetchItems(); 
//             } catch (error) {
//                 console.error("Failed to delete item", error);
//                 alert('Could not delete the item.');
//             }
//         }
//     };

//     const filteredItems = items; 

//     return (
//         <div>
//             <div className="flex justify-between items-center mb-6">
//                 <h1 className="text-3xl font-bold text-gray-800">My Items</h1>
//                 <Link to="/upload-item" className="bg-teal-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600">
//                     + List New Item
//                 </Link>
//             </div>

//             {/* --- Tabs --- */}
//             <div className="border-b border-gray-200 mb-6">
//                 <nav className="flex space-x-8">
//                     {/* ... tabs ka code ... */}
//                 </nav>
//             </div>

//             {/* --- Items List --- */}
//             {loading ? (
//                 <Spinner />
//             ) : filteredItems.length > 0 ? (
//                 <div className="space-y-4">
//                     {filteredItems.map(item => (
//                         <div key={item._id} className="bg-white p-4 rounded-lg shadow-sm border flex items-center gap-4">
//                             <img 
//                                 src={item.images[0]?.url || 'https://placehold.co/100x100'} 
//                                 alt={item.name}
//                                 className="w-20 h-20 rounded-md object-cover"
//                             />
//                             <div className="flex-grow">
//                                 <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
//                                 <p className="text-sm text-gray-500">₹{item.price}/{item.listingType === 'rent' ? 'day' : ''}</p>
//                             </div>
//                             <div className="flex items-center gap-4">
//                                 {/* Abhi ke liye Edit button item page par le jaayega */}
//                                 <Link to={`/item/edit/${item._id}`} className="text-sm font-medium text-blue-600 hover:text-blue-800">Edit</Link>
//                                 <button 
//                                     onClick={() => handleDelete(item._id)}
//                                     className="text-sm font-medium text-red-600 hover:text-red-800"
//                                 >
//                                     Delete
//                                 </button>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             ) : (
//                 <div className="text-center py-12 bg-gray-50 rounded-lg">
//                     <p className="text-gray-500">You haven't listed any items yet.</p>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default MyItems;

//change 3
// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../../contexts/AuthContext';
// import userService from '../../services/userService';
// import Spinner from '../common/Spinner';
// import { Link } from 'react-router-dom';

// const MyItems = () => {
//     const { user } = useAuth();
//     const [items, setItems] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [activeTab, setActiveTab] = useState('active');

//     useEffect(() => {
//         const fetchItems = async () => {
//             // Yahan galti thi: user.info._id ke bajaye user._id hona chahiye
//             if (user?._id) {
//                 try {
//                     setLoading(true);
//                     const data = await userService.getUserItems(user._id);
//                     if (data.success) {
//                         setItems(data.items);
//                     }
//                 } catch (error) {
//                     console.error("Failed to fetch user items", error);
//                 } finally {
//                     setLoading(false);
//                 }
//             } else {
//                 // Agar user object nahi hai, toh loading band kar dein
//                 setLoading(false);
//             }
//         };
//         fetchItems();
//     }, [user]);

//     // Abhi ke liye, hum tabs ke liye data filter nahi kar rahe hain.
//     const filteredItems = items; 

//     return (
//         <div>
//             <div className="flex justify-between items-center mb-6">
//                 <h1 className="text-3xl font-bold text-gray-800">My Items</h1>
//                 <Link to="/upload-item" className="bg-teal-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600">
//                     + List New Item
//                 </Link>
//             </div>

//             {/* --- Tabs --- */}
//             <div className="border-b border-gray-200 mb-6">
//                 <nav className="flex space-x-8" aria-label="Tabs">
//                     <button 
//                         onClick={() => setActiveTab('active')}
//                         className={`py-4 px-1 border-b-2 font-medium text-sm ${
//                             activeTab === 'active' 
//                             ? 'border-teal-500 text-teal-600' 
//                             : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
//                         }`}
//                     >
//                         Active
//                     </button>
//                     <button 
//                         onClick={() => setActiveTab('rented')}
//                         className={`py-4 px-1 border-b-2 font-medium text-sm ${
//                             activeTab === 'rented' 
//                             ? 'border-teal-500 text-teal-600' 
//                             : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
//                         }`}
//                     >
//                         Rented Out
//                     </button>
//                 </nav>
//             </div>

//             {/* --- Items List --- */}
//             {loading ? (
//                 <Spinner />
//             ) : filteredItems.length > 0 ? (
//                 <div className="space-y-4">
//                     {filteredItems.map(item => (
//                         <div key={item._id} className="bg-white p-4 rounded-lg shadow-sm border flex items-center">
//                             <img 
//                                 src={item.images[0]?.url || 'https://placehold.co/100x100'} 
//                                 alt={item.name}
//                                 className="w-20 h-20 rounded-md object-cover"
//                             />
//                             <div className="ml-4 flex-grow">
//                                 <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
//                                 <p className="text-sm text-gray-500">₹{item.price}/{item.listingType === 'rent' ? 'day' : ''}</p>
//                             </div>
//                             <div className="ml-4">
//                                 <button className="text-sm font-medium text-teal-600 hover:text-teal-800">Manage</button>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             ) : (
//                 <div className="text-center py-12 bg-gray-50 rounded-lg">
//                     <p className="text-gray-500">You haven't listed any items yet.</p>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default MyItems;

// 


//change 4

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import itemService from '../../services/itemService';
import userService from '../../services/userService';
import Spinner from '../common/Spinner';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const MyItems = () => {
    const { user } = useAuth();
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('active');

    // Items fetch karne ke liye function
    const fetchItems = async () => {
        if (user?._id) {
            try {
                setLoading(true);
                const data = await userService.getUserItems(user._id);
                if (data.success) {
                    setItems(data.items);
                }
            } catch (error) {
                console.error("Failed to fetch user items", error);
                toast.error("Could not fetch your items.");
            } finally {
                setLoading(false);
            }
        }
    };

    useEffect(() => {
        fetchItems();
    }, [user]);

    // Delete button ka logic
    const handleDelete = async (itemId) => {
        // User se confirmation poochein
        if (window.confirm('Are you sure you want to delete this item? This action cannot be undone.')) {
            try {
                await itemService.deleteItem(itemId, user.token);
                toast.success("Item deleted successfully!");
                // Item delete hone ke baad list ko refresh karein
                fetchItems(); 
            } catch (error) {
                console.error("Failed to delete item", error);
                toast.error('Could not delete the item.');
            }
        }
    };

    const filteredItems = items; 

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">My Items</h1>
                <Link to="/upload-item" className="bg-teal-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600">
                    + List New Item
                </Link>
            </div>

            {/* --- Tabs --- */}
            <div className="border-b border-gray-200 mb-6">
                <nav className="flex space-x-8">
                    {/* ... tabs ka code ... */}
                </nav>
            </div>

            {/* --- Items List --- */}
            {loading ? (
                <Spinner />
            ) : filteredItems.length > 0 ? (
                <div className="space-y-4">
                    {filteredItems.map(item => (
                        <div key={item._id} className="bg-white p-4 rounded-lg shadow-sm border flex items-center gap-4">
                            <img 
                                src={item.images[0]?.url || 'https://placehold.co/100x100'} 
                                alt={item.name}
                                className="w-20 h-20 rounded-md object-cover"
                            />
                            <div className="flex-grow">
                                <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
                                <p className="text-sm text-gray-500">₹{item.price}/{item.listingType === 'rent' ? 'day' : ''}</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <Link to={`/item/edit/${item._id}`} className="text-sm font-medium text-blue-600 hover:text-blue-800">Edit</Link>
                                <button 
                                    onClick={() => handleDelete(item._id)}
                                    className="text-sm font-medium text-red-600 hover:text-red-800"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <p className="text-gray-500">You haven't listed any items yet.</p>
                </div>
            )}
        </div>
    );
};

export default MyItems;