import { Package, Download, RefreshCw, ChevronRight, Truck, Loader2 } from 'lucide-react';

const OrdersModule = ({ orders, loading, onTrackOrder, onNavigate }) => {
  // Skeleton Loader Component
  const OrderSkeleton = () => (
    <div className="order-skeleton-card">
      <div className="skeleton-line header" />
      <div className="skeleton-body">
        <div className="skeleton-thumb" />
        <div className="skeleton-content">
          <div className="skeleton-line title" />
          <div className="skeleton-line sub" />
        </div>
      </div>
    </div>
  );

  if (loading && orders.length === 0) {
    return (
      <div className="orders-module profile-module-standard skeleton-view">
        <div className="module-header">
          <div className="skeleton-line title-large" />
        </div>
        <div className="orders-list">
          {[1, 2, 3].map(i => <OrderSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="orders-module profile-module-standard">
        <div className="module-header">
          <h2>Your Orders</h2>
        </div>
        <div className="empty-state">
          <Package size={64} className="empty-icon" />
          <h3>No orders yet</h3>
          <p>Start shopping to see your orders here.</p>
          <button className="btn btn-primary" onClick={() => onNavigate('/products')}>
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered': return 'status-delivered';
      case 'processing': return 'status-processing';
      case 'cancelled': return 'status-cancelled';
      case 'shipped': return 'status-shipped';
      default: return 'status-pending';
    }
  };

  return (
    <div className="orders-module profile-module-standard">
      <div className="module-header">
        <h2>Your Orders</h2>
        <div className="order-filters">
          <button className="filter-pill active">All</button>
          <button className="filter-pill">Active</button>
          <button className="filter-pill">Cancelled</button>
        </div>
      </div>

      <div className="orders-list">
        {orders.map((order) => (
          <div key={order._id} className="order-vault-card">
            <div className="vault-header">
              <div className="vault-meta-grid">
                <div className="vault-meta-item">
                  <span className="v-label">Order Placed</span>
                  <span className="v-value">{new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="vault-meta-item">
                  <span className="v-label">Final Amount</span>
                  <span className="v-value">₹{order.totalPrice.toLocaleString()}</span>
                </div>
                <div className="vault-meta-item">
                  <span className="v-label">Delivery Destination</span>
                  <span className="v-value">{order.shippingAddress?.city || 'User Address'}</span>
                </div>
              </div>
              <div className="vault-id-box">
                <span className="v-label">System Record ID</span>
                <div className="v-id">#{order._id.substring(0, 12)}</div>
              </div>
            </div>

            <div className="fulfillment-status-strip">
              <div className="status-indicator-v2">
                <span className={`f-status-pill ${getStatusClass(order.orderStatus)}`}>
                  {order.orderStatus || (order.isDelivered ? 'Delivered' : 'Processing')}
                </span>
                <span className="arrival-note">
                  {order.orderStatus === 'Delivered' ? 'Package Received' : 'Arrival Tracking Live'}
                </span>
              </div>
              <button className="btn-vault-action"><Download size={14} /> Download Invoice</button>
            </div>

            <div className="vault-body">
              {order.orderItems.map((item, idx) => (
                <div key={idx} className="item-row-v2">
                  <img src={item.image} alt={item.name} className="v-item-thumb" />
                  <div className="v-item-info">
                    <h4>{item.name}</h4>
                    <p className="v-item-price">
                      Transaction Volume: <strong>{item.qty} Unit</strong> × ₹{item.price.toLocaleString()}
                    </p>
                  </div>
                  <ChevronRight size={18} className="text-gray-300" />
                </div>
              ))}
            </div>

            <div className="vault-footer">
              <div className="v-action-group">
                <button className="btn-vault-action"><RefreshCw size={14} /> Buy Again</button>
                <button className="btn-vault-action">Technical Support</button>
              </div>
              <button 
                className="btn-vault-action btn-v-primary"
                onClick={() => onTrackOrder(order._id)}
              >
                <Truck size={16} /> Track Shipment Status
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersModule;
