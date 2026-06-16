const mongoose = require('mongoose');

const reviewSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    rating: { type: Number, required: true },
    comment: { type: String, required: true },
    images: { type: [String] },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    helpful: { type: Number, default: 0 },
    notHelpful: { type: Number, default: 0 },
    helpfulVotes: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        helpful: { type: Boolean },
        votedAt: { type: Date, default: Date.now },
      }
    ],
    verified: { type: Boolean, default: false },
    status: { type: String, default: 'pending', enum: ['pending', 'approved', 'rejected'] }
  },
  { timestamps: true }
);

const productSchema = mongoose.Schema(
  {
    originalLegacyId: { type: String }, // For migration
    name: { type: String, required: true },
    image: { type: String, required: true },
    brand: { type: String, required: true },
    category: { type: String, required: true },
    subcategory: { type: String },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    originalPrice: { type: Number },
    countInStock: { type: Number, required: true, default: 0 },
    rating: { type: Number, required: true, default: 0 },
    numReviews: { type: Number, required: true, default: 0 },
    isFeatured: { type: Boolean, default: false },
    isBestSeller: { type: Boolean, default: false },
    lowStock: { type: Boolean, default: false },
    lowStockThreshold: { type: Number, default: 5 },
    outOfStock: { type: Boolean, default: false },
    specs: { type: Object, default: {} },
    reviews: [reviewSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
