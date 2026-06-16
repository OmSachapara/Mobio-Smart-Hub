import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, ShieldCheck, AlertCircle, CheckCircle2, FileText, HelpCircle, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import './ReturnPolicyPage.css';

const ReturnPolicyPage = () => {
    const policyPoints = [
        {
            title: "7-Day Return Window",
            description: "Changed your mind? Return any device within 7 days of delivery for a full refund or exchange.",
            icon: <RotateCcw />
        },
        {
            title: "Quality Assurance",
            description: "If you receive a defective or damaged product, we offer an immediate replacement at no cost.",
            icon: <ShieldCheck />
        },
        {
            title: "Full Transparency",
            description: "No hidden restocking fees or complicated forms. Our process is designed for your peace of mind.",
            icon: <CheckCircle2 />
        }
    ];

    return (
        <div className="policy-page">
            <SEO
                title="Return Policy | MOBIO SMART HUB"
                description="Our hassle-free return and refund policy ensures a risk-free shopping experience at MOBIO SMART HUB."
                url="/return-policy"
            />

            <section className="policy-hero">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <span className="badge">Risk-Free Experience</span>
                        <h1>Hassle-Free <span className="gradient-text">Returns</span></h1>
                        <p className="hero-subtitle">
                            We stand by the quality of our devices. If you're not 100% satisfied, we're here to help you make it right.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="policy-highlights">
                <div className="container">
                    <div className="highlights-grid">
                        {policyPoints.map((p, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="highlight-card"
                            >
                                <div className="card-icon">{p.icon}</div>
                                <h3>{p.title}</h3>
                                <p>{p.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="policy-details">
                <div className="container">
                    <div className="details-card">
                        <div className="details-header">
                            <FileText />
                            <h2>Detailed Terms & Conditions</h2>
                        </div>
                        
                        <div className="conditions-list">
                            <div className="condition-item">
                                <h3>1. Eli-gibility for Returns</h3>
                                <p>To be eligible for a return, your item must be in the same condition that you received it, unworn or unused, with tags, and in its original packaging. You'll also need the receipt or proof of purchase.</p>
                            </div>

                            <div className="condition-item">
                                <h3>2. Non-returnable Items</h3>
                                <p>Certain types of items cannot be returned, like customized products, software licenses (if activated), and refurbished items marked as "Final Sale". Please get in touch if you have questions or concerns about your specific item.</p>
                            </div>

                            <div className="condition-item">
                                <h3>3. The Refund Process</h3>
                                <p>Once we receive and inspect your return, we will notify you if the refund was approved. If approved, you’ll be automatically refunded on your original payment method within 10 business days. Please remember it can take some time for your bank or credit card company to process and post the refund too.</p>
                            </div>
                        </div>

                        <div className="disclaimer-box">
                            <AlertCircle />
                            <p><strong>Please note:</strong> Returns requested beyond the 7-day window will be handled under the manufacturer's warranty terms systematically.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="policy-cta">
                <div className="container">
                    <div className="cta-box">
                        <div className="cta-text">
                            <h3>Have more questions?</h3>
                            <p>Our support team is available 24/7 to guide you through the return process.</p>
                        </div>
                        <div className="cta-actions">
                            <button className="btn-secondary" onClick={() => window.location.href = '/contact'}>
                                Contact Support <ArrowRight size={18} />
                            </button>
                            <button className="btn-ghost" onClick={() => window.location.href = '/faqs'}>
                                Read FAQs <HelpCircle size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ReturnPolicyPage;
