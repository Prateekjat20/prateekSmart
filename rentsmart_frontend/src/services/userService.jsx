import axios from 'axios';

const API_URL = '/api/users';
const RENTALS_API_URL = '/api/rentals'; // Rentals ke liye alag URL

// --- Profile ---

// Logged-in user ki profile details fetch karein
const getMyProfile = async (token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await axios.get(`${API_URL}/profile`, config);
    return response.data;
};

// Logged-in user ki profile update karein
const updateMyProfile = async (profileData, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await axios.put(`${API_URL}/profile`, profileData, config);
    return response.data;
};

// --- User's Items ---

// Kisi bhi user ke saare listed items fetch karein
const getUserItems = async (userId) => {
    const response = await axios.get(`${API_URL}/${userId}/items`);
    return response.data;
};

// --- User's Rentals ---

// Logged-in user ke saare rentals fetch karein
const getMyRentals = async (token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await axios.get(`${RENTALS_API_URL}/myrentals`, config);
    return response.data;
};

//dashboardStat
// YEH NAYA FUNCTION ADD KAREIN 👇
const getDashboardStats = async (token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await axios.get(`${API_URL}/stats`, config);
    return response.data;
};

// --- Service Object ---
// Saare functions ko yahan export karein
const userService = {
    getMyProfile,
    updateMyProfile,
    getDashboardStats,
    getUserItems,
    getMyRentals,
};

export default userService;