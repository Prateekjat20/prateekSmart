import axios from 'axios';

const API_URL = '/api/items/';

// Fetch all items
const getItems = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// Fetch only featured items
const getFeaturedItems = async () => {
  const response = await axios.get(API_URL + 'featured');
  return response.data;
};

// Fetch a single item by its ID
const getItemById = async (id) => {
  const response = await axios.get(API_URL + id);
  return response.data;
};

// Create a new item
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


const itemService = {
  getItems,
  getFeaturedItems, // Naya function yahan add karein
  getItemById,
  createItem,
};

export default itemService;
