const mongoose = require('mongoose');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');
const connectDB = require('./config/db');

// Models
const Product = require('./models/productModel');
const User = require('./models/userModel');
const Order = require('./models/orderModel');
const Coupon = require('./models/couponModel');

dotenv.config();

connectDB();

// Read JSON files
const readJSON = (filename) => {
  const filePath = path.join(__dirname, 'data', 'db', filename);
  if (!fs.existsSync(filePath)) return [];
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (e) {
    console.warn(`Could not parse ${filename}:`, e.message);
    return [];
  }
};

const importData = async () => {
  try {
    // Clear everything first
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    await Coupon.deleteMany();

    const users = readJSON('users.json');
    const products = readJSON('products.json');
    const orders = readJSON('orders.json');
    const coupons = readJSON('coupons.json');

    // 1. Insert Users & Map IDs
    const userMap = {}; // Maps 'u3' -> ObjectId
    // Special handling: Mongoose will auto-generate _id. We store legacy id to `originalLegacyId`.
    const insertedUsers = [];
    for (const u of users) {
      const newUser = await User.create({
        originalLegacyId: u._id,
        name: u.name,
        email: u.email,
        password: u.password,
        isAdmin: u.isAdmin,
        phone: u.phone || '',
        addresses: u.addresses || [],
        preferences: u.preferences || {}
      });
      userMap[u._id] = newUser._id;
      insertedUsers.push(newUser);
    }
    
    // Fallback Admin if no users exists
    if (insertedUsers.length === 0) {
      console.log('No users found in JSON, creating default admin...');
      const admin = await User.create({
        name: 'Admin User',
        email: 'admin@mobiosmarthub.com',
        password: '$2b$10$61mbdkusxVVVznPKi5RgNeDOS2J5qOslk4r4DON5adKiYnDpbyRHG', // password: admin123
        isAdmin: true
      });
      userMap['admin'] = admin._id;
    }
    
    const defaultUser = insertedUsers[0] || userMap['admin'];

    // 2. Insert Products & Map IDs & update Review schema users
    const productMap = {};
    for (const p of products) {
      // Map user references inside reviews
      const migratedReviews = (p.reviews || []).map(r => {
        let mappedReviewUser = defaultUser._id; // Fallback
        if (typeof r.user === 'string' && userMap[r.user]) {
          mappedReviewUser = userMap[r.user];
        }

        const helpfulVotes = (r.helpfulVotes || []).map(hv => ({
          user: userMap[hv.user] || defaultUser._id,
          helpful: hv.helpful,
          votedAt: hv.votedAt || Date.now()
        }));

        return {
          name: r.name,
          rating: r.rating,
          comment: r.comment,
          images: r.images || [],
          user: mappedReviewUser,
          helpful: r.helpful || 0,
          notHelpful: r.notHelpful || 0,
          helpfulVotes,
          verified: r.verified || false,
          status: r.status || 'pending',
          createdAt: r.createdAt || Date.now()
        };
      });

      const newProduct = await Product.create({
        originalLegacyId: p._id,
        name: p.name,
        image: p.image,
        brand: p.brand,
        category: p.category,
        subcategory: p.subcategory || '',
        description: p.description,
        price: p.price,
        originalPrice: p.originalPrice || 0,
        countInStock: p.countInStock || 0,
        rating: p.rating || 0,
        numReviews: p.numReviews || migratedReviews.length,
        isFeatured: p.isFeatured || false,
        isBestSeller: p.isBestSeller || false,
        lowStock: p.lowStock || false,
        lowStockThreshold: p.lowStockThreshold || 5,
        outOfStock: p.outOfStock || false,
        specs: p.specs || {},
        reviews: migratedReviews,
      });

      productMap[p._id] = newProduct._id;
    }

    // 3. Insert Orders
    const migratedOrders = orders.map(o => {
      // Map Order Items
      const orderItems = (o.orderItems || []).map(item => ({
        name: item.name,
        qty: item.qty,
        image: item.image,
        price: item.price,
        product: productMap[item.product] || productMap[Object.keys(productMap)[0]], // Map legacy product ID
        legacyProductId: item.product
      }));

      return {
        originalLegacyId: o._id,
        user: userMap[o.user] || defaultUser._id,
        legacyUserId: o.user,
        userName: o.userName || 'Unknown',
        userEmail: o.userEmail || 'unknown@example.com',
        orderItems,
        shippingAddress: o.shippingAddress || { address:'', city:'', postalCode:'', country:'' },
        paymentMethod: o.paymentMethod || 'cod',
        paymentResult: o.paymentResult || {},
        taxPrice: o.taxPrice || 0,
        shippingPrice: o.shippingPrice || 0,
        totalPrice: o.totalPrice || 0,
        isPaid: o.isPaid || false,
        paidAt: o.paidAt,
        isDelivered: o.isDelivered || false,
        deliveredAt: o.deliveredAt,
      };
    });
    
    if (migratedOrders.length > 0) {
      await Order.insertMany(migratedOrders);
    }

    // 4. Insert Coupons
    const migratedCoupons = coupons.map(c => {
      return {
        originalLegacyId: c._id,
        code: c.code,
        description: c.description || '',
        discountType: c.discountType || 'percentage',
        discountValue: c.discountValue || 0,
        minOrderAmount: c.minOrderAmount || 0,
        maxDiscountAmount: c.maxDiscountAmount,
        usageLimit: c.usageLimit,
        usedCount: c.usedCount || 0,
        validFrom: c.validFrom,
        validUntil: c.validUntil,
        applicableCategories: c.applicableCategories || [],
        applicableBrands: c.applicableBrands || [],
        isActive: c.isActive !== false,
        createdBy: userMap[c.createdBy] || defaultUser._id,
        legacyCreatedBy: c.createdBy
      };
    });

    if (migratedCoupons.length > 0) {
      await Coupon.insertMany(migratedCoupons);
    }

    console.log('✅ Local JSON Data Imported to MongoDB Successfully!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error importing data: ${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    await Coupon.deleteMany();

    console.log('💥 MongoDB Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error deleting data: ${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
