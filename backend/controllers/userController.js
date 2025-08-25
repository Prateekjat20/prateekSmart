// const User = require('../models/userModel');

// /**
//  * @desc    Get user profile
//  * @route   GET /api/users/profile
//  * @access  Private
//  */
// const getUserProfile = async (req, res, next) => {
//   try {
//     const user = await User.findById(req.user._id);

//     if (user) {
//       res.json({
//         _id: user._id,
//         name: user.name,
//         email: user.email,
//         phone: user.phone,
//         address: user.address,
//         isAdmin: user.isAdmin,
//       });
//     } else {
//       res.status(404);
//       throw new Error('User not found');
//     }
//   } catch (error) {
//     next(error);
//   }
// };

// /**
//  * @desc    Update user profile
//  * @route   PUT /api/users/profile
//  * @access  Private
//  */
// const updateUserProfile = async (req, res, next) => {
//     try {
//         const user = await User.findById(req.user._id);

//         if (user) {
//             user.name = req.body.name || user.name;
//             user.email = req.body.email || user.email;
//             user.phone = req.body.phone || user.phone;
//             user.address = req.body.address || user.address;
            
//             if(req.body.password) {
//                 user.password = req.body.password;
//             }

//             const updatedUser = await user.save();

//             res.json({
//                 _id: updatedUser._id,
//                 name: updatedUser.name,
//                 email: updatedUser.email,
//                 isAdmin: updatedUser.isAdmin,
//                 // Do not send the token back on profile update
//             });

//         } else {
//             res.status(404);
//             throw new Error('User not found');
//         }
//     } catch (error) {
//         next(error);
//     }
// };




//------------------------------------------------------------

const asyncHandler = require('express-async-handler');
const User = require('../models/userModel');
const Item = require('../models/itemModel');
const Rental = require('../models/rentalModel'); 

//--------------------------------------------------------------------------//
// @desc    Get current user's profile
// @route   GET /api/users/profile
// @access  Private
//--------------------------------------------------------------------------//
const getUserProfile = asyncHandler(async (req, res) => {
    // req.user humein 'protect' middleware se milta hai
    const user = await User.findById(req.user._id).select('-password'); // Password ko chhodkar sab bhejein
    
    if (user) {
        res.json(user);
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

//--------------------------------------------------------------------------//
// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
//--------------------------------------------------------------------------//
const updateUserProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        user.name = req.body.name || user.name;
        user.bio = req.body.bio || user.bio;
        
        // Address ko update karein
        if (req.body.address) {
            user.address.street = req.body.address.street || user.address.street;
            user.address.city = req.body.address.city || user.address.city;
            user.address.state = req.body.address.state || user.address.state;
            user.address.zipCode = req.body.address.zipCode || user.address.zipCode;
        }

        // Agar user naya password bhejta hai, toh use update karein
        if (req.body.password) {
            user.password = req.body.password; // pre-save hook isko hash kar dega
        }

        const updatedUser = await user.save();

        // Updated user ki details (bina password ke) waapas bhejein
        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            bio: updatedUser.bio,
            address: updatedUser.address,
            // ... baaki ki details
        });

    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

//--------------------------------------------------------------------------//
// @desc    Get all items listed by a specific user
// @route   GET /api/users/:id/items
// @access  Public
//--------------------------------------------------------------------------//
const getUserItems = asyncHandler(async (req, res) => {
    const userId = req.params.id;
    
    // Database mein woh saare items dhoondhein jinka 'user' field is ID se match karta hai
    const items = await Item.find({ user: userId }).sort({ createdAt: -1 });
    
    res.json({ success: true, items });
});

//--------------------------------------------------------------------------//
// @desc    Update user avatar
// @route   PUT /api/users/profile/avatar
// @access  Private
//--------------------------------------------------------------------------//
const updateUserAvatar = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);

    if (!user) {
        res.status(404);
        throw new Error('User not found');
    }

    // Check karein ki file upload hui hai ya nahi
    if (!req.file) {
        res.status(400);
        throw new Error('Please upload an image file.');
    }

    // Optional: Agar user ka pehle se avatar hai, toh use Cloudinary se delete karein
    if (user.avatar && user.avatar.public_id) {
        // await cloudinary.uploader.destroy(user.avatar.public_id);
    }

    // Naye avatar ki details save karein (yeh details humein uploadMiddleware se milti hain)
    user.avatar = {
        public_id: req.file.filename,
        url: req.file.path,
    };

    const updatedUser = await user.save();

    res.json({
        message: 'Avatar updated successfully',
        avatar: updatedUser.avatar,
    });
});



//--------------------------------------------------------------------------//
// @desc    Get stats for the user dashboard
// @route   GET /api/users/stats
// @access  Private
//--------------------------------------------------------------------------//
const getDashboardStats = asyncHandler(async (req, res) => {
    const userId = req.user._id;

    // 1. User ke total active items ginein
    const activeProducts = await Item.countDocuments({ user: userId });

    // 2. User ki total kamai calculate karein
    // Un saare rentals ko dhoondhein jinka owner yeh user hai
    const completedRentals = await Rental.find({ owner: userId, status: 'completed' });
    const totalEarnings = completedRentals.reduce((acc, rental) => acc + rental.totalPrice, 0);

    // 3. Total requests (Abhi ke liye placeholder)
    const requestsRaised = 0;

    res.json({
        success: true,
        stats: {
            activeProducts,
            totalEarnings,
            requestsRaised,
        }
    });
});






// Apne puraane functions (registerUser, loginUser) ko yahan shaamil karein
// const registerUser = asyncHandler(async (req, res) => { /* ... */ });
// const loginUser = asyncHandler(async (req, res) => { /* ... */ });


// Sab functions ko sahi se export karein
module.exports = { 
    // registerUser, 
    // loginUser,
    getUserProfile, 
    updateUserAvatar,
     getDashboardStats, 
    updateUserProfile, 
    getUserItems
};


// module.exports = { getUserProfile, updateUserProfile , getUserItems};