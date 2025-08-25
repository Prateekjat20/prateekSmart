const asyncHandler = require('express-async-handler');
const Rental = require('../models/rentalModel');
const Item = require('../models/itemModel');

// @desc    Create a new rental order
// @route   POST /api/rentals
// @access  Private
const createRental = asyncHandler(async (req, res) => {
    const { itemId, startDate, endDate, totalPrice } = req.body;
    const renterId = req.user._id;

    const item = await Item.findById(itemId);
    if (!item) {
        res.status(404);
        throw new Error('Item not found');
    }

    const rental = new Rental({
        item: itemId,
        renter: renterId,
        owner: item.user, // Item model se owner ki ID
        rentStartDate: startDate,
        rentEndDate: endDate,
        totalPrice,
    });

    const createdRental = await rental.save();
    res.status(201).json(createdRental);
});

// @desc    Get all rentals for the logged-in user
// @route   GET /api/rentals/myrentals
// @access  Private
const getMyRentals = asyncHandler(async (req, res) => {
    const rentals = await Rental.find({ renter: req.user._id })
        .populate('item', 'name images price') // Item ki details
        .populate('owner', 'name avatar'); // Owner ki details
        
    res.json(rentals);
});

module.exports = {
    createRental,
    getMyRentals,
};