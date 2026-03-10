import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const skillsData = [
    {
        category: 'Artificial Intelligence',
        description: 'Building sentient architectures & complex reasoning engines.',
        items: ['Agentic Workflows', 'RAG Architectures', 'Prompt Engineering', 'Reinforcement Learning', 'AI Reasoning Engines']
    },
    {
        category: 'Machine Learning',
        description: 'Building robust, highly optimized predictive modeling pipelines.',
        items: ['Scikit-learn', 'XGBoost & LightGBM', 'Support Vector Machines', 'Model Evaluation & Cross-Validation', 'Model Serving (FastAPI)']
    },
    {
        category: 'Deep Learning',
        description: 'Designing deep neural networks and attention-based architectures.',
        items: ['PyTorch', 'TensorFlow & Keras', 'Transformers (LLMs)', 'CNNs & RNNs', 'Computer Vision & NLP']
    },
    {
        category: 'Data Science & Analytics',
        description: 'Deriving statistical insights and exploratory data analysis.',
        items: ['Pandas & NumPy', 'Exploratory Data Analysis (EDA)', 'Linear & Logistic Regression', 'Statistical Modeling', 'Data Visualization']
    },
    {
        category: 'Quantitative Finance',
        description: 'Alpha generation & high-frequency algorithmic modeling.',
        items: ['Stochastic Calculus', 'Options Trading', 'Alpha Models', 'Behavioral Finance']
    },
    {
        category: 'AI Tools & Softwares',
        description: 'Leveraging state-of-the-art agentic workflows and AI pair programmers.',
        items: ['Antigravity', 'Cursor & Claude Code', 'ChatGPT & Gemini', 'Grok', 'GitHub Copilot']
    }
];

function TiltCard({ title, description, items }) {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        x.set(mouseX / width - 0.5);
        y.set(mouseY / height - 0.5);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
            }}
            className="glass-card"
        >
            <motion.div style={{ transform: 'translateZ(30px)', transformStyle: 'preserve-3d' }}>
                <h3 style={{
                    fontSize: '1.4rem',
                    marginBottom: '0.5rem',
                    color: 'var(--text-primary)',
                    fontWeight: 600
                }}>
                    {title}
                </h3>
                <p style={{
                    color: 'var(--accent-cyan)',
                    fontSize: '0.9rem',
                    marginBottom: '1.5rem',
                    opacity: 0.9,
                    lineHeight: 1.4
                }}>
                    {description}
                </p>

                <ul style={{ listStyleType: 'none', padding: 0 }}>
                    {items.map((item, idx) => (
                        <motion.li
                            key={idx}
                            style={{
                                marginBottom: '0.6rem',
                                display: 'flex',
                                alignItems: 'center',
                                color: 'var(--text-secondary)',
                                fontSize: '0.95rem',
                                transform: `translateZ(${idx * 4 + 10}px)`,
                            }}
                        >
                            <div style={{
                                width: '6px',
                                height: '6px',
                                borderRadius: '50%',
                                backgroundColor: 'var(--accent-pink)',
                                marginRight: '12px',
                                boxShadow: '0 0 8px var(--accent-pink)'
                            }} />
                            {item}
                        </motion.li>
                    ))}
                </ul>
            </motion.div>
        </motion.div>
    );
}

export default function Expertise() {
    return (
        <section id="expertise" style={{ padding: '6rem 2rem', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', zIndex: 10 }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>
                    Domains of <span className="gradient-text">Expertise</span>
                </h2>
                <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '4rem', fontSize: '1.1rem' }}>
                    Bridging the gap between specialized research and scaled engineering.
                </p>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '2.5rem',
                    perspective: '1500px'
                }}>
                    {skillsData.map((skill, index) => (
                        <TiltCard
                            key={index}
                            title={skill.category}
                            description={skill.description}
                            items={skill.items}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
