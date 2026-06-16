import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { getMyOrders } from '../api/orderApi';
import {
    getUserWishlist,
    removeFromWishlist,
    addUserAddress,
    updateUserAddress,
    deleteUserAddress,
    updateUserProfile
} from '../api/userApi';
import API from '../api/axiosConfig';

// Profile Modules
import ProfileSidebar from '../components/profile/ProfileSidebar';
import ProfileOverview from '../components/profile/ProfileOverview';
import OrdersModule from '../components/profile/OrdersModule';
import ReturnsModule from '../components/profile/ReturnsModule';
import AddressModule from '../components/profile/AddressModule';
import PaymentsModule from '../components/profile/PaymentsModule';
import GSTModule from '../components/profile/GSTModule';
import SecurityModule from '../components/profile/SecurityModule';
import NotificationsModule from '../components/profile/NotificationsModule';
import WishlistModule from '../components/profile/WishlistModule';
import SupportModule from '../components/profile/SupportModule';

// Mock Data used only for default structural layout
import {
    mockNotifications
} from '../utils/mockProfileData';

import './ProfilePage.css';
import SEO from '../components/SEO';

const ProfilePage = () => {
    const { user, logout, updateUser } = useAuth();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    // UI State
    const initialTab = searchParams.get('tab') || 'overview';
    const [activeTab, setActiveTab] = useState(initialTab);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    // Data State (Real + Mock)
    const [orders, setOrders] = useState([]);
    const [wishlist, setWishlist] = useState([]);
    const [returns, setReturns] = useState([]);

    // Persistent Payments State (Namespaced to user)
    const [payments, setPayments] = useState([]);

    // Persistent UPI State (Namespaced to user)
    const [upiIds, setUpiIds] = useState([]);
    
    // Tickets State
    const [tickets, setTickets] = useState([]);

    // Security State (Derived from user object)
    const is2FAEnabled = user?.twoFactorEnabled || false;
    const [activeSessions, setActiveSessions] = useState([]);

    // Sync activeTab with URL when it changes
    useEffect(() => {
        setSearchParams({ tab: activeTab }, { replace: true });
    }, [activeTab, setSearchParams]);

    // Reset when user changes
    useEffect(() => {
        if (user) {
            const savedPayments = localStorage.getItem(`profile_payments_${user._id}`);
            setPayments(savedPayments ? JSON.parse(savedPayments) : []);

            const savedUpiIds = localStorage.getItem(`profile_upi_ids_${user._id}`);
            setUpiIds(savedUpiIds ? JSON.parse(savedUpiIds) : []);

            const savedReturns = localStorage.getItem(`profile_returns_${user._id}`);
            setReturns(savedReturns ? JSON.parse(savedReturns) : []);

            const savedSessions = localStorage.getItem(`profile_sessions_${user._id}`);
            if (savedSessions) {
                setActiveSessions(JSON.parse(savedSessions));
            } else {
                setActiveSessions([{ id: 'sess-1', device: 'Current Device', location: 'Current Location', time: 'Current Session', isCurrent: true }]);
            }
        }
    }, [user]);

    const loadUserData = useCallback(async (isRefresh = false) => {
        if (!isRefresh) setLoading(true);
        else setRefreshing(true);

        try {
            const [ordersData, wishlistData] = await Promise.all([
                getMyOrders().catch(() => []),
                getUserWishlist().catch(() => [])
            ]);

            setOrders(ordersData);
            setWishlist(wishlistData);
            
            // Sync User Profile from Server for live state (e.g. 2FA)
            await updateUser();
        } catch (err) {
            console.error('Failed to load profile data:', err);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [updateUser]); // Depend on updateUser for live sync

    useEffect(() => {
        if (!user) {
            navigate('/auth');
            return;
        }
        
        // Initial load only if we don't have orders yet
        if (loading && orders.length === 0) {
            loadUserData();
        }
    }, [user, navigate, loadUserData, loading, orders.length]);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    // Generic Handlers (to be passed to modules)
    const handleAddAddress = async (data) => {
        try {
            await addUserAddress(data);
            await updateUser();
            alert('Address added successfully!');
        } catch (err) {
            console.error('Add address error:', err);
            const msg = err?.response?.data?.message || err.message || 'Failed to add address';
            alert(`Failed to add address: ${msg}`);
        }
    };

    const handleDeleteAddress = async (id) => {
        if (window.confirm('Delete this address?')) {
            try {
                await deleteUserAddress(id);
                await updateUser();
            } catch (err) {
                alert('Failed to delete address');
            }
        }
    };

    const handleSavePayment = async (cardData) => {
        try {
            const newPayment = {
                id: `pmt-${Date.now()}`,
                ...cardData,
                isDefault: payments.length === 0
            };
            const updated = [...payments, newPayment];
            setPayments(updated);
            localStorage.setItem(`profile_payments_${user._id}`, JSON.stringify(updated));
            return true;
        } catch (err) {
            console.error(err);
            return false;
        }
    };

    const handleSaveUPI = async (upiValue) => {
        try {
            const newUPI = {
                id: `upi-${Date.now()}`,
                value: upiValue
            };
            const updated = [...upiIds, newUPI];
            setUpiIds(updated);
            localStorage.setItem(`profile_upi_ids_${user._id}`, JSON.stringify(updated));
            return true;
        } catch (err) {
            console.error(err);
            return false;
        }
    };

    const handleSaveReturn = async (returnData) => {
        try {
            // 1. Create return record
            const newReturn = {
                id: `RET-${Date.now()}`,
                date: new Date().toISOString(),
                status: 'Requested',
                ...returnData
            };

            // 2. Automatically generate Admin Support Ticket for the return
            console.log('Sending return request to backend support API...');
            const response = await API.post('/support', {
                category: 'Returns & Refunds',
                subject: `Return Request: ${newReturn.productName}`,
                description: `Order ID: ${newReturn.orderId}\nReason: ${newReturn.reason}\nDetails: ${newReturn.description || 'No additional details provided.'}`,
                priority: 'medium',
                orderId: newReturn.orderId,
                productName: newReturn.productName
            });

            console.log('Backend Support Response:', response.data);
            
            // 3. Update the return record with the backend ticketId
            const finalReturn = { ...newReturn, ticketId: response.data._id };
            const finalReturns = [...returns, finalReturn];
            setReturns(finalReturns);
            localStorage.setItem(`profile_returns_${user._id}`, JSON.stringify(finalReturns));

            return true;
        } catch (err) {
            console.error('Failed to save return:', err);
            const errMsg = err.response?.data?.message || err.message;
            if (typeof window !== 'undefined') {
                window.alert(`Important: Return initiated locally, but failed to sync with Admin Dashboard. Error: ${errMsg}. Please contact support directly.`);
            }
            return false;
        }
    };

    const handleDeleteReturn = async (returnId, ticketId) => {
        if (!window.confirm('Are you sure you want to delete this return request? This will cancel the request in the Admin Panel.')) {
            return;
        }

        try {
            // 1. Delete from Backend if ticketId exists
            if (ticketId) {
                await API.delete(`/support/${ticketId}`);
                console.log('Backend ticket deleted:', ticketId);
            }

            // 2. Delete from Local State
            const updatedReturns = returns.filter(r => r.id !== returnId);
            setReturns(updatedReturns);
            localStorage.setItem(`profile_returns_${user._id}`, JSON.stringify(updatedReturns));
            
            return true;
        } catch (err) {
            console.error('Failed to delete return:', err);
            alert('Failed to delete return request on the server.');
            return false;
        }
    };

    const handleRemoveWishlist = async (id) => {
        try {
            await removeFromWishlist(id);
            setWishlist(prev => prev.filter(item => item.productId !== id));
        } catch (err) {
            alert('Failed to remove from wishlist');
        }
    };

    const renderActiveModule = () => {
        switch (activeTab) {
            case 'overview':
                return (
                    <ProfileOverview
                        user={user}
                        activeOrders={orders}
                        wishlistCount={wishlist.length}
                        onTabChange={setActiveTab}
                    />
                );
            case 'orders':
                return (
                    <OrdersModule
                        orders={orders}
                        loading={loading}
                        onTrackOrder={(id) => navigate(`/order-tracking/${id}`)}
                        onNavigate={navigate}
                    />
                );
            case 'returns':
                return (
                    <ReturnsModule
                        user={user}
                        orders={orders}
                        returns={returns}
                        onSaveReturn={handleSaveReturn}
                        onDeleteReturn={handleDeleteReturn}
                    />
                );
            case 'addresses':
                return (
                    <AddressModule
                        addresses={user.addresses || []}
                        onAddAddress={handleAddAddress}
                        onDeleteAddress={handleDeleteAddress}
                        onSetDefault={(id) => console.log('Set default:', id)}
                    />
                );
            case 'payments':
                return (
                    <PaymentsModule
                        user={user}
                        payments={payments}
                        upiIds={upiIds}
                        onDeletePayment={(id) => {
                            const updated = payments.filter(p => p.id !== id);
                            setPayments(updated);
                            localStorage.setItem(`profile_payments_${user._id}`, JSON.stringify(updated));
                        }}
                        onDeleteUPI={(id) => {
                            const updated = upiIds.filter(u => u.id !== id);
                            setUpiIds(updated);
                            localStorage.setItem(`profile_upi_ids_${user._id}`, JSON.stringify(updated));
                        }}
                        onSavePayment={handleSavePayment}
                        onSaveUPI={handleSaveUPI}
                    />
                );
            case 'security':
                return (
                    <SecurityModule
                        user={user}
                        is2FAEnabled={is2FAEnabled}
                        onRefreshUser={loadUserData}
                        sessions={activeSessions}
                        onLogoutSession={(id) => {
                            const updated = activeSessions.filter(s => s.id !== id);
                            setActiveSessions(updated);
                            localStorage.setItem(`profile_sessions_${user._id}`, JSON.stringify(updated));
                        }}
                        onLogout={handleLogout}
                    />
                );
            case 'notifications':
                return (
                    <NotificationsModule
                        preferences={mockNotifications}
                    />
                );
            case 'wishlist':
                return (
                    <WishlistModule
                        wishlist={wishlist}
                        onRemove={handleRemoveWishlist}
                        onMoveToCart={(id) => console.log('Move to cart:', id)}
                        onNavigate={navigate}
                    />
                );
            case 'support':
                return (
                    <SupportModule />
                );
            default:
                return <ProfileOverview user={user} activeOrders={orders} wishlistCount={wishlist.length} onTabChange={setActiveTab} />;
        }
    };

    if (!user) return null;

    return (
        <div className="profile-page">
            <SEO
                title={`${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} | My Account | MOBIO SMART HUB`}
                description="Manage your orders, addresses, payment methods, and account security at MOBIO SMART HUB."
                url="/profile"
            />

            <div className="container">
                {/* Dashboard Layout */}
                <div className="profile-layout-v2">
                    {/* Persistent Sidebar */}
                    <ProfileSidebar
                        activeTab={activeTab}
                        setActiveTab={setActiveTab}
                        onLogout={handleLogout}
                        user={user}
                    />

                    {/* Dynamic Content Area */}
                    <main className="profile-content-area">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                transition={{ duration: 0.2 }}
                            >
                                {renderActiveModule()}
                            </motion.div>
                        </AnimatePresence>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
