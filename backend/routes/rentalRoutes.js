const express = require('express');
const router = express.Router();

// Controller functions ko import karein
const {
    createRental,
    getMyRentals,
    updateRentalStatus,
    getIncomingRequests, // Naya function import karein
} = require('../controllers/rentalController');

// Middleware import karein
const { protect } = require('../middlewares/authMiddleware');

// POST /api/rentals -> Naya rental order banayein
router.route('/').post(protect, createRental);

// GET /api/rentals/myrentals -> Renter apne rentals dekhega
router.route('/myrentals').get(protect, getMyRentals);

// === YEH NAYA ROUTE HAI ===
// GET /api/rentals/incoming -> Owner apne items par aayi requests dekhega
router.route('/incoming').get(protect, getIncomingRequests);

// PATCH /api/rentals/:id -> Owner rental ka status update karega
router.route('/:id').patch(protect, updateRentalStatus);

module.exports = router;