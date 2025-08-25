import axios from 'axios';

// Base URL ko theek rakhein, aakhri slash (/) hata dein
const API_URL = '/api/items';

// Saare items fetch karein
const getItems = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// Sirf featured items fetch karein (bina city ke)
const getFeaturedItems = async () => {
  const response = await axios.get(`${API_URL}/featured`);
  return response.data;
};

// NAYA FUNCTION: City ke hisaab se featured items fetch karein
const getFeaturedItemsByCity = async (city) => {
    // URL banayega: /api/items/featured?city=Indore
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

// Naya item create karein
const createItem = async (itemId,itemData, token) => {
  const config = {
    headers: {
      'Content-Type': 'multipart/form-data',
      Authorization: `Bearer ${token}`,
    },
  };
  // const response = await axios.post(API_URL, itemData, config);
    const response = await axios.put(`${API_URL}/${itemId}`, itemData, config);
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


const itemService = {
  getItems,
  getFeaturedItems,
  getItemById,
  createItem,
  updateItem, // 👈 Naya function
  deleteItem,
  getItemsByCategory,
  getFeaturedItemsByCity, // 👈 Naye function ko yahan export karna zaroori hai
};

export default itemService;