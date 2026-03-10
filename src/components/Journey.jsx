import React from 'react';
import { motion } from 'framer-motion';

const journeys = [
    {
        role: 'Risk Analyst Intern',
        company: 'Multi Commodity Exchange of India Ltd.',
        period: 'May 2025 - Jun 2025',
        description: 'Developed risk models for commodities via VaR-based margining. Simulated 100,000 scenarios using Monte Carlo Stressed VaR with zero breaches, and optimized Filtered Historical Simulation on gold futures.'
    },
    {
        role: 'Governor & Quant Researcher',
        company: 'Quant Club, IIT Kharagpur',
        period: 'May 2023 - Present',
        description: 'Oversaw operations, managed 5000+ member events, and developed machine learning-based quantitative alphas.'
    },
    {
        role: 'Machine Learning Research Intern',
        company: 'IIT Kharagpur',
        period: 'May 2024 - Jul 2024',
        description: 'Detected potential malware attacks by clustering network traffic. Developed an LSTM autoencoder for sequential data compression into an 8D latent space, achieving a 0.71 silhouette score via DBSCAN.'
    },
    {
        role: 'Automation Freelancer',
        company: 'SigNoz(YC W21)',
        period: 'May 2024 - Jun 2024',
        description: 'Automated blog uploading process using Streamlit and regex processing, saving around $25,000 yearly and 40+ engineering hours monthly.'
    },
    {
        role: 'Quantitative Research Consultant',
        company: 'WorldQuant',
        period: 'Nov 2023 - Feb 2024',
        description: 'Constructed 10+ high-performing equity market alphas generating Sharpe Ratios > 1.6, winning the Consultant competition.'
    },
    {
        role: 'Co-Founder',
        company: 'Facto Store',
        period: 'Dec 2022 - Feb 2023',
        description: 'Founded and scaled a successful campus apparel brand in my freshman year, delivering high margins and customer satisfaction.'
    }
];

export default function Journey() {
    return (
        <section id="journey" style={{ padding: '6rem 2rem', minHeight: '80vh' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ fontSize: '2.5rem', marginBottom: '4rem', textAlign: 'center' }}
                >
                    <span className="gradient-text">Experience</span>
                </motion.h2>

                <div style={{ position: 'relative' }}>
                    {/* Central Line */}
                    <div style={{
                        position: 'absolute',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        top: 0,
                        bottom: 0,
                        width: '2px',
                        background: 'linear-gradient(to bottom, var(--accent-indigo), var(--accent-pink))',
                        opacity: 0.3
                    }} />

                    {journeys.map((item, idx) => {
                        const isEven = idx % 2 === 0;
                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                                style={{
                                    display: 'flex',
                                    justifyContent: isEven ? 'flex-start' : 'flex-end',
                                    position: 'relative',
                                    marginBottom: '3rem',
                                    width: '100%'
                                }}
                            >
                                {/* Timeline node */}
                                <div style={{
                                    position: 'absolute',
                                    left: '50%',
                                    top: '24px',
                                    transform: 'translate(-50%, -50%)',
                                    width: '16px',
                                    height: '16px',
                                    borderRadius: '50%',
                                    background: 'var(--bg-deep)',
                                    border: '3px solid var(--accent-cyan)',
                                    boxShadow: '0 0 15px var(--accent-cyan)',
                                    zIndex: 2
                                }} />

                                {/* Card Container */}
                                <div style={{ width: '45%' }}>
                                    <div className="glass-card" style={{ padding: '1.8rem' }}>
                                        <span style={{
                                            color: 'var(--accent-pink)',
                                            fontSize: '0.9rem',
                                            fontWeight: 600,
                                            letterSpacing: '1px',
                                            display: 'block',
                                            marginBottom: '0.5rem'
                                        }}>
                                            {item.period}
                                        </span>
                                        <h3 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                                            {item.role}
                                        </h3>
                                        <h4 style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', fontWeight: 400, marginBottom: '1rem' }}>
                                            @ {item.company}
                                        </h4>
                                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.95rem' }}>
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
