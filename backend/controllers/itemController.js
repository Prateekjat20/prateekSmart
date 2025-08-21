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

const asyncHandler = require('express-async-handler');
const Item = require('../models/itemModel');

// @desc    Fetch all items
const getItems = asyncHandler(async (req, res) => {
  const items = await Item.find({});
  res.json(items);
});

// @desc    Fetch only featured items
// @route   GET /api/items/featured
// @access  Public
const getFeaturedItems = asyncHandler(async (req, res) => {
  const items = await Item.find({ isFeatured: true });
  res.json(items);
});

// @desc    Fetch single item by ID
const getItemById = asyncHandler(async (req, res) => {
  const item = await Item.findById(req.params.id);
  if (item) {
    res.json(item);
  } else {
    res.status(404);
    throw new Error('Item not found');
  }
});

// @desc    Create a new item
const createItem = asyncHandler(async (req, res) => {
  const { name, description, category, price, listingType, isFeatured } = req.body;
  const images = req.files.map(file => file.path);
  if (!images || images.length === 0) {
      res.status(400);
      throw new Error('No images uploaded');
  }
  const item = new Item({
    name,
    description,
    category,
    price: Number(price),
    listingType,
    isFeatured: isFeatured === 'true',
    images,
    user: req.user._id,
  });
  const createdItem = await item.save();
  res.status(201).json(createdItem);
});

const updateItem = asyncHandler(async (req, res) => { /* ... */ });
const deleteItem = asyncHandler(async (req, res) => { /* ... */ });

module.exports = {
  getItems,
  getFeaturedItems, // Naya function yahan add karein
  getItemById,
  createItem,
  updateItem,
  deleteItem,
};