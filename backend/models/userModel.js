const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Define the schema for the User model
const userSchema = mongoose.Schema(
  {
    // --- Basic User Info ---
    name: {
      type: String,
      required: [true, 'Please add a name'],
    },
    email: {
      type: String,
      required: [true, 'Please add an email'],
      unique: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please add a valid email',
      ],
    },
    password: {
      type: String,
      required: [true, 'Please add a password'],
      minlength: 6,
    },
    phone: {
      type: String,
      required: [true, 'Please add a phone number'],
    },
    address: {
      street: { type: String },
      city: { type: String },
      state: { type: String },
      zipCode: { type: String },
    },
    isAdmin: {
      type: Boolean,
      default: false,
    },

    // --- Naya Verification System (Sahi Jagah Par) ---
    verification: {
      status: {
        type: String,
        enum: ['unverified', 'pending', 'verified', 'rejected'],
        default: 'unverified',
      },
      aadhaarImage: { type: String }, // Yahan Cloudinary URL save hoga
      selfieImage: { type: String },  // Yahan Cloudinary URL save hoga
      collegeIdImage: { type: String }, // Optional
      rejectionReason: { type: String }, // Admin rejection ka kaaran dega
    },
    isPhoneVerified: {
        type: Boolean,
        default: false,
    }
  },
  {
    // Automatically add createdAt and updatedAt timestamps
    timestamps: true,
  }
);

// --- Mongoose Middleware ---

// Encrypt password using bcrypt before saving the user document
userSchema.pre('save', async function (next) {
  // Only run this function if password was actually modified
  if (!this.isModified('password')) {
    return next();
  }

  // Generate a salt
  const salt = await bcrypt.genSalt(10);
  // Hash the password with the salt
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// --- Mongoose Methods ---

// Method to compare entered password with the hashed password in the database
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Create and export the User model
const User = mongoose.model('User', userSchema);

module.exports = User;