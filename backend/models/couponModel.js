const mongoose = require('mongoose');

const couponSchema = mongoose.Schema(
  {
    originalLegacyId: { type: String },
    code: { type: String, required: true, unique: true },
    description: { type: String },
    discountType: { type: String, required: true, enum: ['percentage', 'fixed'] },
    discountValue: { type: Number, required: true },
    minOrderAmount: { type: Number, default: 0 },
    maxDiscountAmount: { type: Number },
    usageLimit: { type: Number },
    usedCount: { type: Number, default: 0 },
    validFrom: { type: Date },
    validUntil: { type: Date },
    applicableCategories: { type: [String], default: [] },
    applicableBrands: { type: [String], default: [] },
    isActive: { type: Boolean, default: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    legacyCreatedBy: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Coupon', couponSchema);
