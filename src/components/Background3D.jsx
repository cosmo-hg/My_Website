import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Points, PointMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

// Calm, Ethereal Ambient Flow with Ripple Interaction
function FluidAbstractMesh({ color, ripples }) {
    const pointsRef = useRef();

    // Create a wavy undulating field of soft particles
    const positions = useMemo(() => {
        const particleCount = 2500;
        const positions = new Float32Array(particleCount * 3);

        let i = 0;
        for (let x = -25; x < 25; x += 1) {
            for (let z = -25; z < 25; z += 1) {
                if (i < particleCount * 3) {
                    positions[i] = x;
                    positions[i + 1] = 0;
                    positions[i + 2] = z;
                    i += 3;
                }
            }
        }
        return positions;
    }, []);

    useFrame((state) => {
        const time = state.clock.elapsedTime;
        if (pointsRef.current) {
            const positionsArray = pointsRef.current.geometry.attributes.position.array;
            let i = 0;
            for (let x = -25; x < 25; x += 1) {
                for (let z = -25; z < 25; z += 1) {
                    if (i < positionsArray.length) {
                        // Fluid wave math
                        let y = Math.sin((x + time * 0.5) * 0.3) * 1.5 +
                            Math.cos((z + time * 0.3) * 0.4) * 1.5;

                        // Add ripples with balanced height reaction
                        ripples.forEach(ripple => {
                            const dx = x - ripple.x;
                            const dz = z - ripple.z;
                            const dist = Math.sqrt(dx * dx + dz * dz);
                            const age = time - ripple.startTime;

                            if (age > 0 && age < 3.5) {
                                const rippleRadius = age * 10;
                                const rippleWidth = 3;
                                const distToRipple = Math.abs(dist - rippleRadius);

                                if (distToRipple < rippleWidth) {
                                    const falloff = 1 - distToRipple / rippleWidth;
                                    const ageFactor = 1 - age / 3.5;
                                    const wave = Math.sin((dist - rippleRadius) * (Math.PI / rippleWidth));

                                    // Balanced Height - subtle but noticeable
                                    y += wave * falloff * ageFactor * 2.8;
                                }
                            }
                        });

                        positionsArray[i + 1] = y;
                        i += 3;
                    }
                }
            }
            pointsRef.current.geometry.attributes.position.needsUpdate = true;
            pointsRef.current.rotation.y = time * -0.012;
        }
    });

    return (
        <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false} rotation={[Math.PI / 4, 0, 0]}>
            <PointMaterial
                transparent
                color={color}
                size={0.08} // Balanced size for visibility vs legibility
                sizeAttenuation={true}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                opacity={0.45} // Balanced opacity
            />
        </Points>
    );
}

function RippleManager({ themeColors }) {
    const [ripples, setRipples] = useState([]);
    const { camera, raycaster, mouse, clock } = useThree();

    useFrame((state) => {
        const time = state.clock.elapsedTime;
        if (ripples.length > 0 && time - ripples[0].startTime > 4) {
            setRipples(prev => prev.filter(r => time - r.startTime < 4));
        }
    });

    useEffect(() => {
        const handleGlobalClick = (e) => {
            const isInteractive = e.target.closest('button, a, input, textarea, .elegant-btn, .glass-card');
            if (isInteractive) return;

            const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
            const target = new THREE.Vector3();

            raycaster.setFromCamera(mouse, camera);
            raycaster.ray.intersectPlane(plane, target);

            setRipples(prev => [...prev.slice(-8), {
                x: target.x,
                z: target.z,
                startTime: clock.elapsedTime,
                id: Math.random()
            }]);
        };

        window.addEventListener('mousedown', handleGlobalClick);
        return () => window.removeEventListener('mousedown', handleGlobalClick);
    }, [camera, raycaster, mouse, clock]);

    return (
        <group>
            <fog attach="fog" args={[themeColors.bg, 15, 60]} />
            <ambientLight intensity={0.25} />
            <Float speed={2} rotationIntensity={0} floatIntensity={1}>
                <FluidAbstractMesh color={themeColors.accent2} ripples={ripples} />
            </Float>
            <Sparkles count={250} scale={40} size={1} speed={0.2} opacity={0.4} color={themeColors.accent3} />
        </group>
    );
}

export default function Background3D() {
    const { theme, themeColors } = useTheme();

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 0,
            background: `radial-gradient(circle at 50% 120%, ${theme === 'ethereal' ? 'rgba(74, 0, 224, 0.35)' : 'rgba(139, 101, 8, 0.25)'} 0%, var(--bg-deep) 60%)`,
            transition: 'background 0.5s ease',
            pointerEvents: 'none'
        }}>
            <Canvas camera={{ position: [0, 8, 25], fov: 60 }}>
                <RippleManager themeColors={themeColors} />
            </Canvas>
        </div>
    );
}
