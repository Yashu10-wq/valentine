import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Stars, Sparkles, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

// --- 1. THE GIANT HEART CENTERPIECE ---
function ChocolateHeart() {
  const mesh = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    mesh.current.rotation.y = t * 0.2;
    mesh.current.position.y = Math.sin(t) * 0.1; 
  });

  const x = 0, y = 0;
  const heartShape = new THREE.Shape();
  heartShape.moveTo(x + 0.5, y + 0.5);
  heartShape.bezierCurveTo(x + 0.5, y + 0.5, x + 0.4, y, x, y);
  heartShape.bezierCurveTo(x - 0.6, y, x - 0.6, y + 0.7, x - 0.6, y + 0.7);
  heartShape.bezierCurveTo(x - 0.6, y + 1.1, x - 0.3, y + 1.54, x + 0.5, y + 1.9);
  heartShape.bezierCurveTo(x + 1.2, y + 1.54, x + 1.6, y + 1.1, x + 1.6, y + 0.7);
  heartShape.bezierCurveTo(x + 1.6, y + 0.7, x + 1.6, y, x + 1, y);
  heartShape.bezierCurveTo(x + 0.7, y, x + 0.5, y + 0.5, x + 0.5, y + 0.5);

  const extrudeSettings = { depth: 0.4, bevelEnabled: true, bevelSegments: 4, steps: 2, bevelSize: 0.1, bevelThickness: 0.1 };

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group scale={2.2} rotation={[0, 0, Math.PI]}>
        <mesh ref={mesh} position={[-0.5, -1, 0]}>
          <extrudeGeometry args={[heartShape, extrudeSettings]} />
          <meshPhysicalMaterial 
            color="#3e1c00"       /* Dark Chocolate */
            emissive="#1a0500"
            roughness={0.2}
            metalness={0.1}
            clearcoat={1}         /* Shiny Glaze */
            clearcoatRoughness={0.1}
          />
        </mesh>
      </group>
    </Float>
  );
}

// --- 2. VARIETY OF CHOCOLATES ---
function ChocolateMorsel({ position, type, flavor }) {
  // Define Colors
  const colors = {
    dark: "#2e1503",
    milk: "#8b5a2b",
    white: "#f0e6d2",
    gold: "#d4a017",
    ruby: "#d9534f"
  };

  const matProps = {
    color: colors[flavor],
    roughness: flavor === 'gold' ? 0.3 : 0.1, // Gold is rougher (foil)
    metalness: flavor === 'gold' ? 1 : 0.1,   // Gold is metallic
    clearcoat: flavor === 'gold' ? 0 : 0.5,   // Others are glossy
  };

  // Render different shapes based on 'type'
  const getGeometry = () => {
    if (type === 'truffle') return <sphereGeometry args={[0.3, 32, 32]} />;
    if (type === 'bar') return <boxGeometry args={[0.4, 0.6, 0.2]} />; // Rectangle piece
    if (type === 'cube') return <boxGeometry args={[0.4, 0.4, 0.4]} />; // Cube Praline
    if (type === 'kiss') return <coneGeometry args={[0.3, 0.6, 32]} />; // Hershey Kiss shape
    return <sphereGeometry args={[0.3, 32, 32]} />;
  };

  return (
    <Float speed={1.5} rotationIntensity={2} floatIntensity={1}>
      <mesh position={position}>
        {getGeometry()}
        {flavor === 'gold' ? (
           // Gold Foil Material (Flat shading looks like crinkled foil)
           <meshStandardMaterial {...matProps} flatShading={true} />
        ) : (
           // Chocolate Material (Physical looking)
           <meshPhysicalMaterial {...matProps} />
        )}
      </mesh>
    </Float>
  );
}

// --- 3. MAIN SCENE ---
export default function ChocolateDay({ onBack }) {
  return (
    <div style={{ 
      width: '100%', 
      height: '100vh', 
      position: 'relative', 
      // Deep Cocoa Gradient
      background: 'radial-gradient(circle at center, #6d4c41 0%, #3e2723 40%, #1a0f0f 100%)' 
    }}>
      
      <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
        <fog attach="fog" args={['#1a0f0f', 5, 20]} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.3} intensity={2} color="#ffccaa" />
        <pointLight position={[-10, -5, -5]} intensity={1} color="#d4a017" />
        
        <ChocolateHeart />

        {/* --- BACKGROUND CHOCOLATES --- */}
        {/* Milk Chocolate Bar */}
        <ChocolateMorsel position={[-2.5, 1.5, -2]} type="bar" flavor="milk" />
        
        {/* White Chocolate Cube */}
        <ChocolateMorsel position={[2.5, -1.5, -1]} type="cube" flavor="white" />
        
        {/* Dark Truffle */}
        <ChocolateMorsel position={[-1.8, -2, 1]} type="truffle" flavor="dark" />
        
        {/* Gold Wrapped "Kiss" */}
        <ChocolateMorsel position={[2, 2, 0]} type="kiss" flavor="gold" />
        
        {/* Ruby Chocolate Bar (Pinkish) */}
        <ChocolateMorsel position={[0, 2.5, -3]} type="bar" flavor="ruby" />
        
        {/* Gold Truffle */}
        <ChocolateMorsel position={[0, -2.5, -2]} type="truffle" flavor="gold" />

        <Sparkles count={150} scale={10} size={4} speed={0.4} opacity={0.5} color="#d4a017" />
        <ContactShadows opacity={0.5} scale={10} blur={2} far={4} color="#1a0f0f" />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>

      {/* UI Overlay */}
      <div style={{ 
        position: 'absolute', bottom: '0', left: 0, width: '100%', height: '100%',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' 
      }}>
        
        <motion.h1 
          initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}
          style={{ 
            position: 'absolute', top: '10%', 
            fontSize: '3.5rem', color: '#f0e6d2', 
            fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
            textShadow: '0 4px 10px rgba(0,0,0,0.5)'
          }}
        >
          Sweet Infinity
        </motion.h1>

        <motion.div 
          className="glass-panel"
          initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1, duration: 1 }}
          style={{ 
            pointerEvents: 'auto', maxWidth: '500px', 
            position: 'absolute', bottom: '10%', 
            borderTop: '2px solid #8b5a2b',
            background: 'rgba(62, 39, 35, 0.6)'
          }}
        >
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6', margin: '0 0 20px 0', color: '#f0e6d2' }}>
            "Life is messy, but our love is sweet, rich, and filled with surprises.<br/>
            You are my favorite flavor."
          </p>
          <button className="btn-elegant" style={{ borderColor: '#f0e6d2', color: '#f0e6d2' }} onClick={onBack}>
            Return
          </button>
        </motion.div>
      </div>
    </div>
  );
}