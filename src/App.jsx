import React, { useState, useEffect } from 'react';
import Background3D from './components/Background3D';
import Hero from './components/Hero';
import Expertise from './components/Expertise';
import Journey from './components/Journey';
import Showcase from './components/Showcase';
import Hackathons from './components/Hackathons';
import Sidebar from './components/Sidebar';
import Connect from './components/Connect';
import ThemeToggle from './components/ThemeToggle';
import { ThemeProvider } from './context/ThemeContext';

// Elegant Spring Cursor
function CustomCursor() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [followerPos, setFollowerPos] = useState({ x: 0, y: 0 });
  const [isClicking, setIsClicking] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  // Spring physics loop for the trailing cursor
  useEffect(() => {
    let animationFrameId;

    const render = () => {
      setFollowerPos((prev) => {
        // Simple spring math: target - current * friction
        const dx = mousePos.x - prev.x;
        const dy = mousePos.y - prev.y;
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15
        };
      });
      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [mousePos]);

  return (
    <>
      <div style={{
        position: 'fixed',
        top: mousePos.y,
        left: mousePos.x,
        width: '8px',
        height: '8px',
        backgroundColor: 'var(--accent-cyan)',
        borderRadius: '50%',
        pointerEvents: 'none',
        transform: 'translate(-50%, -50%)',
        zIndex: 10001,
        transition: 'transform 0.1s ease',
        boxShadow: '0 0 10px var(--accent-cyan)'
      }} />
      <div style={{
        position: 'fixed',
        top: followerPos.y,
        left: followerPos.x,
        width: '40px',
        height: '40px',
        border: '1px solid rgba(255, 255, 255, 0.4)',
        borderRadius: '50%',
        pointerEvents: 'none',
        transform: `translate(-50%, -50%) scale(${isClicking ? 0.5 : 1})`,
        transition: 'transform 0.1s ease, background-color 0.3s ease',
        zIndex: 10000,
        backgroundColor: isClicking ? 'rgba(0, 240, 255, 0.1)' : 'transparent',
      }} />
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <div className="app-container">
        <CustomCursor />
        <ThemeToggle />

        {/* Persistent 3D Background */}
        <Background3D />

        {/* Floating Sidebar Navigation */}
        <Sidebar />

        {/* Main Content Area */}
        <main className="main-content" style={{ position: 'relative', zIndex: 10, paddingLeft: '80px', paddingBottom: '4rem' }}>
          <Hero />
          <Expertise />
          <Journey />
          <Showcase />
          <Hackathons />
          <Connect />
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
