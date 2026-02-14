import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sparkles, Float, MeshDistortMaterial } from '@react-three/drei';
import { motion } from 'framer-motion';

// A multi-layered structure to look like a full bloom
function RealisticRose() {
  const outerRef = useRef();
  const innerRef = useRef();
  const centerRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Layers rotate slightly differently to create depth
    outerRef.current.rotation.z = t * 0.05;
    innerRef.current.rotation.z = -t * 0.03;
    centerRef.current.rotation.y = t * 0.1;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <group rotation={[0.5, 0, 0]} scale={2}>
        
        {/* Layer 1: Outer Petals (Wide and Soft) */}
        <mesh ref={outerRef}>
          <torusKnotGeometry args={[1.5, 0.4, 200, 32, 3, 7]} /> 
          <MeshDistortMaterial 
            color="#720026" 
            emissive="#2a0000"
            distort={0.3} 
            speed={1} 
            roughness={0.4}
            metalness={0.1}
            clearcoat={0.1}
          />
        </mesh>

        {/* Layer 2: Inner Petals (Tighter) */}
        <mesh ref={innerRef} rotation={[0, Math.PI / 4, 0]}>
          <torusKnotGeometry args={[1, 0.3, 150, 32, 2, 5]} />
          <MeshDistortMaterial 
             color="#900C3F" 
             distort={0.4} 
             speed={1.5} 
             roughness={0.2}
          />
        </mesh>

        {/* Layer 3: The Center Bud (Glowing) */}
        <mesh ref={centerRef}>
          <sphereGeometry args={[0.6, 64, 64]} />
          <MeshDistortMaterial 
            color="#C70039" 
            distort={0.6} 
            speed={2} 
            emissive="#500000"
            emissiveIntensity={2}
          />
        </mesh>

      </group>
    </Float>
  );
}

export default function RoseDay({ onBack }) {
  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative', background: '#050000' }}>
      
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <color attach="background" args={['#050000']} />
        
        {/* Romantic Lighting */}
        <ambientLight intensity={0.2} />
        <spotLight position={[10, 10, 10]} angle={0.5} penumbra={1} intensity={1} color="#ffcccc" />
        <pointLight position={[-5, -5, -5]} intensity={2} color="#ff0040" />

        <RealisticRose />
        
        {/* Subtle magical dust */}
        <Sparkles count={200} scale={12} size={2} speed={0.2} opacity={0.3} color="#ceb992" />
        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 1.5} minPolarAngle={Math.PI / 3} />
      </Canvas>

      {/* Classy UI Overlay */}
      <div style={{ 
        position: 'absolute', bottom: '50px', left: 0, width: '100%', 
        display: 'flex', justifyContent: 'center', pointerEvents: 'none' 
      }}>
        <motion.div 
          className="glass-panel"
          initial={{ opacity: 0, y: 50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 1, duration: 1 }}
          style={{ pointerEvents: 'auto', maxWidth: '600px', borderTop: '2px solid #ceb992' }}
        >
          <h1 style={{ color: '#ceb992', fontSize: '2.5rem', marginBottom: '10px' }}>The Eternal Rose</h1>
          <p style={{ color: '#ddd', fontSize: '1rem', lineHeight: '1.8', fontStyle: 'italic' }}>
            "Unlike a real flower, this one is written in logic and light.<br/>
            It will never wither, never fade, and never leave your side."
          </p>
          <button className="btn-elegant" style={{ marginTop: '30px' }} onClick={onBack}>
            Return
          </button>
        </motion.div>
      </div>
    </div>
  );
}