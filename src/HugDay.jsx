import React, { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, Sparkles, ContactShadows, Environment, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

// --- CUTE DOLL PARTS ---

function DollEye({ position }) {
  return (
    <mesh position={position} rotation={[0, 0, 0]}>
      {/* Flattened sphere makes a cute "sticker" eye, not a bulging alien eye */}
      <cylinderGeometry args={[0.04, 0.04, 0.02, 32]} rotation={[Math.PI/2, 0, 0]} />
      <meshStandardMaterial color="#111" />
    </mesh>
  );
}

function Blush({ position }) {
  return (
    <mesh position={position}>
      <circleGeometry args={[0.08, 32]} />
      <meshBasicMaterial color="#ff8fab" transparent opacity={0.6} />
    </mesh>
  );
}

// --- GROOM DOLL ---
function CuteGroom({ position, rotation }) {
  const skinColor = "#ffdbac";
  const hairColor = "#3e2723"; // Dark Brown
  const suitColor = "#212121"; // Sharp Black

  return (
    <group position={position} rotation={rotation}>
      
      {/* --- HEAD GROUP --- */}
      <group position={[0, 1.3, 0]}>
        {/* Head */}
        <mesh>
          <sphereGeometry args={[0.4, 32, 32]} />
          <meshStandardMaterial color={skinColor} roughness={0.4} />
        </mesh>
        
        {/* Hair (Solid Cap - No sausages) */}
        <mesh position={[0, 0.15, -0.05]} rotation={[-0.2, 0, 0]}>
          <sphereGeometry args={[0.42, 32, 32, 0, Math.PI * 2, 0, 1.8]} />
          <meshStandardMaterial color={hairColor} roughness={0.9} />
        </mesh>
        {/* Hair Tuft (Quiff) */}
        <mesh position={[0, 0.45, 0.25]} rotation={[-0.2, 0, 0]}>
          <sphereGeometry args={[0.15, 32, 32]} />
          <meshStandardMaterial color={hairColor} roughness={0.9} />
        </mesh>

        {/* Face */}
        <DollEye position={[-0.15, 0.05, 0.38]} />
        <DollEye position={[0.15, 0.05, 0.38]} />
        <Blush position={[-0.2, -0.1, 0.36]} />
        <Blush position={[0.2, -0.1, 0.36]} />
      </group>

      {/* --- BODY GROUP --- */}
      <group position={[0, 0.6, 0]}>
        {/* Body/Suit */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.25, 0.25, 0.8, 32]} />
          <meshStandardMaterial color={suitColor} />
        </mesh>
        
        {/* White Shirt */}
        <mesh position={[0, 0.1, 0.26]} scale={[0.3, 0.6, 0.1]}>
           <planeGeometry />
           <meshBasicMaterial color="white" />
        </mesh>
        
        {/* Red Bowtie */}
        <mesh position={[0, 0.35, 0.28]} rotation={[0,0,Math.PI/2]}>
          <cylinderGeometry args={[0.08, 0.08, 0.25, 32]} />
          <meshStandardMaterial color="#d32f2f" />
        </mesh>
        <mesh position={[0, 0.35, 0.3]}>
           <sphereGeometry args={[0.05]} />
           <meshStandardMaterial color="#d32f2f" />
        </mesh>

        {/* Legs */}
        <mesh position={[-0.12, -0.6, 0]}>
           <cylinderGeometry args={[0.1, 0.1, 0.6, 32]} />
           <meshStandardMaterial color={suitColor} />
        </mesh>
        <mesh position={[0.12, -0.6, 0]}>
           <cylinderGeometry args={[0.1, 0.1, 0.6, 32]} />
           <meshStandardMaterial color={suitColor} />
        </mesh>
      </group>

      {/* --- ARMS (Hugging) --- */}
      {/* Arms are simple rounded tubes (Cute style) */}
      <mesh position={[0.35, 0.8, 0.2]} rotation={[0, 0, -1.2]}>
         <capsuleGeometry args={[0.08, 0.7]} />
         <meshStandardMaterial color={suitColor} />
      </mesh>
      <mesh position={[-0.35, 0.8, 0.2]} rotation={[0, 0, 1.2]}>
         <capsuleGeometry args={[0.08, 0.7]} />
         <meshStandardMaterial color={suitColor} />
      </mesh>

    </group>
  );
}

// --- BRIDE DOLL ---
function CuteBride({ position, rotation }) {
  const skinColor = "#ffdbac";
  const hairColor = "#fdd835"; // Golden Blonde
  
  return (
    <group position={position} rotation={rotation}>
      
      {/* --- HEAD --- */}
      <group position={[0, 1.25, 0]}>
        {/* Head */}
        <mesh>
          <sphereGeometry args={[0.38, 32, 32]} />
          <meshStandardMaterial color={skinColor} roughness={0.4} />
        </mesh>

        {/* Hair (Solid Helmet + Bun) */}
        <mesh position={[0, 0.1, -0.05]} rotation={[-0.2, 0, 0]}>
           <sphereGeometry args={[0.4, 32, 32, 0, Math.PI * 2, 0, 2]} />
           <meshStandardMaterial color={hairColor} roughness={0.6} sheen={1} />
        </mesh>
        {/* Bun / Ponytail */}
        <mesh position={[0, 0, -0.4]}>
           <sphereGeometry args={[0.25, 32, 32]} />
           <meshStandardMaterial color={hairColor} roughness={0.6} />
        </mesh>

        {/* Face */}
        <DollEye position={[-0.12, 0.05, 0.36]} />
        <DollEye position={[0.12, 0.05, 0.36]} />
        <Blush position={[-0.18, -0.08, 0.34]} />
        <Blush position={[0.18, -0.08, 0.34]} />
      </group>

      {/* --- BODY (Dress) --- */}
      <group position={[0, 0.2, 0]}>
        {/* Torso */}
        <mesh position={[0, 0.6, 0]}>
           <cylinderGeometry args={[0.15, 0.3, 0.7, 32]} />
           <meshStandardMaterial color="white" />
        </mesh>
        
        {/* Skirt (Big Bell Shape) */}
        <mesh position={[0, -0.2, 0]}>
           <coneGeometry args={[0.7, 1.4, 64]} />
           <meshStandardMaterial color="white" roughness={0.3} />
        </mesh>
        
        {/* Dress Detail (Ribbon) */}
        <mesh position={[0, 0.3, 0]}>
           <torusGeometry args={[0.26, 0.05, 16, 100]} rotation={[Math.PI/2, 0, 0]} />
           <meshStandardMaterial color="#ff4081" />
        </mesh>
      </group>

      {/* --- ARMS --- */}
      {/* Arms hugging neck */}
      <mesh position={[-0.25, 0.8, 0.25]} rotation={[0, 0, -2]}>
        <capsuleGeometry args={[0.07, 0.6]} />
        <meshStandardMaterial color={skinColor} />
      </mesh>
      <mesh position={[0.25, 0.8, 0.25]} rotation={[0, 0, 2]}>
        <capsuleGeometry args={[0.07, 0.6]} />
        <meshStandardMaterial color={skinColor} />
      </mesh>

    </group>
  );
}

// --- MAIN SCENE ---

export default function HugDay({ onBack }) {
  return (
    <div style={{ 
      width: '100%', 
      height: '100vh', 
      position: 'relative', 
      background: 'radial-gradient(circle at center, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)' 
    }}>
      
      <Canvas camera={{ position: [0, 1.5, 5], fov: 45 }}>
        {/* Bright, cheerful lighting for the "Toy" look */}
        <ambientLight intensity={0.8} />
        <spotLight position={[5, 10, 5]} intensity={1.5} castShadow />
        <pointLight position={[-3, 2, 4]} intensity={0.8} color="white" />
        
        <Environment preset="sunset" intensity={0.5} />

        <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
          <group position={[0, -1.2, 0]}>
            
            {/* Base Platform (Wedding Cake Topper style) */}
            <mesh position={[0, 0, 0]} receiveShadow>
              <cylinderGeometry args={[1.2, 1.4, 0.2, 64]} />
              <meshStandardMaterial color="white" />
            </mesh>

            {/* Groom */}
            <CuteGroom position={[-0.32, 1.05, 0]} rotation={[0, 0.3, 0]} />
            
            {/* Bride */}
            <CuteBride position={[0.32, 1, 0]} rotation={[0, -0.3, 0]} />

            {/* Big Heart Background */}
            <mesh position={[0, 2, -2]}>
               <sphereGeometry args={[1.8, 32, 32]} />
               <meshStandardMaterial color="#ff4d6d" />
            </mesh>

          </group>
        </Float>

        <Sparkles count={200} scale={6} size={3} speed={0.4} opacity={0.5} color="#fff" />
        <ContactShadows opacity={0.4} scale={10} blur={2.5} far={4} color="#d81b60" />
        <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.8} />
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
            fontSize: '3.5rem', color: 'white', 
            fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
            textShadow: '0 4px 10px rgba(255, 77, 109, 0.6)'
          }}
        >
          A Forever Hug
        </motion.h1>

        <motion.div 
          className="glass-panel"
          initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1, duration: 1 }}
          style={{ 
            pointerEvents: 'auto', maxWidth: '500px', 
            position: 'absolute', bottom: '15%', 
            borderTop: '2px solid white',
            background: 'rgba(255, 255, 255, 0.25)',
            backdropFilter: 'blur(8px)',
            borderRadius: '20px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
          }}
        >
          <p style={{ fontSize: '1.2rem', lineHeight: '1.6', margin: '0 0 20px 0', color: '#fff', fontWeight: '600' }}>
            "In your arms is my favorite place to be.<br/>
            Holding you close is the only therapy I need."
          </p>
          <button className="btn-elegant" style={{ 
            borderColor: 'white', 
            color: '#d81b60', 
            background: 'white',
            fontWeight: 'bold' 
          }} onClick={onBack}>
            HUG ME BACK
          </button>
        </motion.div>
      </div>
    </div>
  );
}