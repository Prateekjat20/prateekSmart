// const asyncHandler = require('express-async-handler');
// const Item = require('../models/itemModel');

// // @desc    Fetch all items
// // @route   GET /api/items
// // @access  Public
// const getItems = asyncHandler(async (req, res) => {
//   const items = await Item.find({}).populate('user', 'name').sort({ createdAt: -1 });
//   res.json(items);
// });

// // @desc    Fetch single item by ID
// // @route   GET /api/items/:id
// // @access  Public
// const getItemById = asyncHandler(async (req, res) => {
//   const item = await Item.findById(req.params.id);

//   if (item) {
//     res.json(item);
//   } else {
//     res.status(404);
//     throw new Error('Item not found');
//   }
// });

// // @desc    Create a new item
// // @route   POST /api/items
// // @access  Private
// const createItem = asyncHandler(async (req, res) => {
//   const { name, description, category, images, pricePerDay } = req.body;

//   const item = new Item({
//     name,
//     description,
//     category,
//     images,
//     pricePerDay,
//     user: req.user._id, // from protect middleware
//   });

//   const createdItem = await item.save();
//   res.status(201).json(createdItem);
// });

// // @desc    Update an item
// // @route   PUT /api/items/:id
// // @access  Private
// const updateItem = asyncHandler(async (req, res) => {
//   const { name, description, category, images, pricePerDay, isAvailable } = req.body;
//   const item = await Item.findById(req.params.id);

//   if (item) {
//     // Check if the user owns the item
//     if (item.user.toString() !== req.user._id.toString()) {
//       res.status(401);
//       throw new Error('User not authorized to update this item');
//     }

//     item.name = name || item.name;
//     item.description = description || item.description;
//     item.category = category || item.category;
//     item.images = images || item.images;
//     item.pricePerDay = pricePerDay || item.pricePerDay;
//     item.isAvailable = isAvailable === undefined ? item.isAvailable : isAvailable;

//     const updatedItem = await item.save();
//     res.json(updatedItem);
//   } else {
//     res.status(404);
//     throw new Error('Item not found');
//   }
// });

// // @desc    Delete an item
// // @route   DELETE /api/items/:id
// // @access  Private
// const deleteItem = asyncHandler(async (req, res) => {
//   const item = await Item.findById(req.params.id);

//   if (item) {
//     // Check if the user owns the item or is an admin
//     if (item.user.toString() !== req.user._id.toString() && !req.user.isAdmin) {
//       res.status(401);
//       throw new Error('User not authorized to delete this item');
//     }
//     await item.deleteOne();
//     res.json({ message: 'Item removed' });
//   } else {
//     res.status(404);
//     throw new Error('Item not found');
//   }
// });

// module.exports = {
//   getItems,
//   getItemById,
//   createItem,
//   updateItem,
//   deleteItem,
// };

// change 2

// const asyncHandler = require('express-async-handler');
// const Item = require('../models/itemModel');

// // @desc    Fetch all items
// const getItems = asyncHandler(async (req, res) => {
//     const items = await Item.find({}).sort({ createdAt: -1 });
//     res.json({ success: true, items });
// });

// // @desc    Fetch only featured items
// const getFeaturedItems = asyncHandler(async (req, res) => {
//     const featuredItems = await Item.find({ isFeatured: true })
//         .sort({ createdAt: -1 })
//         .limit(8)
//         .populate('owner', 'name bio address avatar');
//     res.json({ success: true, items: featuredItems });
// });

// // @desc    Fetch items by category
// // @route   GET /api/items/category/:categoryName
// // @access  Public
// const getItemsByCategory = asyncHandler(async (req, res) => {
//     const items = await Item.find({ 
//         category: { $regex: req.params.categoryName, $options: 'i' } 
//     });
//     res.json({ success: true, items });
// });

// // @desc    Fetch single item by ID
// const getItemById = asyncHandler(async (req, res) => {
//     const item = await Item.findById(req.params.id);
//     if (item) {
//         res.json(item);
//     } else {
//         res.status(404);
//         throw new Error('Item not found');
//     }
// });

// // @desc    Create a new item
// const createItem = asyncHandler(async (req, res) => {
//     const { name, description, category, price, listingType, isFeatured } = req.body;
//     const images = req.files?.map(file => file.path) || [];
//     if (!name || !description || !category || !price || !listingType) {
//         res.status(400);
//         throw new Error('Please fill all required fields');
//     }
//     const item = new Item({
//         name, description, category,
//         price: Number(price),
//         listingType,
//         isFeatured: isFeatured === 'true',
//         images,
//         user: req.user._id,
//     });
//     const createdItem = await item.save();
//     res.status(201).json(createdItem);
// });

// const updateItem = asyncHandler(async (req, res) => { /* ... */ });
// const deleteItem = asyncHandler(async (req, res) => { /* ... */ });

// // Sab functions ko export karein
// module.exports = {
//     getItems,
//     getFeaturedItems,
//     getItemById,
//     createItem,
//     updateItem,
//     deleteItem,
//     getItemsByCategory, // 👈 Naya function yahan export karein
// };

//chnage 3
// const asyncHandler = require('express-async-handler');
// const Item = require('../models/itemModel');

// // @desc    Fetch all items with owner details
// const getItems = asyncHandler(async (req, res) => {
//     const items = await Item.find({})
//         .sort({ createdAt: -1 })
//         .populate('owner', 'name bio address avatar');
//     res.json({ success: true, items });
// });

// // @desc    Fetch only featured items with owner details
// const getFeaturedItems = asyncHandler(async (req, res) => {
//     const featuredItems = await Item.find({ isFeatured: true })
//         .sort({ createdAt: -1 })
//         .limit(12)
//         .populate('owner', 'name bio address avatar');
//     res.json({ success: true, items: featuredItems });
// });

// // @desc    Fetch items by category with owner details
// const getItemsByCategory = asyncHandler(async (req, res) => {
//     const items = await Item.find({ 
//         category: { $regex: req.params.categoryName, $options: 'i' } 
//     })
//     .populate('owner', 'name bio address avatar');
//     res.json({ success: true, items });
// });

// // @desc    Fetch single item by ID with owner details
// const getItemById = asyncHandler(async (req, res) => {
//     const item = await Item.findById(req.params.id)
//         .populate('owner', 'name bio address avatar');
//     if (item) {
//         res.json(item);
//     } else {
//         res.status(404);
//         throw new Error('Item not found');
//     }
// });

// // @desc    Create a new item
// const createItem = asyncHandler(async (req, res) => {
//     const {
//         name, description, category, price, listingType,
//         isFeatured, ownerName, itemAge, anyDefects,
//         duration, durationType, availableFrom, availableTo,
//     } = req.body;

//     if (!name || !category || !price || !listingType || !ownerName || !itemAge) {
//         res.status(400);
//         throw new Error('Please fill all required fields.');
//     }

//     const images = req.files?.map(file => ({
//         public_id: file.filename,
//         url: file.path
//     })) || [];

//     if (images.length === 0) {
//         res.status(400);
//         throw new Error("Please upload at least one image.");
//     }
    
//     const item = new Item({
//         name,
//         description: description || '',
//         category,
//         price: Number(price),
//         listingType,
//         isFeatured: isFeatured === 'true',
//         images,
//         owner: req.user._id, // 👈 YAHAN GALTI THI: 'user' ko 'owner' kar diya hai
//         ownerName,
//         itemAge,
//         anyDefects: anyDefects || 'None',
//         duration: listingType === 'rent' ? Number(duration) : undefined,
//         durationType: listingType === 'rent' ? durationType : undefined,
//         availableFrom: listingType === 'rent' ? new Date(availableFrom) : undefined,
//         availableTo: listingType === 'rent' ? new Date(availableTo) : undefined,
//     });

//     const createdItem = await item.save();
//     res.status(201).json(createdItem);
// });

// const updateItem = asyncHandler(async (req, res) => { /* Logic to be implemented */ });
// const deleteItem = asyncHandler(async (req, res) => { /* Logic to be implemented */ });

// module.exports = {
//     getItems,
//     getFeaturedItems,
//     getItemById,
//     createItem,
//     updateItem,
//     deleteItem,
//     getItemsByCategory,
// };


//change 4
// const asyncHandler = require('express-async-handler');
// const Item = require('../models/itemModel');

// //--------------------------------------------------------------------------//
// // @desc    Fetch all items with owner details
// // @route   GET /api/items
// // @access  Public
// //--------------------------------------------------------------------------//
// const getItems = asyncHandler(async (req, res) => {
//     const items = await Item.find({})
//         .sort({ createdAt: -1 })
//         .populate('user', 'name bio address avatar phone');
//     res.json({ success: true, items });
// });

// //--------------------------------------------------------------------------//
// // @desc    Fetch featured items, filtered by city if provided
// // @route   GET /api/items/featured?city=Indore
// // @access  Public
// //--------------------------------------------------------------------------//
// const getFeaturedItems = asyncHandler(async (req, res) => {
//     const { city } = req.query;
//     let featuredItems = await Item.find({ isFeatured: true })
//         .populate({
//             path: 'user',
//             select: 'name bio address avatar phone'
//         });

//     if (city) {
//         const citySpecificItems = featuredItems.filter(item => 
//             item.user && item.user.address && item.user.address.city?.toLowerCase() === city.toLowerCase()
//         );
//         if (citySpecificItems.length > 0) {
//             return res.json({ success: true, items: citySpecificItems.slice(0, 12) });
//         }
//     }
//     res.json({ success: true, items: featuredItems.slice(0, 12) });
// });

// //--------------------------------------------------------------------------//
// // @desc    Fetch items by category with owner details
// // @route   GET /api/items/category/:categoryName
// // @access  Public
// //--------------------------------------------------------------------------//
// const getItemsByCategory = asyncHandler(async (req, res) => {
//     const items = await Item.find({ 
//         category: { $regex: req.params.categoryName, $options: 'i' } 
//     })
//     .populate('user', 'name bio address avatar phone');
//     res.json({ success: true, items });
// });

// //--------------------------------------------------------------------------//
// // @desc    Fetch single item by ID with owner details
// // @route   GET /api/items/:id
// // @access  Public
// //--------------------------------------------------------------------------//
// const getItemById = asyncHandler(async (req, res) => {
//     const item = await Item.findById(req.params.id)
//         .populate('user', 'name bio address avatar phone');
//     if (item) {
//         res.json(item);
//     } else {
//         res.status(404);
//         throw new Error('Item not found');
//     }
// });

// //--------------------------------------------------------------------------//
// // @desc    Create a new item
// // @route   POST /api/items
// // @access  Private
// //--------------------------------------------------------------------------//
// const createItem = asyncHandler(async (req, res) => {
//     const {
//         name, description, category, price, listingType,
//         isFeatured, ownerName, itemAge, anyDefects,
//     } = req.body;

//     if (!name || !category || !price || !listingType) {
//         res.status(400);
//         throw new Error('Please fill all required fields.');
//     }

//     const images = req.files?.map(file => ({
//         public_id: file.filename,
//         url: file.path
//     })) || [];

//     if (images.length === 0) {
//         res.status(400);
//         throw new Error("Please upload at least one image.");
//     }
    
//     const item = new Item({
//         name,
//         description: description || 'No description provided.',
//         category,
//         price: Number(price),
//         listingType,
//         isFeatured: isFeatured === 'true',
//         images,
//         user: req.user._id,
//         ownerName,
//         itemAge,
//         anyDefects: anyDefects || 'None',
//     });

//     const createdItem = await item.save();
//     res.status(201).json(createdItem);
// });

// //--------------------------------------------------------------------------//
// // @desc    Update an item
// // @route   PUT /api/items/:id
// // @access  Private (Only the owner can update)
// //--------------------------------------------------------------------------//
// const updateItem = asyncHandler(async (req, res) => {
//     const item = await Item.findById(req.params.id);

//     if (!item) {
//         res.status(404);
//         throw new Error('Item not found');
//     }

//     if (item.user.toString() !== req.user._id.toString()) {
//         res.status(401);
//         throw new Error('User not authorized');
//     }

//     const updatedItem = await Item.findByIdAndUpdate(req.params.id, req.body, {
//         new: true,
//         runValidators: true,
//     });

//     res.json(updatedItem);
// });

// //--------------------------------------------------------------------------//
// // @desc    Delete an item
// // @route   DELETE /api/items/:id
// // @access  Private (Only the owner can delete)
// //--------------------------------------------------------------------------//
// const deleteItem = asyncHandler(async (req, res) => {
//     const item = await Item.findById(req.params.id);

//     if (!item) {
//         res.status(404);
//         throw new Error('Item not found');
//     }

//     if (item.user.toString() !== req.user._id.toString()) {
//         res.status(401);
//         throw new Error('User not authorized');
//     }

//     await item.deleteOne();

//     res.json({ success: true, message: 'Item removed' });
// });

// //--------------------------------------------------------------------------//
// //                          EXPORT CONTROLLERS
// //--------------------------------------------------------------------------//
// module.exports = {
//     getItems,
//     getFeaturedItems,
//     getItemById,
//     createItem,
//     updateItem,
//     deleteItem,
//     getItemsByCategory,
// };

//chnage 5


//chnage 6

// const asyncHandler = require('express-async-handler');
// const Item = require('../models/itemModel');

// //--------------------------------------------------------------------------//
// // @desc    Fetch all items with owner details
// // @route   GET /api/items
// // @access  Public
// //--------------------------------------------------------------------------//
// const getItems = asyncHandler(async (req, res) => {
//     const items = await Item.find({})
//         .sort({ createdAt: -1 })
//         .populate('user', 'name bio address avatar phone verification');
//     res.json({ success: true, items });
// });

// //--------------------------------------------------------------------------//
// // @desc    Fetch featured items, filtered by city if provided
// // @route   GET /api/items/featured?city=Indore
// // @access  Public
// //--------------------------------------------------------------------------//
// const getFeaturedItems = asyncHandler(async (req, res) => {
//     const { city } = req.query;
//     let featuredItems = await Item.find({ isFeatured: true })
//         .populate({
//             path: 'user',
//             select: 'name bio address avatar phone verification'
//         });

//     if (city) {
//         const citySpecificItems = featuredItems.filter(item => 
//             item.user && item.user.address && item.user.address.city?.toLowerCase() === city.toLowerCase()
//         );
//         if (citySpecificItems.length > 0) {
//             return res.json({ success: true, items: citySpecificItems.slice(0, 12) });
//         }
//     }
//     res.json({ success: true, items: featuredItems.slice(0, 12) });
// });

// //--------------------------------------------------------------------------//
// // @desc    Fetch items by category with owner details
// // @route   GET /api/items/category/:categoryName
// // @access  Public
// //--------------------------------------------------------------------------//
// const getItemsByCategory = asyncHandler(async (req, res) => {
//     const items = await Item.find({ 
//         category: { $regex: req.params.categoryName, $options: 'i' } 
//     })
//     .populate('user', 'name bio address avatar phone');
//     res.json({ success: true, items });
// });

// //--------------------------------------------------------------------------//
// // @desc    Fetch single item by ID with owner details
// // @route   GET /api/items/:id
// // @access  Public
// //--------------------------------------------------------------------------//
// const getItemById = asyncHandler(async (req, res) => {
//     const item = await Item.findById(req.params.id)
//         .populate('user', 'name bio address avatar phone');
//     if (item) {
//         res.json(item);
//     } else {
//         res.status(404);
//         throw new Error('Item not found');
//     }
// });

// //--------------------------------------------------------------------------//
// // @desc    Create a new item
// // @route   POST /api/items
// // @access  Private
// //--------------------------------------------------------------------------//
// const createItem = asyncHandler(async (req, res) => {
//     const {
//         name, description, category, price, listingType,
//         isFeatured, ownerName, itemAge, anyDefects,
//     } = req.body;

//     if (!name || !category || !price || !listingType) {
//         res.status(400);
//         throw new Error('Please fill all required fields.');
//     }

//     const images = req.files?.map(file => ({
//         public_id: file.filename,
//         url: file.path
//     })) || [];

//     if (images.length === 0) {
//         res.status(400);
//         throw new Error("Please upload at least one image.");
//     }
    
//     const item = new Item({
//         name,
//         description: description || 'No description provided.',
//         category,
//         price: Number(price),
//         listingType,
//         isFeatured: isFeatured === 'true',
//         images,
//         user: req.user._id,
//         ownerName,
//         itemAge,
//         anyDefects: anyDefects || 'None',
//     });

//     const createdItem = await item.save();
//     res.status(201).json(createdItem);
// });

// //--------------------------------------------------------------------------//
// // @desc    Update an item
// // @route   PUT /api/items/:id
// // @access  Private (Only the owner can update)
// //--------------------------------------------------------------------------//
// const updateItem = asyncHandler(async (req, res) => {
//     const item = await Item.findById(req.params.id);

//     if (!item) {
//         res.status(404);
//         throw new Error('Item not found');
//     }

//     if (item.user.toString() !== req.user._id.toString()) {
//         res.status(401);
//         throw new Error('User not authorized');
//     }

//     const updatedItem = await Item.findByIdAndUpdate(req.params.id, req.body, {
//         new: true,
//         runValidators: true,
//     });

//     res.json(updatedItem);
// });

// //--------------------------------------------------------------------------//
// // @desc    Delete an item
// // @route   DELETE /api/items/:id
// // @access  Private (Only the owner can delete)
// //--------------------------------------------------------------------------//
// const deleteItem = asyncHandler(async (req, res) => {
//     const item = await Item.findById(req.params.id);

//     if (!item) {
//         res.status(404);
//         throw new Error('Item not found');
//     }

//     if (item.user.toString() !== req.user._id.toString()) {
//         res.status(401);
//         throw new Error('User not authorized');
//     }

//     await item.deleteOne();

//     res.json({ success: true, message: 'Item removed' });
// });

// //--------------------------------------------------------------------------//
// //                          EXPORT CONTROLLERS
// //--------------------------------------------------------------------------//
// module.exports = {
//     getItems,
//     getFeaturedItems,
//     getItemById,
//     createItem,
//     updateItem,
//     deleteItem,
//     getItemsByCategory,
// };


//chnage 7

// const asyncHandler = require('express-async-handler');
// const Item = require('../models/itemModel');

// //--------------------------------------------------------------------------//
// // @desc    Fetch all items with owner details
// // @route   GET /api/items
// // @access  Public
// //--------------------------------------------------------------------------//
// const getItems = asyncHandler(async (req, res) => {
//     const items = await Item.find({})
//         .sort({ createdAt: -1 })
//         .populate('user', 'name bio address avatar phone');
//     res.json({ success: true, items });
// });

// //--------------------------------------------------------------------------//
// // @desc    Fetch featured items, filtered by city if provided
// // @route   GET /api/items/featured?city=Indore
// // @access  Public
// //--------------------------------------------------------------------------//
// const getFeaturedItems = asyncHandler(async (req, res) => {
//     const { city } = req.query;
//     let featuredItems = await Item.find({ isFeatured: true })
//         .populate({
//             path: 'user',
//             select: 'name bio address avatar phone'
//         });

//     if (city) {
//         const citySpecificItems = featuredItems.filter(item => 
//             item.user && item.user.address && item.user.address.city?.toLowerCase() === city.toLowerCase()
//         );
//         if (citySpecificItems.length > 0) {
//             return res.json({ success: true, items: citySpecificItems.slice(0, 12) });
//         }
//     }
//     res.json({ success: true, items: featuredItems.slice(0, 12) });
// });

// //--------------------------------------------------------------------------//
// // @desc    Fetch items by category with owner details
// // @route   GET /api/items/category/:categoryName
// // @access  Public
// //--------------------------------------------------------------------------//
// const getItemsByCategory = asyncHandler(async (req, res) => {
//     const items = await Item.find({ 
//         category: { $regex: req.params.categoryName, $options: 'i' } 
//     })
//     .populate('user', 'name bio address avatar phone');
//     res.json({ success: true, items });
// });

// //--------------------------------------------------------------------------//
// // @desc    Fetch single item by ID with owner details
// // @route   GET /api/items/:id
// // @access  Public
// //--------------------------------------------------------------------------//
// const getItemById = asyncHandler(async (req, res) => {
//     const item = await Item.findById(req.params.id)
//         .populate('user', 'name bio address avatar phone');
//     if (item) {
//         res.json(item);
//     } else {
//         res.status(404);
//         throw new Error('Item not found');
//     }
// });

// //--------------------------------------------------------------------------//
// // @desc    Create a new item
// // @route   POST /api/items
// // @access  Private
// //--------------------------------------------------------------------------//
// const createItem = asyncHandler(async (req, res) => {
//     const {
//         name, description, category, price, listingType,
//         isFeatured, ownerName, itemAge, anyDefects,
//     } = req.body;

//     if (!name || !category || !price || !listingType) {
//         res.status(400);
//         throw new Error('Please fill all required fields.');
//     }

//     const images = req.files?.map(file => ({
//         public_id: file.filename,
//         url: file.path
//     })) || [];

//     if (images.length === 0) {
//         res.status(400);
//         throw new Error("Please upload at least one image.");
//     }
    
//     const item = new Item({
//         name,
//         description: description || 'No description provided.',
//         category,
//         price: Number(price),
//         listingType,
//         isFeatured: isFeatured === 'true',
//         images,
//         user: req.user._id,
//         ownerName,
//         itemAge,
//         anyDefects: anyDefects || 'None',
//     });

//     const createdItem = await item.save();
//     res.status(201).json(createdItem);
// });

// //--------------------------------------------------------------------------//
// // @desc    Update an item
// // @route   PUT /api/items/:id
// // @access  Private (Only the owner can update)
// //--------------------------------------------------------------------------//
// const updateItem = asyncHandler(async (req, res) => {
//     const item = await Item.findById(req.params.id);

//     if (!item) {
//         res.status(404);
//         throw new Error('Item not found');
//     }

//     if (item.user.toString() !== req.user._id.toString()) {
//         res.status(401);
//         throw new Error('User not authorized');
//     }

//     const updatedItem = await Item.findByIdAndUpdate(req.params.id, req.body, {
//         new: true,
//         runValidators: true,
//     });

//     res.json(updatedItem);
// });

// //--------------------------------------------------------------------------//
// // @desc    Delete an item
// // @route   DELETE /api/items/:id
// // @access  Private (Only the owner can delete)
// //--------------------------------------------------------------------------//
// const deleteItem = asyncHandler(async (req, res) => {
//     const item = await Item.findById(req.params.id);

//     if (!item) {
//         res.status(404);
//         throw new Error('Item not found');
//     }

//     if (item.user.toString() !== req.user._id.toString()) {
//         res.status(401);
//         throw new Error('User not authorized');
//     }

//     await item.deleteOne();

//     res.json({ success: true, message: 'Item removed' });
// });

// //--------------------------------------------------------------------------//
// //                          EXPORT CONTROLLERS
// //--------------------------------------------------------------------------//
// module.exports = {
//     getItems,
//     getFeaturedItems,
//     getItemById,
//     createItem,
//     updateItem,
//     deleteItem,
//     getItemsByCategory,
// };


//chnage 8

const asyncHandler = require('express-async-handler');
const Item = require('../models/itemModel');

//--------------------------------------------------------------------------//
// @desc    Fetch all items with owner details
// @route   GET /api/items
// @access  Public
//--------------------------------------------------------------------------//
const getItems = asyncHandler(async (req, res) => {
    const items = await Item.find({})
        .sort({ createdAt: -1 })
        .populate('user', 'name bio address avatar phone');
    res.json({ success: true, items });
});

//--------------------------------------------------------------------------//
// @desc    Fetch featured items, filtered by city if provided
// @route   GET /api/items/featured?city=Indore
// @access  Public
//--------------------------------------------------------------------------//
const getFeaturedItems = asyncHandler(async (req, res) => {
    const { city } = req.query;
    let featuredItems = await Item.find({ isFeatured: true })
        .populate({
            path: 'user',
            select: 'name bio address avatar phone'
        });

    if (city) {
        const citySpecificItems = featuredItems.filter(item => 
            item.user && item.user.address && item.user.address.city?.toLowerCase() === city.toLowerCase()
        );
        if (citySpecificItems.length > 0) {
            return res.json({ success: true, items: citySpecificItems.slice(0, 12) });
        }
    }
    res.json({ success: true, items: featuredItems.slice(0, 12) });
});

//--------------------------------------------------------------------------//
// @desc    Fetch items by category with owner details
// @route   GET /api/items/category/:categoryName
// @access  Public
//--------------------------------------------------------------------------//
const getItemsByCategory = asyncHandler(async (req, res) => {
    const items = await Item.find({ 
        category: { $regex: req.params.categoryName, $options: 'i' } 
    })
    .populate('user', 'name bio address avatar phone');
    res.json({ success: true, items });
});

//--------------------------------------------------------------------------//
// @desc    Fetch single item by ID with owner details
// @route   GET /api/items/:id
// @access  Public
//--------------------------------------------------------------------------//
const getItemById = asyncHandler(async (req, res) => {
    const item = await Item.findById(req.params.id)
        .populate('user', 'name bio address avatar phone verification'); // Added verification
    if (item) {
        res.json(item);
    } else {
        res.status(404);
        throw new Error('Item not found');
    }
});

//--------------------------------------------------------------------------//
// @desc    Create a new item
// @route   POST /api/items
// @access  Private
//--------------------------------------------------------------------------//
const createItem = asyncHandler(async (req, res) => {
    const {
        name, description, category, price, listingType,
        isFeatured, ownerName, itemAge, anyDefects,
    } = req.body;

    if (!name || !category || !price || !listingType) {
        res.status(400);
        throw new Error('Please fill all required fields.');
    }

    const images = req.files?.map(file => ({
        public_id: file.filename,
        url: file.path
    })) || [];

    if (images.length === 0) {
        res.status(400);
        throw new Error("Please upload at least one image.");
    }
    
    const item = new Item({
        name,
        description: description || 'No description provided.',
        category,
        price: Number(price),
        listingType,
        isFeatured: isFeatured === 'true',
        images,
        user: req.user._id,
        ownerName,
        itemAge,
        anyDefects: anyDefects || 'None',
    });

    const createdItem = await item.save();
    res.status(201).json(createdItem);
});

//--------------------------------------------------------------------------//
// @desc    Update an item
// @route   PUT /api/items/:id
// @access  Private (Only the owner can update)
//--------------------------------------------------------------------------//
const updateItem = asyncHandler(async (req, res) => {
    const item = await Item.findById(req.params.id);

    if (!item) {
        res.status(404);
        throw new Error('Item not found');
    }

    if (item.user.toString() !== req.user._id.toString()) {
        res.status(401);
        throw new Error('User not authorized');
    }

    const updatedItem = await Item.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
    });

    res.json(updatedItem);
});

//--------------------------------------------------------------------------//
// @desc    Delete an item
// @route   DELETE /api/items/:id
// @access  Private (Only the owner can delete)
//--------------------------------------------------------------------------//
const deleteItem = asyncHandler(async (req, res) => {
    const item = await Item.findById(req.params.id);

    if (!item) {
        res.status(404);
        throw new Error('Item not found');
    }

    if (item.user.toString() !== req.user._id.toString()) {
        res.status(401);
        throw new Error('User not authorized');
    }

    await item.deleteOne();

    res.json({ success: true, message: 'Item removed' });
});

// === YEH NAYA FUNCTION HAI ===
//--------------------------------------------------------------------------//
// @desc    Suggest a rental price based on item details
// @route   POST /api/items/suggest-price
// @access  Private
//--------------------------------------------------------------------------//
const suggestPrice = asyncHandler(async (req, res) => {
    const { category, itemAge } = req.body;

    if (!category || !itemAge) {
        res.status(400);
        throw new Error('Please provide both category and item age.');
    }

    let basePrice = 50; // Default base price per day

    switch (category.toLowerCase()) {
        case 'electronics': basePrice = 200; break;
        case 'furniture': basePrice = 150; break;
        case 'vehicles': basePrice = 500; break;
        case 'clothing': basePrice = 70; break;
        case 'sports equipment': basePrice = 120; break;
        default: basePrice = 50;
    }

    switch (itemAge) {
        case '0-1 year': break; // No depreciation
        case '1-3 years': basePrice *= 0.8; break; // 20% depreciation
        case '3+ years': basePrice *= 0.6; break; // 40% depreciation
    }

    const minPrice = Math.round(basePrice * 0.9);
    const maxPrice = Math.round(basePrice * 1.1);

    res.json({
        suggestion: `For a ${itemAge} old item in the ${category} category, we suggest a daily rent of ₹${minPrice} - ₹${maxPrice}.`
    });
});


//--------------------------------------------------------------------------//
//                          EXPORT CONTROLLERS
//--------------------------------------------------------------------------//
module.exports = {
    getItems,
    getFeaturedItems,
    getItemById,
    createItem,
    updateItem,
    deleteItem,
    getItemsByCategory,
    suggestPrice, // Naye function ko yahaan export karein
};