import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { validateCoupon } from '../api/couponApi';
import SEO from '../components/SEO';
import './CartPage.css';

const CartPage = () => {
    const { 
        cartItems, 
        updateQuantity, 
        removeFromCart,
        appliedCoupon,
        applyCouponToCart,
        removeCouponFromCart
    } = useCart();

    const [couponCode, setCouponCode] = useState('');
    const [couponLoading, setCouponLoading] = useState(false);
    const [couponError, setCouponError] = useState('');

    const removeItem = (id) => {
        removeFromCart(id);
    };

    const handleApplyCoupon = async () => {
        if (!couponCode.trim()) {
            setCouponError('Please enter a coupon code');
            return;
        }

        setCouponLoading(true);
        setCouponError('');

        try {
            const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const cartItemsForValidation = cartItems.map(item => ({
                category: item.category || 'phones',
                brand: item.brand,
                price: item.price,
                quantity: item.quantity
            }));

            const couponData = {
                code: couponCode,
                orderAmount: subtotal,
                cartItems: cartItemsForValidation
            };

            const result = await validateCoupon(couponData);
            applyCouponToCart(result);
            setCouponError('');
        } catch (error) {
            setCouponError(error.response?.data?.message || 'Invalid coupon code');
            removeCouponFromCart();
        } finally {
            setCouponLoading(false);
        }
    };

    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50000 ? 0 : 500;
    const discountAmount = appliedCoupon ? appliedCoupon.discountAmount : 0;
    const total = subtotal + shipping - discountAmount;

    return (
        <div className="cart-page">
            <SEO
                title="Your Cart"
                description="Review your selected smartphones and accessories before checkout. Free shipping on orders above ₹50,000."
                url="/cart"
                noIndex={true}
            />
            <div className="container">
                <h1>Shopping Cart</h1>
                <p className="cart-count">{cartItems.length} items in your cart</p>

                <div className="cart-layout">
                    {/* Cart Items */}
                    <div className="cart-items-section">
                        {cartItems.length === 0 ? (
                            <div className="empty-cart">
                                <span className="empty-icon">🛒</span>
                                <h3>Your cart is empty</h3>
                                <p>Add some products to get started!</p>
                                <a href="/products" className="btn btn-primary">Browse Products</a>
                            </div>
                        ) : (
                            <div className="cart-items-list">
                                {cartItems.map(item => (
                                    <div key={item.cartId} className="cart-item">
                                        <div className="item-image">
                                            {item.image.startsWith('/') ? (
                                                <img src={item.image} alt={item.name} className="cart-item-img" />
                                            ) : (
                                                <span>{item.image}</span>
                                            )}
                                        </div>
                                        <div className="item-details">
                                            <h3>{item.name}</h3>
                                            {item.isBundle && item.bundleContents && (
                                                <p className="bundle-contents">📦 Includes: {item.bundleContents}</p>
                                            )}
                                            <p className="item-brand">{item.brand}</p>
                                            <p className="item-price">₹{item.price.toLocaleString('en-IN')}</p>
                                        </div>
                                        <div className="item-quantity">
                                            <button onClick={() => updateQuantity(item.cartId, -1)}>−</button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.cartId, 1)}>+</button>
                                        </div>
                                        <div className="item-total">
                                            <p className="total-price">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                                            <button className="cart-remove-btn" onClick={() => removeItem(item.cartId)}>Remove</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Order Summary */}
                    {cartItems.length > 0 && (
                        <div className="order-summary">
                            <h3>Order Summary</h3>
                            <div className="summary-row">
                                <span>Subtotal <small>(incl. GST)</small></span>
                                <span>₹{subtotal.toLocaleString('en-IN')}</span>
                            </div>
                            <div className="summary-row">
                                <span>Shipping</span>
                                <span>{shipping === 0 ? 'FREE' : `₹${shipping.toLocaleString('en-IN')}`}</span>
                            </div>

                            {/* Coupon Slot */}
                            <div className="cart-coupon-slot">
                                {!appliedCoupon ? (
                                    <div className="coupon-input-group">
                                        <input
                                            type="text"
                                            placeholder="Coupon Code"
                                            value={couponCode}
                                            onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                                        />
                                        <button 
                                            onClick={handleApplyCoupon}
                                            disabled={couponLoading}
                                        >
                                            {couponLoading ? '...' : 'Apply'}
                                        </button>
                                    </div>
                                ) : (
                                    <div className="applied-coupon-mini">
                                        <div className="coupon-info">
                                            <span className="code">{appliedCoupon.coupon.code}</span>
                                            <span className="discount">-₹{appliedCoupon.discountAmount.toLocaleString('en-IN')}</span>
                                        </div>
                                        <button className="remove-btn" onClick={removeCouponFromCart}>×</button>
                                    </div>
                                )}
                                {couponError && <p className="coupon-error">{couponError}</p>}
                            </div>

                            <div className="summary-divider"></div>
                            <div className="summary-row total-row">
                                <span>Total</span>
                                <span>₹{total.toLocaleString('en-IN')}</span>
                            </div>
                            <a href="/checkout" className="btn btn-primary btn-lg checkout-btn">
                                Proceed to Checkout
                            </a>
                            <a href="/products" className="btn btn-outline continue-shopping">
                                Continue Shopping
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CartPage;
