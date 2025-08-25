// const express = require('express');
// const router = express.Router();

// // --- Controller and Middleware Imports ---
// const {
//     // registerUser, // Maan rahe hain ki yeh functions aapke controller mein hain
//     // loginUser,    // Maan rahe hain ki yeh functions aapke controller mein hain
//     getUserProfile,
//     updateUserProfile,
//     updateUserAvatar,
//       getDashboardStats, 
//     getUserItems

// } = require('../controllers/userController');
// const { protect } = require('../middlewares/authMiddleware');


// //--------------------------------------------------------------------------//
// //                          API Routes
// //--------------------------------------------------------------------------//

// // --- Public Authentication Routes ---
// // POST /api/users/register -> Naya user register karein
// // router.post('/register', registerUser); 
// // POST /api/users/login -> User ko login karein
// // router.post('/login', loginUser);


// // --- Private Profile Route ---
// // GET /api/users/profile -> Logged-in user ki profile dekhein
// // PUT /api/users/profile -> Logged-in user ki profile update karein
// router.route('/profile')
//     .get(protect, getUserProfile)
//     .put(protect, updateUserProfile);

// // GET /api/users/stats
// router.route('/stats').get(protect, getDashboardStats);
// // --- Public Route for User's Items ---
// // GET /api/users/:id/items -> Kisi bhi user ke saare items dekhein
// router.route('/:id/items').get(getUserItems);

// router.route('/profile/avatar')
//     .put(protect, upload.single('avatar'), updateUserAvatar); 

// module.exports = router;


const express = require('express');
const router = express.Router();

// --- Controller and Middleware Imports ---
const {
    // registerUser,
    // loginUser,
    getUserProfile,
    updateUserProfile,
    getUserItems,
    updateUserAvatar,
    getDashboardStats, // Isse bhi import kar lein
} = require('../controllers/userController');
const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware'); // 👈 YEH LINE ZAROORI HAI

//--------------------------------------------------------------------------//
//                          API Routes
//--------------------------------------------------------------------------//

// --- Profile Routes ---
router.route('/profile')
    .get(protect, getUserProfile)
    .put(protect, updateUserProfile);

// --- Avatar Upload Route ---
router.route('/profile/avatar')
    .put(protect, upload.single('avatar'), updateUserAvatar);

// --- Dashboard Stats Route ---
router.route('/stats').get(protect, getDashboardStats);

// --- User's Items Route ---
router.route('/:id/items').get(getUserItems);

module.exports = router;
