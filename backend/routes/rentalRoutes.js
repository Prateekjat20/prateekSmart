const express = require('express');
const router = express.Router();
const {
    createRental,
    getMyRentals,
} = require('../controllers/rentalController');
const { protect } = require('../middlewares/authMiddleware');

// POST /api/rentals -> Naya rental order banayein
router.route('/').post(protect, createRental);

// GET /api/rentals/myrentals -> Apne saare rentals dekhein
router.route('/myrentals').get(protect, getMyRentals);

module.exports = router;
