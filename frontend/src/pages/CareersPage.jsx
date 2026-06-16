import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, Clock, Users, Coffee, Heart, Star, Send } from 'lucide-react';
import SEO from '../components/SEO';
import './CareersPage.css';

const CareersPage = () => {
    const values = [
        { icon: <Heart />, title: "People First", description: "Our team is our greatest asset. We invest in growth, health, and happiness." },
        { icon: <Star />, title: "Excellence", description: "We don't just build features; we craft experiences that set new standards." },
        { icon: <Users />, title: "Collaboration", description: "Innovation happens when diverse minds work together without egos." }
    ];

    const jobs = [
        { title: "Frontend Engineer", location: "Remote / Surat", type: "Full-time", dept: "Engineering" },
        { title: "Product Designer", location: "Remote", type: "Full-time", dept: "Design" },
        { title: "AI Research Scientist", location: "Surat", type: "Full-time", dept: "AI & Data" },
        { title: "Customer Success Manager", location: "Remote", type: "Full-time", dept: "Operations" }
    ];

    return (
        <div className="careers-page">
            <SEO
                title="Careers | MOBIO SMART HUB"
                description="Join the team at MOBIO SMART HUB and help us shape the future of mobile commerce."
                url="/careers"
            />

            <section className="careers-hero">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="container"
                >
                    <span className="badge">Join the Revolution</span>
                    <h1>Build the Future of <span className="gradient-text">Connected Commerce</span></h1>
                    <p className="hero-subtitle">
                        We're looking for passionate thinkers, builders, and dreamers to join our mission of redefining how the world buys technology.
                    </p>
                    <div className="hero-btns">
                        <button className="btn-primary" onClick={() => document.getElementById('open-positions').scrollIntoView({ behavior: 'smooth' })}>
                            View Open Positions
                        </button>
                    </div>
                </motion.div>
            </section>

            <section className="culture-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Life at <span className="text-secondary">MOBIO</span></h2>
                        <p>More than just a job – it's a movement.</p>
                    </div>

                    <div className="values-grid">
                        {values.map((v, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="value-card"
                            >
                                <div className="value-icon">{v.icon}</div>
                                <h3>{v.title}</h3>
                                <p>{v.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="perks-section">
                <div className="container">
                    <div className="perks-layout">
                        <div className="perks-text">
                            <span className="section-label">Perks & Benefits</span>
                            <h2>We take care of <span className="gradient-text">our own.</span></h2>
                            <ul className="perks-list">
                                <li><Coffee /> Premium Workstations & Tech Stipends</li>
                                <li><Heart /> Comprehensive Health Insurance</li>
                                <li><Clock /> Flexible Working Hours & Unlimited PTO</li>
                                <li><Star /> Continuous Learning Budget</li>
                            </ul>
                        </div>
                        <div className="perks-image">
                            <img
                                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
                                alt="Team working"
                                className="main-img"
                            />
                            <div className="floating-card">
                                <Users />
                                <span>50+ Team Members</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="open-positions" className="jobs-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Open Positions</h2>
                        <p>Find your next challenge.</p>
                    </div>

                    <div className="jobs-list">
                        {jobs.map((job, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ scale: 1.01, backgroundColor: 'rgba(16, 44, 87, 0.02)' }}
                                className="job-item"
                            >
                                <div className="job-info">
                                    <h3>{job.title}</h3>
                                    <div className="job-meta">
                                        <span><MapPin size={16} /> {job.location}</span>
                                        <span><Briefcase size={16} /> {job.dept}</span>
                                        <span><Clock size={16} /> {job.type}</span>
                                    </div>
                                </div>
                                <button className="apply-btn">
                                    Apply Now <Send size={16} />
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CareersPage;
