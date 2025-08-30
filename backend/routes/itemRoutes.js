    // const express = require('express');
    // const router = express.Router();
    // const {
    //   getItems,
    //   getFeaturedItems, // Naya import
    //   getItemById,
    //   createItem,
    //   updateItem,
    //   deleteItem,
    // } = require('../controllers/itemController');
    // const { protect } = require('../middlewares/authMiddleware');
    // const upload = require('../middlewares/uploadMiddleware');

    // router.route('/').get(getItems).post(protect, upload, createItem);
    
    // // --- Naya Featured Route ---
    // // Is line ko /:id se pehle rakhein
    // router.route('/featured').get(getFeaturedItems); 

    // router
    //   .route('/:id')
    //   .get(getItemById)
    //   .put(protect, updateItem)
    //   .delete(protect, deleteItem);

    // module.exports = router;
    
const express = require('express');
const router = express.Router();

// --- Controller and Middleware Imports ---
const {
    getItems,
    getFeaturedItems,
    getItemById,
    createItem,
    updateItem,
    deleteItem,
    suggestPrice,
    getItemsByCategory,
} = require('../controllers/itemController');
const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware'); // 👈 YEH LINE ZAROORI THI

//--------------------------------------------------------------------------//
//                          API Routes
//--------------------------------------------------------------------------//

// --- Routes for the entire item collection ---
// GET /api/items       -> Fetches all items
// POST /api/items      -> Creates a new item (protected, requires login & image upload)
router.route('/')
    .get(getItems)
    .post(protect, upload.array('images', 4), createItem); // Use .array() for multiple files

// --- Specialized GET routes ---
// GET /api/items/featured  -> Fetches only featured items
router.route('/featured').get(getFeaturedItems);

// GET /api/items/category/:categoryName -> Fetches items by their category
router.route('/category/:categoryName').get(getItemsByCategory);

// POST /api/items/suggest-price
router.route('/suggest-price').post(protect, suggestPrice);


// --- Routes for a single item (by ID) ---
// IMPORTANT: Routes with parameters like '/:id' should always be last.
// GET /api/items/:id       -> Fetches a single item
// PUT /api/items/:id       -> Updates a single item (protected)
// DELETE /api/items/:id    -> Deletes a single item (protected)
router
    .route('/:id')
    .get(getItemById)
    .put(protect, updateItem)
    .delete(protect, deleteItem);

module.exports = router;