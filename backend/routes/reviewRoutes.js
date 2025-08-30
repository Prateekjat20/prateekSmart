const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { createItemReview, getItemReviews } = require('../controllers/reviewController'); // 👈 Naya function import karein

// POST /api/reviews/:itemId -> Naya review banayein
// GET /api/reviews/:itemId -> Item ke saare reviews fetch karein
router.route('/:itemId')
    .post(protect, createItemReview)
    .get(getItemReviews); // 👈 Naya GET route

module.exports = router;