import React, { createContext, useContext, useState, useEffect } from 'react';
import { getPublicCoupons } from '../api/couponApi';

const CartContext = createContext();

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        // Load cart from localStorage on initial render
        const savedCart = localStorage.getItem('MOBIO SMART HUB-cart');
        if (!savedCart) return [];
        // Migrate old items that might not have cartId
        const parsed = JSON.parse(savedCart);
        return parsed.map(item => ({
            ...item,
            cartId: item.cartId || item._id || item.id,
        }));
    });

    const [appliedCoupon, setAppliedCoupon] = useState(() => {
        const savedCoupon = localStorage.getItem('MOBIO SMART HUB-coupon');
        return savedCoupon ? JSON.parse(savedCoupon) : null;
    });

    const [publicCoupons, setPublicCoupons] = useState([]);

    // Fetch public coupons on mount
    useEffect(() => {
        const fetchCoupons = async () => {
            try {
                const data = await getPublicCoupons();
                setPublicCoupons(data);
            } catch (error) {
                console.error("Error fetching global coupons:", error);
            }
        };
        fetchCoupons();
    }, []);

    // Save cart and coupon to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem('MOBIO SMART HUB-cart', JSON.stringify(cartItems));
    }, [cartItems]);

    useEffect(() => {
        if (appliedCoupon) {
            localStorage.setItem('MOBIO SMART HUB-coupon', JSON.stringify(appliedCoupon));
        } else {
            localStorage.removeItem('MOBIO SMART HUB-coupon');
        }
    }, [appliedCoupon]);

    const addToCart = (product) => {
        // Normalize ID: MongoDB uses _id, local data may use id
        const cartId = product._id || product.id;

        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.cartId === cartId);

            if (existingItem) {
                // If item already exists, increase quantity
                return prevItems.map(item =>
                    item.cartId === cartId
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                // Add new item with quantity 1 and a stable cartId
                return [...prevItems, { ...product, cartId, quantity: 1 }];
            }
        });
    };

    const removeFromCart = (cartId) => {
        setCartItems(prevItems => prevItems.filter(item => item.cartId !== cartId));
    };

    const updateQuantity = (cartId, change) => {
        setCartItems(prevItems =>
            prevItems.map(item =>
                item.cartId === cartId
                    ? { ...item, quantity: Math.max(1, Math.min(10, item.quantity + change)) }
                    : item
            )
        );
    };

    const clearCart = () => {
        setCartItems([]);
        setAppliedCoupon(null);
    };

    const applyCouponToCart = (coupon) => {
        setAppliedCoupon(coupon);
    };

    const removeCouponFromCart = () => {
        setAppliedCoupon(null);
    };

    const getCartTotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const getCartCount = () => {
        return cartItems.reduce((count, item) => count + item.quantity, 0);
    };

    const value = {
        cartItems,
        appliedCoupon,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
        applyCouponToCart,
        removeCouponFromCart,
        publicCoupons
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};

export default CartContext;
