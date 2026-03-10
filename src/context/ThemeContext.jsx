import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState('ethereal'); // 'ethereal' or 'quantum'

    const toggleTheme = () => {
        setTheme(prev => prev === 'ethereal' ? 'quantum' : 'ethereal');
    };

    useEffect(() => {
        // Update global CSS variables based on theme
        if (theme === 'quantum') {
            document.body.classList.add('theme-quantum');
            document.body.classList.remove('theme-ethereal');
        } else {
            document.body.classList.add('theme-ethereal');
            document.body.classList.remove('theme-quantum');
        }
    }, [theme]);

    // Expose colors for 3D components to animate/lerp between
    const themeColors = theme === 'ethereal'
        ? {
            bg: '#07071A',
            accent1: '#4A00E0',
            accent2: '#00F0FF',
            accent3: '#FF007F'
        }
        : {
            bg: '#0a0a09', // Deep dark grey/gold
            accent1: '#D4AF37', // Gold
            accent2: '#F3E5AB', // Vanilla
            accent3: '#B8860B'  // Dark Goldenrod
        };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, themeColors }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}
