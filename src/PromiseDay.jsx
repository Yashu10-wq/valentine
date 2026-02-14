import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sparkles, ContactShadows, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

// --- THE REALISTIC KNOT ---
function RealisticKnot() {
  const group = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Subtle breathing motion
    group.current.rotation.y = Math.sin(t * 0.1) * 0.05; 
  });

  // 1. LEFT STRAND (The Gold Promise)
  // Starts Left -> Goes UNDER -> Loops OVER -> Ends Right
  const goldCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-12, -2, 0),   // Start Far Left
      new THREE.Vector3(-4, 0, 0),     // Approach Center
      new THREE.Vector3(-1.5, 1, 0.5), // Loop UP
      new THREE.Vector3(0, -0.2, -0.5),// DIVE UNDER (Tight Weave)
      new THREE.Vector3(1.5, 1, 0.5),  // Loop UP again
      new THREE.Vector3(4, 0, 0),      // Exit Right
      new THREE.Vector3(12, -2, 0)     // End Far Right
    ]);
  }, []);

  // 2. RIGHT STRAND (The Silver Promise)
  // Starts Right -> Goes OVER -> Loops UNDER -> Ends Left
  const silverCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(12, 2, 0),     // Start Far Right
      new THREE.Vector3(4, 0, 0),      // Approach Center
      new THREE.Vector3(1.5, -1, 0.5), // Loop DOWN
      new THREE.Vector3(0, 0.2, -0.5), // GO OVER (Tight Weave)
      new THREE.Vector3(-1.5, -1, 0.5),// Loop DOWN again
      new THREE.Vector3(-4, 0, 0),     // Exit Left
      new THREE.Vector3(-12, 2, 0)     // End Far Left
    ]);
  }, []);

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.2}>
      <group ref={group} scale={1}>
        
        {/* GOLD WIRE */}
        <mesh>
          <tubeGeometry args={[goldCurve, 128, 0.25, 16, false]} />
          <meshStandardMaterial 
            color="#ffcc00" 
            metalness={1} 
            roughness={0.2} 
            emissive="#553300"
          />
        </mesh>

        {/* SILVER WIRE */}
        <mesh>
          <tubeGeometry args={[silverCurve, 128, 0.25, 16, false]} />
          <meshStandardMaterial 
            color="#e0e0e0" 
            metalness={1} 
            roughness={0.2} 
            emissive="#222222"
          />
        </mesh>

        {/* The "Bond" Particle in the center */}
        <mesh position={[0,0,0]}>
          <octahedronGeometry args={[0.3]} />
          <meshBasicMaterial color="white" />
          <pointLight distance={3} intensity={5} color="white" />
        </mesh>

      </group>
    </Float>
  );
}

// --- PARTICLES ---
function FloatingParticle({ position }) {
  return (
    <Float speed={2} rotationIntensity={2} floatIntensity={1}>
      <mesh position={position}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" />
      </mesh>
    </Float>
  );
}

export default function PromiseDay({ onBack }) {
  return (
    <div style={{ 
      width: '100%', 
      height: '100vh', 
      position: 'relative', 
      // Deep, Professional Midnight Gradient
      background: 'radial-gradient(circle at center, #1b263b 0%, #0d1b2a 60%, #000000 100%)' 
    }}>
      
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <fog attach="fog" args={['#0d1b2a', 5, 25]} />
        <Environment preset="city" intensity={0.5} />

        {/* Lights for Metallic Reflection */}
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 5, 5]} intensity={2} color="#ffcc00" />
        <pointLight position={[-10, -5, 5]} intensity={2} color="#ffffff" />
        <spotLight position={[0, 10, 0]} intensity={1} angle={0.5} penumbra={1} />

        <RealisticKnot />

        {[...Array(40)].map((_, i) => (
          <FloatingParticle 
            key={i} 
            position={[
              (Math.random() - 0.5) * 12, 
              (Math.random() - 0.5) * 6, 
              (Math.random() - 0.5) * 5
            ]} 
          />
        ))}

        <Sparkles count={150} scale={12} size={2} speed={0.4} opacity={0.5} color="#a2d2ff" />
        <ContactShadows opacity={0.5} scale={15} blur={2.5} far={4} color="#000" />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>

      {/* UI OVERLAY */}
      <div style={{ 
        position: 'absolute', bottom: '0', left: 0, width: '100%', height: '100%',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' 
      }}>
        
        <motion.h1 
          initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}
          style={{ 
            position: 'absolute', top: '10%', 
            fontSize: '3rem', color: '#e0e1dd', 
            fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
            textShadow: '0 0 20px rgba(255, 255, 255, 0.3)'
          }}
        >
          The Unbreakable Bond
        </motion.h1>

        <motion.div 
          className="glass-panel"
          initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1, duration: 1 }}
          style={{ 
            pointerEvents: 'auto', maxWidth: '500px', 
            position: 'absolute', bottom: '10%', 
            borderTop: '2px solid #e0e1dd',
            background: 'rgba(13, 27, 42, 0.7)'
          }}
        >
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6', margin: '0 0 20px 0', color: '#e0e1dd' }}>
            "Two different metals, forged into one strong link.<br/>
            I promise to be your strength when you are weak, and your calm when the world is loud."
          </p>
          <button className="btn-elegant" style={{ borderColor: '#e0e1dd', color: '#e0e1dd' }} onClick={onBack}>
            Sealed Forever
          </button>
        </motion.div>
      </div>
    </div>
  );
}