const mongoose = require('mongoose');

// Email Campaign Schema
const emailCampaignSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  subject: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ['newsletter', 'promotional', 'transactional', 'abandoned_cart', 'welcome'],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  template: {
    type: String,
    enum: ['welcome', 'orderConfirmation', 'shippingUpdate', 'abandonedCart', 'promotional', 'newsletter', 'productRecommendation'],
  },
  status: {
    type: String,
    enum: ['draft', 'scheduled', 'sending', 'sent', 'paused'],
    default: 'draft',
  },
  scheduledAt: {
    type: Date,
  },
  sentAt: {
    type: Date,
  },
  recipients: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    email: String,
    status: {
      type: String,
      enum: ['pending', 'sent', 'delivered', 'opened', 'clicked', 'bounced', 'unsubscribed'],
      default: 'pending',
    },
    sentAt: Date,
    openedAt: Date,
    clickedAt: Date,
    bounceReason: String,
  }],
  segment: {
    type: String,
    enum: ['all', 'active', 'inactive', 'new', 'vip', 'cart_abandoners', 'newsletter_subscribers'],
    default: 'all',
  },
  analytics: {
    totalSent: { type: Number, default: 0 },
    totalDelivered: { type: Number, default: 0 },
    totalOpened: { type: Number, default: 0 },
    totalClicked: { type: Number, default: 0 },
    totalBounced: { type: Number, default: 0 },
    totalUnsubscribed: { type: Number, default: 0 },
    openRate: { type: Number, default: 0 },
    clickRate: { type: Number, default: 0 },
    conversionRate: { type: Number, default: 0 },
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
}, {
  timestamps: true,
});

// Newsletter Subscriber Schema
const newsletterSubscriberSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  name: {
    type: String,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  status: {
    type: String,
    enum: ['active', 'unsubscribed', 'bounced'],
    default: 'active',
  },
  preferences: {
    promotions: { type: Boolean, default: true },
    newArrivals: { type: Boolean, default: true },
    orderUpdates: { type: Boolean, default: true },
    recommendations: { type: Boolean, default: true },
  },
  source: {
    type: String,
    enum: ['website', 'popup', 'checkout', 'footer', 'admin'],
    default: 'website',
  },
  subscribedAt: {
    type: Date,
    default: Date.now,
  },
  unsubscribedAt: {
    type: Date,
  },
  lastEmailSentAt: {
    type: Date,
  },
  emailCount: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

// Abandoned Cart Schema
const abandonedCartSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
    },
    name: String,
    image: String,
    price: Number,
    qty: Number,
  }],
  totalAmount: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'email_sent', 'recovered', 'expired'],
    default: 'pending',
  },
  emailsSent: [{
    type: {
      type: String,
      enum: ['first', 'second', 'third'],
    },
    sentAt: Date,
    opened: { type: Boolean, default: false },
    clicked: { type: Boolean, default: false },
  }],
  recoveredAt: {
    type: Date,
  },
  expiresAt: {
    type: Date,
    default: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
  },
}, {
  timestamps: true,
});

// Email Tracking Schema (for pixel tracking)
const emailTrackingSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
  },
  campaign: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'EmailCampaign',
  },
  trackingId: {
    type: String,
    required: true,
    unique: true,
  },
  type: {
    type: String,
    enum: ['open', 'click'],
    required: true,
  },
  url: {
    type: String,
  },
  ipAddress: {
    type: String,
  },
  userAgent: {
    type: String,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

// Customer Segment Schema
const customerSegmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  criteria: {
    minOrders: Number,
    maxOrders: Number,
    minSpent: Number,
    maxSpent: Number,
    lastActiveDays: Number,
    hasAbandonedCart: Boolean,
    isNewsletterSubscriber: Boolean,
  },
  users: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
  autoUpdate: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

const EmailCampaign = mongoose.model('EmailCampaign', emailCampaignSchema);
const NewsletterSubscriber = mongoose.model('NewsletterSubscriber', newsletterSubscriberSchema);
const AbandonedCart = mongoose.model('AbandonedCart', abandonedCartSchema);
const EmailTracking = mongoose.model('EmailTracking', emailTrackingSchema);
const CustomerSegment = mongoose.model('CustomerSegment', customerSegmentSchema);

module.exports = {
  EmailCampaign,
  NewsletterSubscriber,
  AbandonedCart,
  EmailTracking,
  CustomerSegment,
};
