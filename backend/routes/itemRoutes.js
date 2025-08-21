    const express = require('express');
    const router = express.Router();
    const {
      getItems,
      getFeaturedItems, // Naya import
      getItemById,
      createItem,
      updateItem,
      deleteItem,
    } = require('../controllers/itemController');
    const { protect } = require('../middlewares/authMiddleware');
    const upload = require('../middlewares/uploadMiddleware');

    router.route('/').get(getItems).post(protect, upload, createItem);
    
    // --- Naya Featured Route ---
    // Is line ko /:id se pehle rakhein
    router.route('/featured').get(getFeaturedItems); 

    router
      .route('/:id')
      .get(getItemById)
      .put(protect, updateItem)
      .delete(protect, deleteItem);

    module.exports = router;
    