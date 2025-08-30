// const asyncHandler = require('express-async-handler');
// const Rental = require('../models/rentalModel');
// const Item = require('../models/itemModel');

// // @desc    Create a new rental order
// // @route   POST /api/rentals
// // @access  Private
// const createRental = asyncHandler(async (req, res) => {
//     const { itemId, startDate, endDate, totalPrice } = req.body;
//     const renterId = req.user._id;

//     const item = await Item.findById(itemId);
//     if (!item) {
//         res.status(404);
//         throw new Error('Item not found');
//     }

//     // Yahaan hum naya rental document bana rahe hain
//     const rental = new Rental({
//         item: itemId,
//         renter: renterId,
//         owner: item.user, // Item model se owner ki ID
//         rentStartDate: startDate,
//         rentEndDate: endDate,
//         totalPrice,
//         // Status by default 'pending' set ho jaayega (model se)
//     });

//     const createdRental = await rental.save();
//     res.status(201).json(createdRental);
// });

// // @desc    Get all rentals for the logged-in user (as a renter)
// // @route   GET /api/rentals/myrentals
// // @access  Private
// const getMyRentals = asyncHandler(async (req, res) => {
//     // Woh saare rentals dhundo jahan logged-in user renter hai
//     const rentals = await Rental.find({ renter: req.user._id })
//         .populate('item', 'name images price') // Item ki zaroori details
//         .populate('owner', 'name avatar');     // Owner ki zaroori details

//     res.json(rentals);
// });

// // === NAYA FUNCTION ===
// // @desc    Update rental status (for item owner to accept/reject)
// // @route   PATCH /api/rentals/:id
// // @access  Private (Only for item owner)
// const updateRentalStatus = asyncHandler(async (req, res) => {
//     // 1. Request body se naya status nikalo (e.g., "accepted" ya "rejected")
//     const { status } = req.body;

//     // Sirf 'accepted' ya 'rejected' status hi allow karein
//     if (status !== 'accepted' && status !== 'rejected') {
//         res.status(400);
//         throw new Error('Invalid status. Only "accepted" or "rejected" is allowed.');
//     }

//     // 2. Rental request ko uski ID se database mein dhundo
//     const rental = await Rental.findById(req.params.id);

//     if (!rental) {
//         res.status(404);
//         throw new Error('Rental request not found');
//     }

//     // 3. **Sabse Zaroori Security Check:**
//     // Check karo ki jo user request kar raha hai (req.user._id),
//     // woh is rental ka asli owner (rental.owner) hai ya nahi.
//     if (rental.owner.toString() !== req.user._id.toString()) {
//         res.status(401); // Unauthorized
//         throw new Error('Not authorized to update this rental.');
//     }
    
//     // Agar request 'pending' nahi hai, toh use update na karne dein
//     if (rental.status !== 'pending') {
//         res.status(400);
//         throw new Error(`This rental is already ${rental.status} and cannot be changed.`);
//     }

//     // 4. Status update karke database mein save karo
//     rental.status = status;
//     const updatedRental = await rental.save();

//     // 5. Frontend ko response bhej do
//     res.status(200).json(updatedRental);
// });


// // Sabhi functions ko export karein taaki routes mein use ho sakein
// module.exports = {
//     createRental,
//     getMyRentals,
//     updateRentalStatus, // Naye function ko yahaan add karein
// };

//chnage 2

// 

//chnge 3

const asyncHandler = require('express-async-handler');
const Rental = require('../models/rentalModel');
const Item = require('../models/itemModel');
// ❗️ Hum yahaan '../server' se import nahi kar rahe hain.

// @desc    Create a new rental order
// @route   POST /api/rentals
// @access  Private
const createRental = asyncHandler(async (req, res) => {
    const { itemId, startDate, endDate, totalPrice } = req.body;

    const item = await Item.findById(itemId);
    if (!item) {
        res.status(404);
        throw new Error('Item not found');
    }

    const rental = new Rental({
        itemId: itemId,
        renterId: req.user._id,
        ownerId: item.user,
        startDate: startDate,
        endDate: endDate,
        totalPrice,
    });

    const createdRental = await rental.save();

    // --- Notification Logic ---
    // Hum 'io' aur helper function ko 'req' object se le rahe hain
    const io = req.io;
    const getActiveUserSocketId = req.getActiveUserSocketId;

    const ownerSocketId = getActiveUserSocketId(item.user.toString());
    if (ownerSocketId) {
        io.to(ownerSocketId).emit('getNotification', {
            type: 'new_request',
            message: `You have a new rental request for "${item.name}"`,
            rentalId: createdRental._id,
        });
    }
    // --- End Notification ---

    res.status(201).json(createdRental);
});

// @desc    Update rental status (for item owner to accept/reject)
// @route   PATCH /api/rentals/:id
// @access  Private
const updateRentalStatus = asyncHandler(async (req, res) => {
    const { status } = req.body;

    if (status !== 'accepted' && status !== 'rejected') {
        res.status(400);
        throw new Error('Invalid status.');
    }

    const rental = await Rental.findById(req.params.id).populate('itemId', 'name');

    if (!rental) {
        res.status(404);
        throw new Error('Rental request not found');
    }

    if (rental.ownerId.toString() !== req.user._id.toString()) {
        res.status(401);
        throw new Error('Not authorized to update this rental.');
    }
    
    if (rental.status !== 'pending') {
        res.status(400);
        throw new Error(`This rental is already ${rental.status}.`);
    }

    rental.status = status;
    const updatedRental = await rental.save();

    // --- Notification Logic ---
    const io = req.io;
    const getActiveUserSocketId = req.getActiveUserSocketId;

    const renterSocketId = getActiveUserSocketId(updatedRental.renterId.toString());
    if (renterSocketId) {
        io.to(renterSocketId).emit('getNotification', {
            type: 'status_update',
            message: `Your request for "${rental.itemId.name}" has been ${updatedRental.status}.`,
            rentalId: updatedRental._id,
            status: updatedRental.status,
        });
    }
    // --- End Notification ---

    res.status(200).json(updatedRental);
});


// @desc    Get all rentals for the logged-in user (as a renter)
// @route   GET /api/rentals/myrentals
// @access  Private
const getMyRentals = asyncHandler(async (req, res) => {
    const rentals = await Rental.find({ renterId: req.user._id })
        .populate({ path: 'itemId', select: 'name images price' })
        .populate({ path: 'ownerId', select: 'name avatar' })
        .sort({ createdAt: -1 });

    res.json(rentals);
});

// @desc    Get incoming rental requests for an owner
// @route   GET /api/rentals/incoming
// @access  Private
const getIncomingRequests = asyncHandler(async (req, res) => {
    const requests = await Rental.find({ ownerId: req.user._id })
        .populate({ path: 'itemId', select: 'name images' })
        .populate({ path: 'renterId', select: 'name avatar email' })
        .sort({ createdAt: -1 });

    res.json(requests);
});


module.exports = {
    createRental,
    getMyRentals,
    updateRentalStatus,
    getIncomingRequests,
};