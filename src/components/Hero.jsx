import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, Octahedron, Environment, Sparkles, OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

// Complex Refractive Glass Gem
function EtherealGem({ color1, color2 }) {
    const meshRef = useRef();

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * 0.15;
            meshRef.current.rotation.y += delta * 0.2;
        }
    });

    return (
        <group>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
                <mesh ref={meshRef} scale={1.8}>
                    <Octahedron args={[1, 0]}>
                        <MeshTransmissionMaterial
                            backside
                            backsideThickness={5}
                            thickness={2}
                            chromaticAberration={1.2}
                            anisotropy={1}
                            distortion={0.5}
                            distortionScale={0.5}
                            temporalDistortion={0.1}
                            color="#ffffff"
                            attenuationColor={color1}
                            attenuationDistance={1}
                            resolution={1024}
                            transmission={1}
                            roughness={0.1}
                        />
                    </Octahedron>
                </mesh>
            </Float>

            {/* Inner glowing core */}
            <mesh scale={0.5}>
                <sphereGeometry args={[1, 32, 32]} />
                <meshBasicMaterial color={color2} transparent opacity={0.8} />
            </mesh>
        </group>
    );
}

export default function Hero() {
    const { themeColors } = useTheme();

    return (
        <section id="hero" style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            padding: '2rem'
        }}>

            {/* 3D Glass Gem Container */}
            <div style={{ height: '400px', width: '400px', marginBottom: '1rem', position: 'relative', zIndex: 1 }}>
                <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
                    <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[10, 10, 5]} intensity={2} color={themeColors.accent2} />
                    <directionalLight position={[-10, -10, -5]} intensity={2} color={themeColors.accent3} />
                    <Environment preset="city" />
                    <EtherealGem color1={themeColors.accent1} color2={themeColors.accent2} />
                    <Sparkles count={100} scale={4} size={2} speed={0.4} opacity={0.5} color="#ffffff" />
                </Canvas>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                style={{ textAlign: 'center', maxWidth: '900px', width: '100%', position: 'relative', zIndex: 10 }}
            >
                <h1 style={{
                    fontSize: '3.5rem',
                    marginBottom: '1.5rem',
                    lineHeight: '1.2',
                    letterSpacing: '-0.03em'
                }}>
                    Hi, I'm <span className="gradient-text">Harsh Gupta</span>.
                </h1>

                <p style={{
                    fontSize: '1.4rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6,
                    fontWeight: 300,
                    maxWidth: '700px',
                    margin: '0 auto'
                }}>
                    I am fast learner who quickly figures things out, moves with speed and consistently turns ideas into results.
                </p>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                    style={{ marginTop: '3rem', display: 'flex', gap: '1.5rem', justifyContent: 'center' }}
                >
                    <a href="#expertise" className="elegant-btn" style={{ background: 'rgba(255, 255, 255, 0.1)', borderColor: 'rgba(255, 255, 255, 0.3)' }}>
                        Explore My Work
                    </a>
                    <a href="#connect" className="elegant-btn">
                        Connect
                    </a>
                </motion.div>
            </motion.div>
        </section>
    );
}
