import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { Sparkles, Hexagon } from 'lucide-react';

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <motion.button
            onClick={toggleTheme}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
                position: 'fixed',
                top: '20px',
                right: '30px',
                zIndex: 1000,
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                border: '1px solid var(--glass-border)',
                borderRadius: '30px',
                padding: '0.6rem 1.2rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.8rem',
                color: 'var(--text-primary)',
                cursor: 'pointer',
                fontFamily: 'Outfit, sans-serif',
                fontWeight: 500,
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
                outline: 'none',
                transition: 'border-color 0.3s'
            }}
            onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--accent-cyan)'}
            onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--glass-border)'}
        >
            <motion.div
                animate={{ rotate: theme === 'quantum' ? 180 : 0 }}
                transition={{ duration: 0.5 }}
            >
                {theme === 'ethereal' ? <Sparkles size={18} color="var(--accent-cyan)" /> : <Hexagon size={18} color="var(--accent-cyan)" />}
            </motion.div>
            <span style={{ fontSize: '0.9rem', width: '90px', textAlign: 'left' }}>
                {theme === 'ethereal' ? 'Ethereal' : 'Quantum Gold'}
            </span>
        </motion.button>
    );
}
