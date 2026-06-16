import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Globe, Layers, Layout, Server, Cpu, Smartphone, ShieldCheck, Zap } from 'lucide-react';
import SEO from '../components/SEO';
import './TechStackPage.css';

const TechStackPage = () => {
    const techGroups = [
        {
            category: "Frontend Architecture",
            description: "Built for speed, responsiveness, and immersive user experiences.",
            items: [
                { name: "React 18", icon: <Layout />, color: "#61DAFB", detail: "Component-based architecture for dynamic interfaces." },
                { name: "Framer Motion", icon: <Zap />, color: "#FF0055", detail: "Industry-leading animation library for smooth transitions." },
                { name: "CSS Modules", icon: <Layers />, color: "#264de4", detail: "Scoped styling with modern Vanilla CSS features." },
                { name: "Lucide Icons", icon: <Smartphone />, color: "#f87171", detail: "A beautiful, consistent icon set for clarity." }
            ]
        },
        {
            category: "Backend & Systems",
            description: "Secure, scalable, and high-performance server logic.",
            items: [
                { name: "Node.js", icon: <Server />, color: "#339933", detail: "Asynchronous event-driven JavaScript runtime." },
                { name: "Express.js", icon: <Code2 />, color: "#000000", detail: "Fast, unopinionated, minimalist web framework." },
                { name: "MongoDB", icon: <Database />, color: "#47A248", detail: "Flexible, document-oriented NoSQL database." },
                { name: "Socket.io", icon: <Globe />, color: "#010101", detail: "Real-time, bidirectional communication." }
            ]
        },
        {
            category: "Infrastructure & Security",
            description: "Ensuring data integrity and platform reliability.",
            items: [
                { name: "JWT Auth", icon: <ShieldCheck />, color: "#fbbf24", detail: "Secure stateless authentication flow." },
                { name: "Cloud Assets", icon: <Layers />, color: "#0ea5e9", detail: "Optimized delivery of high-resolution media." },
                { name: "REST APIs", icon: <Cpu />, color: "#ec4899", detail: "Predictable and robust data communication." }
            ]
        }
    ];

    return (
        <div className="tech-stack-page">
            <SEO
                title="Technology Stack | MOBIO SMART HUB"
                description="Explore the advanced technologies powering the MOBIO SMART HUB ecosystem."
                url="/tech-stack"
            />

            <section className="tech-hero">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="container"
                >
                    <span className="badge">Our Ecosystem</span>
                    <h1>The Tech Behind the <span className="gradient-text">Experience</span></h1>
                    <p className="hero-subtitle">
                        We leverage a state-of-the-art tech stack to deliver a seamless, secure, and lightning-fast smartphone shopping platform.
                    </p>
                </motion.div>
                <div className="mesh-gradient"></div>
            </section>

            <section className="tech-layers">
                <div className="container">
                    {techGroups.map((group, groupIndex) => (
                        <div key={groupIndex} className="tech-group">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="group-header"
                            >
                                <h2>{group.category}</h2>
                                <p>{group.description}</p>
                            </motion.div>

                            <div className="tech-grid">
                                {group.items.map((item, itemIndex) => (
                                    <motion.div
                                        key={itemIndex}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: itemIndex * 0.1 }}
                                        whileHover={{ y: -8, scale: 1.02 }}
                                        className="tech-card"
                                    >
                                        <div className="tech-icon" style={{ backgroundColor: `${item.color}15`, color: item.color }}>
                                            {item.icon}
                                        </div>
                                        <h3>{item.name}</h3>
                                        <p>{item.detail}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="tech-quote">
                <div className="container">
                    <motion.div
                        whileInView={{ opacity: 1, scale: 1 }}
                        initial={{ opacity: 0, scale: 0.95 }}
                        className="quote-box"
                    >
                        <Layers size={48} className="quote-icon" />
                        <blockquote>
                            "Great technology is invisible. It just works, allowing you to focus on what matters: finding your perfect device."
                        </blockquote>
                        <cite>— Engineering Team @ MOBIO</cite>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default TechStackPage;
