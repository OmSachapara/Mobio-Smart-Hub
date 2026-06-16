import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Gift, X, Tag, Clipboard, Check } from 'lucide-react';
import './OffersDrawer.css';

const OffersDrawer = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { publicCoupons } = useCart();
    const [copiedCode, setCopiedCode] = useState(null);

    const handleCopy = (code) => {
        navigator.clipboard.writeText(code);
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(null), 2000);
    };

    if (publicCoupons.length === 0) return null;

    return (
        <>
            {/* Floating Trigger Button */}
            <button 
                className={`offers-trigger-fab ${isOpen ? 'active' : ''}`} 
                onClick={() => setIsOpen(true)}
                title="View Available Offers"
            >
                <div className="fab-icon-wrapper">
                    <Gift size={24} />
                    <span className="fab-count">{publicCoupons.length}</span>
                </div>
            </button>

            {/* Backdrop */}
            {isOpen && <div className="offers-drawer-overlay" onClick={() => setIsOpen(false)} />}

            {/* Sidebar Drawer */}
            <div className={`offers-drawer-container ${isOpen ? 'open' : ''}`}>
                <div className="drawer-header">
                    <div className="header-title">
                        <Gift className="title-icon" />
                        <div>
                            <h3>Exclusive Offers</h3>
                            <p>Hand-picked deals just for you</p>
                        </div>
                    </div>
                    <button className="close-drawer-btn" onClick={() => setIsOpen(false)}>
                        <X size={20} />
                    </button>
                </div>

                <div className="drawer-content">
                    {publicCoupons.map((coupon) => (
                        <div key={coupon.code} className="drawer-offer-card">
                            <div className="offer-badge-row">
                                <span className="offer-discount-tag">
                                    {coupon.discountType === 'percentage' ? `${coupon.discountValue}% OFF` : `₹${coupon.discountValue} OFF`}
                                </span>
                                {coupon.minPurchase > 0 && (
                                    <span className="offer-min-spend">Min. Spend: ₹{coupon.minPurchase}</span>
                                )}
                            </div>
                            
                            <h4 className="offer-code-title">{coupon.code}</h4>
                            <p className="offer-description-text">{coupon.description}</p>
                            
                            <div className="applicable-tags">
                                {coupon.applicableBrands.length > 0 && (
                                    <div className="tag-group">
                                        <span className="tag-label">Brands:</span>
                                        {coupon.applicableBrands.map(b => <span key={b} className="mini-pill">{b}</span>)}
                                    </div>
                                )}
                                {coupon.applicableCategories.length > 0 && (
                                    <div className="tag-group">
                                        <span className="tag-label">Categories:</span>
                                        {coupon.applicableCategories.map(c => <span key={c} className="mini-pill">{c}</span>)}
                                    </div>
                                )}
                            </div>

                            <button 
                                className={`copy-offer-btn ${copiedCode === coupon.code ? 'copied' : ''}`}
                                onClick={() => handleCopy(coupon.code)}
                            >
                                {copiedCode === coupon.code ? (
                                    <><Check size={16} /> Copied!</>
                                ) : (
                                    <><Clipboard size={16} /> Copy Code</>
                                )}
                            </button>
                        </div>
                    ))}
                </div>

                <div className="drawer-footer">
                    <p>Tap a code to copy and apply at checkout!</p>
                </div>
            </div>
        </>
    );
};

export default OffersDrawer;
