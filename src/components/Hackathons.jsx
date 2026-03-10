import React from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';

const hackathons = [
    {
        title: 'Inter IIT Tech Meet 13.0',
        role: 'Winner',
        period: 'Oct 2024 - Dec 2024',
        description: 'Developed algorithmic trading strategies boosting ROI by 25% with rigorous risk management, achieving a 5.31 Sharpe ratio.',
        tags: ['Algorithmic Trading', 'Quantitative Research', 'Risk Management', 'Biquad LPF']
    },
    {
        title: 'BuildX by Spike AI',
        role: 'National Finalist',
        period: 'One-Day Build',
        description: 'Designed a schema-inferred GA4 analytics agent and a FastAPI multi-agent orchestrator. Integrated live SEO ingestion for real-time Pandas filtering and LLM synthesis.',
        tags: ['FastAPI', 'Multi-Agent', 'GA4 Analytics', 'Pandas'],
        link: 'https://github.com/cosmo-hg/BuildX-Hackathon'
    },
    {
        title: 'Data Quest',
        role: 'Winner',
        period: 'Competition Phase',
        description: 'Achieved 98.37% accuracy for planetary habitability prediction using SMOTE for balancing and an ensemble of 6 tuned XGBoost binary models.',
        tags: ['XGBoost', 'SMOTE', 'Feature Engineering', 'Habitability Prediction']
    }
];

export default function Hackathons() {
    const handleHackathonClick = (hackathon) => {
        if (hackathon.link) {
            window.open(hackathon.link, '_blank', 'noopener,noreferrer');
        }
    };
    return (
        <section id="hackathons" style={{ padding: '6rem 2rem', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '4rem', textAlign: 'center' }}>
                    Key <span className="gradient-text">Hackathons</span>
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '2.5rem',
                }}>
                    {hackathons.map((hackathon, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -8 }}
                            onClick={() => handleHackathonClick(hackathon)}
                            className="glass-card"
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                height: '100%',
                                position: 'relative',
                                overflow: 'hidden',
                                padding: '2rem',
                                cursor: hackathon.link ? 'pointer' : 'default'
                            }}
                        >
                            {/* Subtle ambient light inside card */}
                            <div style={{
                                position: 'absolute',
                                top: '-40px',
                                right: '-40px',
                                width: '120px',
                                height: '120px',
                                background: 'rgba(212, 175, 55, 0.15)', // Golden ambient light
                                filter: 'blur(30px)',
                                borderRadius: '50%',
                                zIndex: 0
                            }} />

                            <div style={{ zIndex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                                    <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                                        {hackathon.title}
                                    </h3>
                                    <Trophy size={28} color="var(--accent-cyan)" strokeWidth={1.5} />
                                </div>

                                <h4 style={{ fontSize: '1.1rem', color: 'var(--accent-pink)', fontWeight: 500, marginBottom: '0.5rem' }}>
                                    {hackathon.role}
                                </h4>
                                <span style={{
                                    color: 'var(--text-secondary)',
                                    fontSize: '0.9rem',
                                    letterSpacing: '1px',
                                    display: 'block',
                                    marginBottom: '1rem'
                                }}>
                                    {hackathon.period}
                                </span>

                                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.6', fontSize: '1rem' }}>
                                    {hackathon.description}
                                </p>
                            </div>

                            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', zIndex: 1, paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                                {hackathon.tags.map((tag, i) => (
                                    <span key={i} style={{
                                        fontSize: '0.85rem',
                                        background: 'rgba(255,255,255,0.03)',
                                        padding: '0.3rem 0.8rem',
                                        borderRadius: '12px',
                                        color: 'var(--text-secondary)',
                                        fontWeight: 500
                                    }}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
