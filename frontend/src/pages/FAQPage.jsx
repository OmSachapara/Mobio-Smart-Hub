import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, Plus, Minus, Search, MessageCircle, Phone, Mail } from 'lucide-react';
import SEO from '../components/SEO';
import './FAQPage.css';

const FAQPage = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeId, setActiveId] = useState(null);

    const faqs = [
        {
            category: "Orders & Shipping",
            questions: [
                {
                    id: 1,
                    q: "How long does shipping take?",
                    a: "Standard shipping takes 3-5 business days. Express options are available for 1-2 day delivery in select cities."
                },
                {
                    id: 2,
                    q: "Do you ship internationally?",
                    a: "Currently, MOBIO SMART HUB ships exclusively within India. We are planning to expand to other regions soon."
                },
                {
                    id: 3,
                    q: "How can I track my order?",
                    a: "Once shipped, you will receive a tracking ID via SMS and Email. You can also track your order in the 'My Orders' section of your profile."
                }
            ]
        },
        {
            category: "Products & Quality",
            questions: [
                {
                    id: 4,
                    q: "Are the phones original?",
                    a: "Yes, 100%. We source directly from official brand distributors. Every device comes with an official manufacturer warranty."
                },
                {
                    id: 5,
                    q: "What is the MOBIO Quality Check?",
                    a: "Our systematic 50-point quality check ensures every device is in perfect functional and aesthetic condition before it leaves our hub."
                }
            ]
        },
        {
            category: "Payments & Refunds",
            questions: [
                {
                    id: 6,
                    q: "What payment methods do you accept?",
                    a: "We accept all major Credit/Debit cards, UPI, Net Banking, and offer No-Cost EMI options through our partners."
                },
                {
                    id: 7,
                    q: "What is your return policy?",
                    a: "We offer a 7-day hassle-free return policy for all smartphones. Check our 'Return Policy' page for detailed terms."
                }
            ]
        }
    ];

    const toggleActive = (id) => {
        setActiveId(activeId === id ? null : id);
    };

    const filteredFaqs = faqs.map(cat => ({
        ...cat,
        questions: cat.questions.filter(q => 
            q.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
            q.a.toLowerCase().includes(searchQuery.toLowerCase())
        )
    })).filter(cat => cat.questions.length > 0);

    return (
        <div className="faq-page">
            <SEO
                title="FAQs | MOBIO SMART HUB"
                description="Find answers to commonly asked questions about orders, shipping, products, and more at MOBIO SMART HUB."
                url="/faqs"
            />

            <section className="faq-hero">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <span className="badge">Systematic Support</span>
                        <h1>How can we <span className="gradient-text">help you today?</span></h1>
                        
                        <div className="search-box">
                            <Search className="search-icon" />
                            <input 
                                type="text" 
                                placeholder="Search for questions (e.g. shipping, warranty...)"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            <section className="faq-content">
                <div className="container">
                    {filteredFaqs.length > 0 ? (
                        filteredFaqs.map((category, catIndex) => (
                            <div key={catIndex} className="faq-category">
                                <h2>{category.category}</h2>
                                <div className="questions-list">
                                    {category.questions.map((item) => (
                                        <div 
                                            key={item.id} 
                                            className={`faq-item ${activeId === item.id ? 'active' : ''}`}
                                        >
                                            <button className="faq-question" onClick={() => toggleActive(item.id)}>
                                                <span>{item.q}</span>
                                                {activeId === item.id ? <Minus size={18} /> : <Plus size={18} />}
                                            </button>
                                            <AnimatePresence>
                                                {activeId === item.id && (
                                                    <motion.div 
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        className="faq-answer"
                                                    >
                                                        <p>{item.a}</p>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="no-results">
                            <HelpCircle size={48} />
                            <h3>No matches found</h3>
                            <p>Try searching for something else or contact our support team.</p>
                        </div>
                    )}
                </div>
            </section>

            <section className="contact-support">
                <div className="container">
                    <div className="support-grid">
                        <div className="support-card">
                            <div className="icon"><Phone /></div>
                            <h3>Phone Support</h3>
                            <p>Call us at +91 6353808435</p>
                        </div>
                        <div className="support-card">
                            <div className="icon"><MessageCircle /></div>
                            <h3>Live Chat</h3>
                            <p>Chat with our AI assistant Cura</p>
                        </div>
                        <div className="support-card">
                            <div className="icon"><Mail /></div>
                            <h3>Email Us</h3>
                            <p>mobiosmarthub.1@gmail.com</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default FAQPage;
