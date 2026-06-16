import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Package, Clock, ShieldCheck, MapPin, Globe, Box, Info } from 'lucide-react';
import SEO from '../components/SEO';
import './ShippingInfoPage.css';

const ShippingInfoPage = () => {
    const shippingMethods = [
        {
            title: "Standard Delivery",
            time: "3-5 Business Days",
            cost: "Free on orders over ₹5,000",
            icon: <Truck color="#102C57" />
        },
        {
            title: "Express Shipping",
            time: "1-2 Business Days",
            cost: "₹199",
            icon: <Zap color="#102C57" />
        },
        {
            title: "Priority Handling",
            time: "Same Day Dispatch",
            cost: "₹499",
            icon: <Box color="#102C57" />
        }
    ];

    return (
        <div className="shipping-page">
            <SEO
                title="Shipping Information | MOBIO SMART HUB"
                description="Learn about our shipping methods, delivery timelines, and order tracking at MOBIO SMART HUB."
                url="/shipping-info"
            />

            <section className="shipping-hero">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="hero-content"
                    >
                        <span className="badge">Logistics Ecosystem</span>
                        <h1>Seamless Delivery from our <span className="gradient-text">Hub to your Home</span></h1>
                        <p className="hero-subtitle">
                            We pride ourselves on our reliable and fast shipping network, ensuring your new smartphone reaches you safely.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="shipping-methods">
                <div className="container">
                    <div className="methods-grid">
                        {shippingMethods.map((m, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                className="method-card"
                            >
                                <div className="method-icon">{m.icon}</div>
                                <h3>{m.title}</h3>
                                <p className="method-time">{m.time}</p>
                                <p className="method-cost">{m.cost}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="shipping-details">
                <div className="container">
                    <div className="details-layout">
                        <div className="details-text">
                            <h2>Detailed <span className="text-secondary">Information</span></h2>
                            
                            <div className="detail-item">
                                <div className="item-icon"><Package /></div>
                                <div className="item-body">
                                    <h3>Order Processing</h3>
                                    <p>Our systematic order processing takes 24 hours. We conduct a final quality check before dispatching any device.</p>
                                </div>
                            </div>

                            <div className="detail-item">
                                <div className="item-icon"><Global /></div>
                                <div className="item-body">
                                    <h3>Pan-India Coverage</h3>
                                    <p>We ship to over 25,000 pin codes across India, partnerning with premium courier services like BlueDart and Delhivery.</p>
                                </div>
                            </div>

                            <div className="detail-item">
                                <div className="item-icon"><ShieldCheck /></div>
                                <div className="item-body">
                                    <h3>Secure Packaging</h3>
                                    <p>Your smartphone is packed in multi-layered, tamper-evident packaging to ensure it survives any transit shocks.</p>
                                </div>
                            </div>
                        </div>

                        <div className="tracking-preview">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="tracking-card"
                            >
                                <div className="card-header">
                                    <h3>Real-time Tracking</h3>
                                    <Info size={16} />
                                </div>
                                <div className="card-body">
                                    <div className="progress-line"></div>
                                    <div className="tracking-step active">
                                        <div className="dot"></div>
                                        <span>Ordered</span>
                                    </div>
                                    <div className="tracking-step active">
                                        <div className="dot"></div>
                                        <span>Shipped</span>
                                    </div>
                                    <div className="tracking-step">
                                        <div className="dot"></div>
                                        <span>In Transit</span>
                                    </div>
                                    <div className="tracking-step">
                                        <div className="dot"></div>
                                        <span>Delivered</span>
                                    </div>
                                </div>
                                <p className="card-info">Track your order systematically through our dashboard.</p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="shipping-faq-mini">
                <div className="container">
                    <div className="faq-box">
                        <h3>Frequently Asked Questions</h3>
                        <div className="mini-faq-item">
                            <strong>Can I change my shipping address?</strong>
                            <p>You can change your address before the order is dispatched. Contact our support team immediately.</p>
                        </div>
                        <div className="mini-faq-item">
                            <strong>Is my shipment insured?</strong>
                            <p>Yes, all MOBIO shipments are fully insured against loss or damage during transit.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

const Zap = ({ size, color }) => (
  <svg width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke={color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
);

const Global = ({ size, color }) => (
  <svg width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke={color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
);

export default ShippingInfoPage;
