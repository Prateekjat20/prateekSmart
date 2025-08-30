const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler'); // Make sure you have this
const User = require('../models/userModel');

const protect = asyncHandler(async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            // Get token from header
            token = req.headers.authorization.split(' ')[1];

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Get user from the token
            req.user = await User.findById(decoded.id).select('-password');

            if (!req.user) {
                // If user is not found with that token, send an error
                return res.status(401).json({ message: 'Not authorized, user not found' });
            }

            next(); // Move to the next middleware/controller
        } catch (error) {
            console.error(error);
            // If token is invalid or expired
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    // This block runs if the 'if' condition above is false
    if (!token) {
        // **THE MAIN FIX IS HERE**
        // Instead of throwing an error that crashes the server,
        // we send a clean JSON response.
        return res.status(401).json({ message: 'Not authorized, no token' });
    }
});

const admin = (req, res, next) => {
    if (req.user && req.user.isAdmin) {
        next();
    } else {
        // Also fix this to send a JSON response
        return res.status(401).json({ message: 'Not authorized as an admin' });
    }
};

module.exports = { protect, admin };
//change 1

// const jwt = require('jsonwebtoken');
// const asyncHandler = require('express-async-handler');
// const User = require('../models/userModel');

// const protect = asyncHandler(async (req, res, next) => {
//   let token;

//   // 1. Check karein ki request ke header mein authorization hai aur woh 'Bearer' se shuru ho raha hai
//   if (
//     req.headers.authorization &&
//     req.headers.authorization.startsWith('Bearer')
//   ) {
//     try {
//       // 2. Header se token nikalein ('Bearer ' waale hisse ko hata kar)
//       token = req.headers.authorization.split(' ')[1];

//       // 3. Token ko verify karein
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);

//       // 4. Token ki ID se user ko database mein dhoondhein aur use req.user mein save kar dein
//       // Password ko chhodkar saari details le aao
//       req.user = await User.findById(decoded.id).select('-password');

//       next(); // Agle middleware ya controller par jaao
//     } catch (error) {
//       console.error(error);
//       res.status(401);
//       throw new Error('Not authorized, token failed');
//     }
//   }

//   // 5. Agar token hai hi nahi, toh error bhejein
//   if (!token) {
//     res.status(401);
//     throw new Error('Not authorized, no token');
//   }
// });

// module.exports = { protect };
