import axios from 'axios';

const API_URL = '/api/items';

// Saare items fetch karein
const getItems = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// City ke hisaab se featured items fetch karein
const getFeaturedItemsByCity = async (city) => {
    const response = await axios.get(`${API_URL}/featured`, {
        params: { city }
    });
    return response.data;
};

// Category ke hisaab se items fetch karein
const getItemsByCategory = async (categoryName) => {
    const response = await axios.get(`${API_URL}/category/${categoryName}`);
    return response.data;
};

// Ek item ko uski ID se fetch karein
const getItemById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};

// === FIX: Naya item create karein ===
// Yeh POST request use karega
const createItem = async (itemData, token) => {
    const config = {
        headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await axios.post(API_URL, itemData, config);
    return response.data;
};

// Item ko update karein
const updateItem = async (itemId, itemData, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await axios.put(`${API_URL}/${itemId}`, itemData, config);
    return response.data;
};

// Item ko delete karein
const deleteItem = async (itemId, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await axios.delete(`${API_URL}/${itemId}`, config);
    return response.data;
};

// === NAYA FUNCTION: AI Price Suggestion ke liye ===
const getPriceSuggestion = async (itemData, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await axios.post(`${API_URL}/suggest-price`, itemData, config);
    return response.data;
};


const itemService = {
    getItems,
    getItemById,
    createItem,
    updateItem,
    deleteItem,
    getItemsByCategory,
    getFeaturedItemsByCity,
    getPriceSuggestion, // 👈 Naye function ko yahan export karein
};

export default itemService;