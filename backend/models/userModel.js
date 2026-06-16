const mongoose = require('mongoose');

const userSchema = mongoose.Schema(
  {
    originalLegacyId: { type: String }, // For migration from db/users.json
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    isAdmin: { type: Boolean, required: true, default: false },
    phone: { type: String },
    addresses: { type: Array, default: [] },
    preferences: { type: Object, default: {} },
    googleId: { type: String }, // For Google OAuth users
    twoFactorEnabled: { type: Boolean, default: false },
    twoFactorSecret: { type: String },
    twoFactorType: { type: String, enum: ['none', 'authenticator', 'email'], default: 'none' },
    twoFactorCode: { type: String }, // For temporary email verification codes
    twoFactorCodeExpires: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
