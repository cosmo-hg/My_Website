import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const projects = [
    {
        title: 'Production AI Engineer simulation game',
        description: 'Comprehensive simulation of decision-making processes for a real-life AI/ML engineer, incorporating production metrics and trade-offs.',
        metrics: ['Simulation', 'System Design'],
        tags: ['AI Engineering', 'Game Logic', 'Production AI'],
        link: 'https://ai-simulator-ashen.vercel.app/'
    },
    {
        title: 'Trading Agent (RL & Human Feedback)',
        description: 'Advanced Reinforcement Learning agent optimized for trading decisions, incorporating human-in-the-loop feedback for strategy refinement.',
        metrics: ['Active Learning', 'RLHF'],
        tags: ['RL', 'Quant Trading', 'Human Feedback'],
        isFlip: true,
        backContent: 'Project currently in training process and soon will be available.'
    },
    {
        title: 'AI Data Analyst',
        description: 'AI-powered drag-and-drop application enabling natural language queries on custom CSV/Excel files. Features a multi-chain LangChain orchestrator with intent classification and SQL synthesis.',
        metrics: ['SQLite Guardrails', 'LangChain'],
        tags: ['NL2SQL', 'Gemini API', 'Orchestration'],
        link: 'https://github.com/cosmo-hg/AI-Data-Analyst'
    },
    {
        title: 'Transformer from scratch',
        description: 'Designed and trained a Transformer architecture in PyTorch for Hindi-English neural machine translation. Implemented 6 encoder-decoder layers and 8 attention heads.',
        metrics: ['98% NMT Accuracy', 'CUDA Accel'],
        tags: ['PyTorch', 'NLP', 'Deep Learning'],
        link: 'https://github.com/cosmo-hg/Transformer_from_scratch'
    },
    {
        title: 'Stocks classification using DTW and KNN',
        description: 'Classified lagged patterns in stock price time series using Dynamic Time Warping (DTW) and hierarchical clustering on 60+ quarterly series.',
        metrics: ['3 Market Clusters', 'kNN Validated'],
        tags: ['Time Series', 'DTW', 'Clustering'],
        link: 'https://medium.com/@quantclubiitkgp/time-series-classification-using-dynamic-time-warping-k-nearest-neighbour-e683896e0861'
    },
    {
        title: 'Churn Rate prediction',
        description: 'End-to-end churn prediction system achieving 0.84 ROC-AUC. Includes SHAP-based driver attribution and counterfactual LLM-customer interventions.',
        metrics: ['0.84 ROC-AUC', 'SHAP Explainability'],
        tags: ['XAI', 'Customer Analytics', 'ML Pipelines'],
        link: 'https://github.com/cosmo-hg/Churn-predictability-framework'
    }
];

function ProjectCard({ project, idx }) {
    const [isFlipped, setIsFlipped] = React.useState(false);

    const handleClick = () => {
        if (project.isFlip) {
            setIsFlipped(!isFlipped);
        } else if (project.link && project.link.startsWith('http')) {
            window.open(project.link, '_blank', 'noopener,noreferrer');
        } else if (project.link) {
            window.location.hash = project.link;
        }
    };

    return (
        <div style={{ perspective: '1000px', height: '100%' }}>
            <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
                style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    transformStyle: 'preserve-3d',
                }}
            >
                {/* Front Side */}
                <motion.div
                    onClick={handleClick}
                    className="glass-card"
                    style={{
                        position: 'relative',
                        backfaceVisibility: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        height: '100%',
                        padding: '2rem',
                        cursor: 'pointer',
                        zIndex: isFlipped ? 0 : 1
                    }}
                >
                    <div style={{
                        position: 'absolute',
                        top: '-40px',
                        right: '-40px',
                        width: '120px',
                        height: '120px',
                        background: idx % 2 === 0 ? 'rgba(0, 240, 255, 0.15)' : 'rgba(255, 0, 127, 0.15)',
                        filter: 'blur(30px)',
                        borderRadius: '50%',
                        zIndex: 0
                    }} />

                    <div style={{ zIndex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                                {project.title}
                            </h3>
                            <div style={{ color: 'var(--text-secondary)' }}>
                                <ArrowUpRight size={24} />
                            </div>
                        </div>

                        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.6', fontSize: '1rem' }}>
                            {project.description}
                        </p>

                        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                            {project.metrics.map((metric, i) => (
                                <span key={i} style={{
                                    fontSize: '0.85rem',
                                    padding: '0.3rem 0.8rem',
                                    background: 'rgba(255,255,255,0.05)',
                                    color: 'var(--accent-cyan)',
                                    borderRadius: '20px',
                                    fontWeight: 500,
                                    border: '1px solid rgba(0, 240, 255, 0.2)'
                                }}>
                                    {metric}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', zIndex: 1, paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                        {project.tags.map((tag, i) => (
                            <span key={i} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                                {tag}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* Back Side */}
                <motion.div
                    onClick={handleClick}
                    className="glass-card"
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        textAlign: 'center',
                        padding: '2rem',
                        cursor: 'pointer',
                        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
                        zIndex: isFlipped ? 1 : 0
                    }}
                >
                    <div style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        background: 'radial-gradient(circle at center, rgba(0, 240, 255, 0.1), transparent 70%)',
                        filter: 'blur(40px)',
                        zIndex: 0
                    }} />
                    <div style={{ zIndex: 1 }}>
                        <h3 style={{ fontSize: '1.4rem', color: 'var(--accent-cyan)', marginBottom: '1.5rem', fontWeight: 600 }}>
                            Status Update
                        </h3>
                        <p style={{ color: 'var(--text-primary)', fontSize: '1.1rem', lineHeight: '1.6', maxWidth: '80%' }}>
                            {project.backContent}
                        </p>
                        <motion.div
                            animate={{ opacity: [0.4, 1, 0.4] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            style={{ marginTop: '2rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}
                        >
                            Click to flip back
                        </motion.div>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
}

export default function Showcase() {
    return (
        <section id="showcase" style={{ padding: '6rem 2rem', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '4rem', textAlign: 'center' }}>
                    Key <span className="gradient-text">Projects</span>
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '2.5rem',
                }}>
                    {projects.map((project, idx) => (
                        <ProjectCard key={idx} project={project} idx={idx} />
                    ))}
                </div>
            </div>
        </section>
    );
}
