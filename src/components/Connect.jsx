import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Copy, Check } from 'lucide-react';

export default function Connect() {
    const [copied, setCopied] = useState(false);
    const email = "harshgupta5439@gmail.com";

    const copyToClipboard = () => {
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section id="connect" style={{ padding: '6rem 2rem 4rem', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ maxWidth: '600px', margin: '0 auto', width: '100%' }}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}
                >
                    Initiate <span className="gradient-text">Contact</span>
                </motion.h2>
                <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.1rem' }}>
                    Open to anything new, let's connect.
                </p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    style={{ display: 'flex', justifyContent: 'center' }}
                >
                    <div
                        onClick={copyToClipboard}
                        className="glass-card"
                        style={{
                            padding: '2.5rem 4rem',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '1rem',
                            color: 'var(--text-primary)',
                            cursor: 'pointer',
                            position: 'relative',
                            transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(0, 240, 255, 0.1), rgba(255, 0, 127, 0.1))';
                            e.currentTarget.style.transform = 'translateY(-8px)';
                            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                            e.currentTarget.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.3)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.borderColor = 'var(--glass-border)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
                        <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', color: copied ? 'var(--accent-cyan)' : 'var(--text-secondary)' }}>
                            {copied ? <Check size={20} /> : <Copy size={20} />}
                        </div>

                        <span style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>Drop me a line at</span>
                        <span style={{
                            fontSize: '1.8rem',
                            fontWeight: 600,
                            color: 'var(--accent-cyan)',
                            letterSpacing: '0.5px'
                        }}>
                            {email}
                        </span>

                        <AnimatePresence>
                            {copied && (
                                <motion.span
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    style={{
                                        position: 'absolute',
                                        bottom: '-30px',
                                        color: 'var(--accent-cyan)',
                                        fontSize: '0.9rem',
                                        fontWeight: 500
                                    }}
                                >
                                    Copied!
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{
                        marginTop: '4rem',
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '2rem'
                    }}
                >
                    <a
                        href="https://linkedin.com/in/harsh-gupta-b14a5524a/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-card"
                        style={{
                            padding: '1rem 2rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.8rem',
                            color: 'var(--text-primary)',
                            textDecoration: 'none',
                            transition: 'all 0.3s ease',
                            cursor: 'pointer'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                            e.currentTarget.style.transform = 'translateY(-4px)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.transform = 'translateY(0)';
                        }}
                    >
                        <Linkedin size={20} color="var(--accent-cyan)" />
                        <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>LinkedIn</span>
                    </a>

                    <a
                        href="https://github.com/cosmo-hg"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-card"
                        style={{
                            padding: '1rem 2rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.8rem',
                            color: 'var(--text-primary)',
                            textDecoration: 'none',
                            transition: 'all 0.3s ease',
                            cursor: 'pointer'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                            e.currentTarget.style.transform = 'translateY(-4px)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.transform = 'translateY(0)';
                        }}
                    >
                        <Github size={20} color="var(--accent-pink)" />
                        <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>GitHub</span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
