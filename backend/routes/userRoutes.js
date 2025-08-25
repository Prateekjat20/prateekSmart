const express = require('express');
const router = express.Router();

// --- Controller and Middleware Imports ---
const {
    // registerUser, // Maan rahe hain ki yeh functions aapke controller mein hain
    // loginUser,    // Maan rahe hain ki yeh functions aapke controller mein hain
    getUserProfile,
    updateUserProfile,
      getDashboardStats, 
    getUserItems

} = require('../controllers/userController');
const { protect } = require('../middlewares/authMiddleware');


//--------------------------------------------------------------------------//
//                          API Routes
//--------------------------------------------------------------------------//

// --- Public Authentication Routes ---
// POST /api/users/register -> Naya user register karein
// router.post('/register', registerUser); 
// POST /api/users/login -> User ko login karein
// router.post('/login', loginUser);


// --- Private Profile Route ---
// GET /api/users/profile -> Logged-in user ki profile dekhein
// PUT /api/users/profile -> Logged-in user ki profile update karein
router.route('/profile')
    .get(protect, getUserProfile)
    .put(protect, updateUserProfile);

// GET /api/users/stats
router.route('/stats').get(protect, getDashboardStats);
// --- Public Route for User's Items ---
// GET /api/users/:id/items -> Kisi bhi user ke saare items dekhein
router.route('/:id/items').get(getUserItems);


module.exports = router;
