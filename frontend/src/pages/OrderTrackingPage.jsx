import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getOrderById } from '../api/orderApi';
import { Package, FileText, Settings, Truck, CheckCircle2, ChevronLeft, MapPin, Receipt, Box, LifeBuoy } from 'lucide-react';
import './OrderTrackingPage.css';

const OrderTrackingPage = () => {
    const { orderId } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!user) {
            navigate('/auth');
            return;
        }

        loadOrder();
    }, [user, orderId, navigate]);

    const loadOrder = async () => {
        try {
            setLoading(true);
            const orderData = await getOrderById(orderId);
            setOrder(orderData);
        } catch (err) {
            setError('Order details could not be retrieved. Please verify your connection.');
        } finally {
            setLoading(false);
        }
    };

    const getStatusIcon = (status) => {
        switch (status?.toLowerCase()) {
            case 'pending': return <FileText size={20} />;
            case 'confirmed': return <Box size={20} />;
            case 'processing': return <Settings size={20} />;
            case 'shipped': return <Truck size={20} />;
            case 'delivered': return <CheckCircle2 size={20} />;
            default: return <Package size={20} />;
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'Pending Update';
        return new Date(dateString).toLocaleString('en-IN', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return (
            <div className="order-tracking-page py-40">
                <div className="container text-center">
                    <div className="loading-spinner mx-auto mb-4"></div>
                    <p className="text-[#102C57] font-bold">Synchronizing shipment data...</p>
                </div>
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="order-tracking-page py-40">
                <div className="container text-center">
                    <div className="bg-red-50 p-12 rounded-3xl inline-block max-w-lg border border-red-100">
                        <LifeBuoy size={48} className="text-red-400 mx-auto mb-4" />
                        <h2 className="text-xl font-black text-red-900 mb-2">Tracking Interrupted</h2>
                        <p className="text-red-700 mb-8">{error || 'Unknown error occurred.'}</p>
                        <button className="btn btn-primary" onClick={() => navigate('/profile')}>
                            Return to Secure Profile
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="order-tracking-page">
            <div className="container">
                <div className="tracking-header-v2">
                    <button className="back-link-v2" onClick={() => navigate('/profile')}>
                        <ChevronLeft size={16} /> Secure Profile
                    </button>
                    <div className="tracking-title-box">
                        <h1>Shipment Lifecycle</h1>
                        <p className="tracking-id-label">Record Transaction: #{order._id}</p>
                    </div>
                </div>

                <div className="status-callout">
                    <div className="status-pulse"></div>
                    <div className="callout-text">
                        <h4 className="text-[#102C57] font-black text-sm uppercase">Currently: {order.orderStatus}</h4>
                        <p className="text-xs text-gray-500">Live tracking active for your high-value parcel.</p>
                    </div>
                </div>

                <div className="tracking-layout-v2">
                    {/* Vertical Shipment Stepper */}
                    <div className="shipment-stepper-v2">
                        <h3 className="text-sm font-black text-[#102C57] uppercase tracking-widest mb-8">Fulfillment Stepper</h3>
                        <div className="stepper-items">
                            {order.statusHistory?.map((step, index) => {
                                const isCompleted = index < order.statusHistory.length;
                                const isActive = index === order.statusHistory.length - 1;

                                return (
                                    <div key={index} className={`stepper-node ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}>
                                        <div className="node-visual">
                                            <div className="node-icon-v2">
                                                {getStatusIcon(step.status)}
                                            </div>
                                            {index < order.statusHistory.length - 1 && <div className="node-line-v2"></div>}
                                        </div>
                                        <div className="node-content">
                                            <h4>{step.status.toUpperCase()}</h4>
                                            <p className="node-desc">{step.note || 'Order lifecycle phase updated.'}</p>
                                            <p className="node-time">{formatDate(step.timestamp)}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Info Stack */}
                    <div className="tracking-info-stack">
                        <div className="t-info-card">
                            <h3><Receipt size={16} className="inline mr-2 mb-1" /> Financial Record</h3>
                            <div className="t-summary-row">
                                <span>Order Date</span>
                                <span className="font-bold text-[#102C57]">{new Date(order.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div className="t-summary-row">
                                <span>Payment Method</span>
                                <span className="font-bold text-[#102C57]">{order.paymentMethod}</span>
                            </div>
                            <div className="t-summary-row">
                                <span>Tax Ledger</span>
                                <span className="font-bold text-[#102C57]">₹{order.taxPrice?.toLocaleString()}</span>
                            </div>
                            <div className="t-summary-row total">
                                <span>Grand Total</span>
                                <span>₹{order.totalPrice.toLocaleString()}</span>
                            </div>
                        </div>

                        <div className="t-info-card">
                            <h3><MapPin size={16} className="inline mr-2 mb-1" /> Delivery Vault</h3>
                            <div className="text-sm text-gray-600 leading-relaxed bg-[#FEFAF6] p-4 rounded-xl border-l-4 border-[#102C57]">
                                <p className="font-bold text-[#102C57]">{user?.name}</p>
                                <p>{order.shippingAddress?.address}</p>
                                <p>{order.shippingAddress?.city}, {order.shippingAddress?.postalCode}</p>
                                <p>{order.shippingAddress?.country}</p>
                            </div>
                        </div>

                        <div className="t-info-card">
                            <h3><Box size={16} className="inline mr-2 mb-1" /> Parcel Manifest</h3>
                            <div className="manifest-items">
                                {order.orderItems?.map((item, index) => (
                                    <div key={index} className="t-item-mini">
                                        <img src={item.image} alt={item.name} className="t-item-thumb" />
                                        <div className="t-item-details">
                                            <h5>{item.name}</h5>
                                            <p>{item.qty} Unit × ₹{item.price.toLocaleString()}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full mt-4 py-3 bg-[#102C57] text-[#DAC0A3] rounded-xl font-bold text-sm" onClick={() => navigate('/products')}>
                                Continue Shopping
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderTrackingPage;
