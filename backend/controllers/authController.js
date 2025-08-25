// const User = require('../models/userModel');
// const generateToken = require('../utils/generateToken');
// const crypto = require("crypto");

// /**
//  * @desc    Register a new user
//  * @route   POST /api/auth/register
//  * @access  Public
//  */
// const registerUser = async (req, res, next) => {
//   try {
//     const { name, email, password, confirmPassword, phone } = req.body;

//     if (password !== confirmPassword) {
//       res.status(400);
//       throw new Error("Passwords do not match");
//     }

//     const userExists = await User.findOne({ email });
//     if (userExists) {
//       res.status(400);
//       throw new Error("User already exists");
//     }

//     const user = await User.create({
//       name,
//       email,
//       password,
//       phone,
//     });

//     if (user) {
//       res.status(201).json({
//         _id: user._id,
//         name: user.name,
//         email: user.email,
//         phone: user.phone,
//         token: generateToken(user._id),
//       });
//     } else {
//       res.status(400);
//       throw new Error("Invalid user data");
//     }
//   } catch (error) {
//     next(error);
//   }
// };

// /**
//  * @desc    Authenticate user & get token
//  * @route   POST /api/auth/login
//  * @access  Public
//  */
// const loginUser = async (req, res, next) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (user && (await user.matchPassword(password))) {
//       res.json({
//         _id: user._id,
//         name: user.name,
//         email: user.email,
//         phone: user.phone,
//         token: generateToken(user._id),
//         verification: user.verification,
//         avatar: user.avatar,
//         bio: user.bio,
//         address: user.address,
//         phone: user.phone,
//       });
//     } else {
//       res.status(401);
//       throw new Error("Invalid email or password");
//     }
//   } catch (error) {
//     next(error);
//   }
// };

// /**
//  * @desc    Forgot password (dummy reset token)
//  * @route   POST /api/auth/forgot-password
//  * @access  Public
//  */
// const forgotPassword = async (req, res, next) => {
//   try {
//     const { email } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) {
//       res.status(404);
//       throw new Error("User not found");
//     }

//     // Simple reset token (you can send via email in production)
//     const resetToken = crypto.randomBytes(20).toString("hex");

//     // Save token in DB temporarily
//     user.resetToken = resetToken;
//     user.resetTokenExpire = Date.now() + 10 * 60 * 1000; // 10 min
//     await user.save();

//     res.json({ message: "Reset token generated", resetToken });
//   } catch (error) {
//     next(error);
//   }
// };

// module.exports = { registerUser, loginUser, forgotPassword };

//chnage 2

// const asyncHandler = require('express-async-handler');
// const User = require('../models/userModel');
// const generateToken = require('../utils/generateToken');

// //--------------------------------------------------------------------------//
// // @desc    Register a new user
// // @route   POST /api/auth/register
// // @access  Public
// //--------------------------------------------------------------------------//
// const registerUser = asyncHandler(async (req, res) => {
//     const { name, email, password, phone } = req.body;

//     // Check if user already exists
//     const userExists = await User.findOne({ email });
//     if (userExists) {
//         res.status(400);
//         throw new Error('User with this email already exists');
//     }

//     // Create new user
//     const user = await User.create({
//         name,
//         email,
//         password,
//         phone,
//     });

//     if (user) {
//         // Return user data and token upon successful registration
//         res.status(201).json({
//             _id: user._id,
//             name: user.name,
//             email: user.email,
//             phone: user.phone,
//             isAdmin: user.isAdmin,
//             verification: user.verification,
//             avatar: user.avatar,
//             bio: user.bio,
//             address: user.address,
//             token: generateToken(user._id),
//         });
//     } else {
//         res.status(400);
//         throw new Error('Invalid user data');
//     }
// });

// //--------------------------------------------------------------------------//
// // @desc    Authenticate user & get token
// // @route   POST /api/auth/login
// // @access  Public
// //--------------------------------------------------------------------------//
// const loginUser = asyncHandler(async (req, res) => {
//     const { email, password } = req.body;

//     // Find user by email
//     const user = await User.findOne({ email });

//     // Check if user exists and password matches
//     if (user && (await user.matchPassword(password))) {
//         res.json({
//             _id: user._id,
//             name: user.name,
//             email: user.email,
//             phone: user.phone,
//             isAdmin: user.isAdmin,
//             verification: user.verification,
//             avatar: user.avatar,
//             bio: user.bio,
//             address: user.address,
//             token: generateToken(user._id),
//         });
//     } else {
//         res.status(401); // Unauthorized
//         throw new Error('Invalid email or password');
//     }
// });


// //--------------------------------------------------------------------------//
// //                          EXPORT CONTROLLERS
// //--------------------------------------------------------------------------//
// module.exports = { 
//     registerUser, 
//     loginUser 
// };


//chnage 2
const asyncHandler = require('express-async-handler');
const User = require('../models/userModel');
const generateToken = require('../utils/generateToken');

//--------------------------------------------------------------------------//
// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
//--------------------------------------------------------------------------//
const registerUser = asyncHandler(async (req, res) => {
    const { name, email, password, phone } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
        res.status(400);
        throw new Error('User with this email already exists');
    }

    const user = await User.create({ name, email, password, phone });

    if (user) {
        // Register hone par bhi poori user details aur token bhejein
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            isAdmin: user.isAdmin,
            verification: user.verification,
            avatar: user.avatar,
            bio: user.bio,
            address: user.address,
            token: generateToken(user._id),
        });
    } else {
        res.status(400);
        throw new Error('Invalid user data');
    }
});

//--------------------------------------------------------------------------//
// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
//--------------------------------------------------------------------------//
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            isAdmin: user.isAdmin,
            verification: user.verification,
            avatar: user.avatar,
            bio: user.bio,
            address: user.address,
            token: generateToken(user._id),
        });
    } else {
        res.status(401);
        throw new Error('Invalid email or password');
    }
});

//--------------------------------------------------------------------------//
//                          EXPORT CONTROLLERS
//--------------------------------------------------------------------------//
module.exports = { 
    registerUser, 
    loginUser 
};
