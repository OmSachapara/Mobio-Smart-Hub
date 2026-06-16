const { getIO } = require('../utils/socket');

// Import models directly so they are guaranteed to be registered
// before watchers try to use mongoose.model() lookup
const Order = require('../models/orderModel');
const User = require('../models/userModel');
const Product = require('../models/productModel');
const SupportTicket = require('../models/supportTicketModel');

const watchCollections = async () => {
  const io = getIO();

  // ─── Helper: safely open a change stream with error handling ───────────────
  const openWatcher = (Model, label, handler) => {
    try {
      const watcher = Model.watch([], { fullDocument: 'updateLookup' });
      watcher.on('change', handler);
      watcher.on('error', (err) => {
        // Suppress common "not a replica set" errors silently
        if (err.codeName === 'IllegalOperation' || err.code === 40573) {
          // Already warned below – nothing more to do
        } else {
          console.error(`${label} Watcher Error:`, err.message);
        }
      });
      return watcher;
    } catch (err) {
      // Swallow individual watcher startup errors
      console.warn(`⚠️  Could not start ${label} watcher: ${err.message}`);
      return null;
    }
  };

  // ─── 1. Watch Orders ───────────────────────────────────────────────────────
  const orderWatcher = openWatcher(Order, 'Order', (change) => {
    console.log('📦 Order Change detected:', change.operationType);

    // Notify all admins
    io.to('admin_dashboard').emit('database_change', {
      collection: 'orders',
      type: change.operationType,
      documentId: change.documentKey._id,
      timestamp: new Date(),
    });

    // Special notification for new orders
    if (change.operationType === 'insert') {
      io.emit('new_order_placed', {
        orderId: change.documentKey._id,
        message: '🔥 A new order has been placed!',
      });
    }
  });

  // ─── 2. Watch Users ────────────────────────────────────────────────────────
  const userWatcher = openWatcher(User, 'User', (change) => {
    console.log('👤 User Change detected:', change.operationType);
    io.to('admin_dashboard').emit('database_change', {
      collection: 'users',
      type: change.operationType,
      documentId: change.documentKey._id,
    });
  });

  // ─── 3. Watch Products ─────────────────────────────────────────────────────
  const productWatcher = openWatcher(Product, 'Product', (change) => {
    console.log('📱 Product Change detected:', change.operationType);
    io.emit('database_change', {
      collection: 'products',
      type: change.operationType,
      documentId: change.documentKey._id,
    });
  });

  // ─── 4. Watch Support Tickets ───────────────────────────────────────────────
  const supportWatcher = openWatcher(SupportTicket, 'SupportTicket', (change) => {
    console.log('🎧 SupportTicket Change detected:', change.operationType);
    
    // Notify all admins watching the support dashboard
    io.to('admin_dashboard').emit('database_change', {
      collection: 'support_tickets',
      type: change.operationType,
      documentId: change.documentKey._id,
      timestamp: new Date(),
    });
  });

  // Report overall status
  const started = [orderWatcher, userWatcher, productWatcher, supportWatcher].filter(Boolean).length;
  if (started === 4) {
    console.log('👀 MongoDB Change Stream watchers initialized.');
  } else if (started > 0) {
    console.log(`👀 ${started}/4 MongoDB Change Stream watchers initialized.`);
  } else {
    console.warn(
      '⚠️  Real-time DB watchers disabled – MongoDB is not running as a Replica Set.\n' +
      '   To enable: start mongod with --replSet rs0 (or use MongoDB Atlas).'
    );
  }
};

module.exports = { watchCollections };
