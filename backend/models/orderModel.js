const mongoose = require('mongoose');

// Order status enum
const ORDER_STATUS = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  PROCESSING: 'Processing',
  SHIPPED: 'Shipped',
  OUT_FOR_DELIVERY: 'Out for Delivery',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
  RETURNED: 'Returned',
  REFUNDED: 'Refunded',
};

const orderSchema = mongoose.Schema(
  {
    originalLegacyId: { type: String }, // For migration
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    gstNumber: { type: String },
    businessName: { type: String },
    legacyUserId: { type: String }, // Temporary reference during migration
    userName: { type: String, required: true },
    userEmail: { type: String, required: true },
    orderItems: [
      {
        name: { type: String, required: true },
        qty: { type: Number, required: true },
        image: { type: String, required: true },
        price: { type: Number, required: true },
        product: {
          type: mongoose.Schema.Types.ObjectId,
          required: true,
          ref: 'Product',
        },
        legacyProductId: { type: String } // Temporary ref during migration
      }
    ],
    shippingAddress: {
      address: { type: String, required: true },
      city: { type: String, required: true },
      postalCode: { type: String, required: true },
      country: { type: String, required: true },
    },
    paymentMethod: { type: String, required: true },
    paymentResult: {
      id: { type: String },
      status: { type: String },
      update_time: { type: String },
      email_address: { type: String },
    },
    taxPrice: { type: Number, required: true, default: 0.0 },
    shippingPrice: { type: Number, required: true, default: 0.0 },
    totalPrice: { type: Number, required: true, default: 0.0 },
    isPaid: { type: Boolean, required: true, default: false },
    paidAt: { type: Date },
    isDelivered: { type: Boolean, required: true, default: false },
    deliveredAt: { type: Date },
    // Order status tracking
    status: {
      type: String,
      required: true,
      default: ORDER_STATUS.PENDING,
      enum: Object.values(ORDER_STATUS),
    },
    statusHistory: [
      {
        status: { type: String, required: true },
        timestamp: { type: Date, default: Date.now },
        note: { type: String },
      }
    ],
    // Shipping information
    trackingNumber: { type: String },
    carrier: { type: String },
    estimatedDelivery: { type: Date },
    // Email notification tracking (prevents duplicate emails)
    emailNotifications: {
      orderPlaced: { sent: { type: Boolean, default: false }, sentAt: { type: Date } },
      orderConfirmed: { sent: { type: Boolean, default: false }, sentAt: { type: Date } },
      orderShipped: { sent: { type: Boolean, default: false }, sentAt: { type: Date } },
      outForDelivery: { sent: { type: Boolean, default: false }, sentAt: { type: Date } },
      orderDelivered: { sent: { type: Boolean, default: false }, sentAt: { type: Date } },
      orderCancelled: { sent: { type: Boolean, default: false }, sentAt: { type: Date } },
    },
  },
  { timestamps: true }
);

// Pre-save hook removed - status history will be managed in controller

const Order = mongoose.model('Order', orderSchema);
module.exports = Order;
module.exports.ORDER_STATUS = ORDER_STATUS;
