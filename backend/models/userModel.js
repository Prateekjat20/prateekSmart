const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// User model ke liye schema define karein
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
     address: {
      street: { type: String },
      city: { type: String, required: true }, // Ise zaroori bana dein
      state: { type: String },
      zipCode: { type: String },
    },
    phone: {
      type: String,
      required: [true, 'Please add a phone number'],
    },
    isAdmin: {
      type: Boolean,
      default: false,
    },

    // --- User Profile Details (Flip Card ke liye) ---
    avatar: {
      public_id: { type: String, default: null },
      url: { type: String, default: '' }
    },
    bio: { 
        type: String, 
        default: 'No bio yet.' 
    },
    address: { // Address ko ek hi baar define karein
      street: { type: String, default: '' },
      city: { type: String, default: '' },
      state: { type: String, default: '' },
      zipCode: { type: String, default: '' },
    },

    // --- Verification System ---
    verification: {
      status: {
        type: String,
        enum: ['unverified', 'pending', 'verified', 'rejected'],
        default: 'unverified',
      },
      aadhaarImage: { type: String },
      selfieImage: { type: String },
      collegeIdImage: { type: String },
      rejectionReason: { type: String },
    },
    isPhoneVerified: {
        type: Boolean,
        default: false,
    }
  },
  {
    // createdAt aur updatedAt timestamps automatically add karein
    timestamps: true,
  }
);

// Password ko save karne se pehle encrypt karein
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Password match karne ke liye method
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);

module.exports = User;
