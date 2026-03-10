import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Network, Home, Compass, GitBranch, Layers, Send, Trophy, Github, Linkedin } from 'lucide-react';

export default function Sidebar() {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: 'Core', icon: <Home size={22} strokeWidth={1.5} />, href: '#hero' },
        { name: 'Expertise', icon: <Layers size={22} strokeWidth={1.5} />, href: '#expertise' },
        { name: 'Experience', icon: <Compass size={22} strokeWidth={1.5} />, href: '#journey' },
        { name: 'Projects', icon: <GitBranch size={22} strokeWidth={1.5} />, href: '#showcase' },
        { name: 'Hackathons', icon: <Trophy size={22} strokeWidth={1.5} />, href: '#hackathons' },
        { name: 'Connect', icon: <Send size={22} strokeWidth={1.5} />, href: '#connect' },
    ];

    return (
        <motion.nav
            initial={{ x: -100 }}
            animate={{ x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
            style={{
                position: 'fixed',
                left: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 50,
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <div style={{
                background: 'rgba(255, 255, 255, 0.02)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid var(--glass-border)',
                borderRadius: '24px',
                padding: '1.5rem 0.6rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '2rem',
                alignItems: 'flex-start',
                width: isOpen ? '160px' : '64px',
                overflow: 'hidden',
                transition: 'width 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
            }}>
                <div style={{ paddingLeft: '0.4rem', color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', gap: '1rem', transition: 'padding 0.3s' }}>
                    <Network size={26} strokeWidth={1.5} />
                    <AnimatePresence>
                        {isOpen && (
                            <motion.span
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                style={{ fontSize: '0.9rem', fontWeight: 600, letterSpacing: '1px' }}
                            >
                                NODE_01
                            </motion.span>
                        )}
                    </AnimatePresence>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%' }}>
                    {links.map((link, idx) => (
                        <a
                            key={idx}
                            href={link.href}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1.2rem',
                                color: 'var(--text-secondary)',
                                textDecoration: 'none',
                                padding: '0.8rem 0.5rem',
                                borderRadius: '12px',
                                width: '100%',
                                whiteSpace: 'nowrap',
                                transition: 'all 0.3s ease',
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                                e.currentTarget.style.color = 'var(--text-primary)';
                                e.currentTarget.style.transform = 'translateX(4px)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.background = 'transparent';
                                e.currentTarget.style.color = 'var(--text-secondary)';
                                e.currentTarget.style.transform = 'translateX(0)';
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'center', width: '28px' }}>
                                {link.icon}
                            </div>
                            <AnimatePresence>
                                {isOpen && (
                                    <motion.span
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        style={{ fontSize: '0.95rem', fontWeight: 500 }}
                                    >
                                        {link.name}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </a>
                    ))}
                </div>

                {/* Social Links */}
                <div style={{
                    marginTop: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                    width: '100%',
                    paddingTop: '2rem',
                    borderTop: '1px solid rgba(255, 255, 255, 0.05)'
                }}>
                    <a
                        href="https://linkedin.com/in/harsh-gupta-b14a5524a/"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1.2rem',
                            color: 'var(--text-secondary)',
                            textDecoration: 'none',
                            padding: '0.8rem 0.5rem',
                            borderRadius: '12px',
                            transition: 'all 0.3s ease',
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.color = 'var(--accent-cyan)';
                            e.currentTarget.style.transform = 'translateX(4px)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.color = 'var(--text-secondary)';
                            e.currentTarget.style.transform = 'translateX(0)';
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'center', width: '28px' }}>
                            <Linkedin size={20} strokeWidth={1.5} />
                        </div>
                        <AnimatePresence>
                            {isOpen && (
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    style={{ fontSize: '0.9rem', fontWeight: 500 }}
                                >
                                    LinkedIn
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </a>

                    <a
                        href="https://github.com/cosmo-hg"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1.2rem',
                            color: 'var(--text-secondary)',
                            textDecoration: 'none',
                            padding: '0.8rem 0.5rem',
                            borderRadius: '12px',
                            transition: 'all 0.3s ease',
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.color = 'var(--accent-pink)';
                            e.currentTarget.style.transform = 'translateX(4px)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.color = 'var(--text-secondary)';
                            e.currentTarget.style.transform = 'translateX(0)';
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'center', width: '28px' }}>
                            <Github size={20} strokeWidth={1.5} />
                        </div>
                        <AnimatePresence>
                            {isOpen && (
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    style={{ fontSize: '0.9rem', fontWeight: 500 }}
                                >
                                    GitHub
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </a>
                </div>
            </div>
        </motion.nav>
    );
}
