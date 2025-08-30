// const mongoose = require('mongoose');

// const itemSchema = mongoose.Schema(
//   {
//     user: {
//       type: mongoose.Schema.Types.ObjectId,
//       required: true,
//       ref: 'User',
//     },
//     name: {
//       type: String,
//       required: true,
//     },
//     description: {
//       type: String,
//       required: true,
//     },
//     category: {
//       type: String,
//       required: true,
//     },
//     images: [
//       {
//         type: String,
//         required: true,
//       },
//     ],
//     isAvailable: {
//       type: Boolean,
//       required: true,
//       default: true,
//     },
//     rating: {
//       type: Number,
//       required: true,
//       default: 0
//     },
//     numReviews: {
//       type: Number,
//       required: true,
//       default: 0
//     },
    
//     // --- Naye Fields (Sahi Jagah Par) ---
//     listingType: {
//       type: String,
//       enum: ['rent', 'sell'],
//       required: true,
//       default: 'rent',
//     },
//     price: {
//       type: Number,
//       required: true,
//       default: 0,
//     },
//     isFeatured: {
//       type: Boolean,
//       default: false,
//     },
//   },
//   {
//     timestamps: true,
//   }
// );

// const Item = mongoose.model('Item', itemSchema);

// module.exports = Item;
//chnage 1
// const mongoose = require('mongoose');

// const itemSchema = new mongoose.Schema(
//   {
//     // YEH SABSE ZAROORI HAI: Field ka naam 'owner' hona chahiye
//     owner: {
//       type: mongoose.Schema.Types.ObjectId,
//       required: true,
//       ref: 'User', // Isse Mongoose ko pata chalega ki 'owner' ek User hai
//     },
//     name: {
//       type: String,
//       required: true,
//     },
//     description: {
//       type: String,
//       required: true,
//     },
//     category: {
//       type: String,
//       required: true,
//     },
//     // Images ka structure controller se match hona chahiye
//     images: [{
//         public_id: { type: String, required: true },
//         url: { type: String, required: true },
//     }],
//     listingType: {
//       type: String,
//       enum: ['rent', 'sell'],
//       required: true,
//     },
//     price: {
//       type: Number,
//       required: true,
//       default: 0,
//     },
//     isFeatured: {
//       type: Boolean,
//       default: true,
//     },
//     // Baaki ke form fields
//     ownerName: { type: String },
//     itemAge: { type: String },
//     anyDefects: { type: String },
//     duration: { type: Number },
//     durationType: { type: String },
//     availableFrom: { type: Date },
//     availableTo: { type: Date },
//     isAvailable: {
//       type: Boolean,
//       default: true,
//     },
//   },
//   {
//     timestamps: true,
//   }
// );

// const Item = mongoose.model('Item', itemSchema);

// module.exports = Item;


//chnage 2

const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
    {
        // --- Core Details ---
        name: {
            type: String,
            required: [true, 'Please provide an item name.'],
            trim: true,
        },
        description: {
            type: String,
            required: [true, 'Please provide a description.'],
        },
        category: {
            type: String,
            required: [true, 'Please select a category.'],
        },
        images: [{
            public_id: { type: String, required: true },
            url: { type: String, required: true },
        }],
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User', // Yeh 'User' model se link karega
        },

        // --- Listing & Pricing Details ---
        listingType: {
            type: String,
            enum: ['rent', 'sell'],
            required: true,
        },
        price: {
            type: Number,
            required: [true, 'Please set a price.'],
            default: 0,
        },

        // --- NAYE RATING FIELDS ---
        rating: {
            type: Number,
            default: 0,
        },
        numReviews: {
            type: Number,
            default: 0,
        },

        // --- Owner Provided Details ---
        ownerName: { 
            type: String 
        },
        itemAge: { 
            type: String 
        },
        anyDefects: { 
            type: String,
            default: 'No defects mentioned.'
        },

        // --- Rental-Specific Details (Optional) ---
        duration: { type: Number },
        durationType: { type: String },
        availableFrom: { type: Date },
        availableTo: { type: Date },

        // --- Status Flags ---
        isFeatured: {
            type: Boolean,
            default: false,
        },
        isAvailable: {
            type: Boolean,
            default: true,
        },
    },
    {
        // Automatically adds createdAt and updatedAt fields
        timestamps: true,
    }
);

const Item = mongoose.model('Item', itemSchema);

module.exports = Item;