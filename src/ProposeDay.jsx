import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Float, Sparkles, ContactShadows } from '@react-three/drei';
import { motion } from 'framer-motion';

function DiamondRing() {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group rotation={[Math.PI / 3, 0, 0]} scale={1.2}>
        
        {/* The Gold Band */}
        <mesh>
          <torusGeometry args={[1.8, 0.15, 64, 128]} />
          <meshStandardMaterial 
            color="#ceb992"    /* Champagne Gold */
            metalness={1} 
            roughness={0.15} 
            envMapIntensity={2} 
          />
        </mesh>
        
        {/* The Diamond Solitaire */}
        <mesh position={[0, 2, 0]}>
          <octahedronGeometry args={[0.6, 0]} />
          <meshPhysicalMaterial 
            color="white" 
            metalness={0} 
            roughness={0} 
            transmission={1}   /* Glass-like transparency */
            thickness={2.5} 
            envMapIntensity={4} 
            ior={2.4}          /* Refractive Index of Diamond */
            dispersion={0.8}   /* Creates the rainbow sparkles */
            clearcoat={1}
          />
        </mesh>

        {/* Small Prongs holding the diamond */}
        <mesh position={[0.4, 1.8, 0]} rotation={[0,0,-0.2]}>
           <cylinderGeometry args={[0.03, 0.03, 0.5]} />
           <meshStandardMaterial color="#ceb992" metalness={1} roughness={0.15} />
        </mesh>
        <mesh position={[-0.4, 1.8, 0]} rotation={[0,0,0.2]}>
           <cylinderGeometry args={[0.03, 0.03, 0.5]} />
           <meshStandardMaterial color="#ceb992" metalness={1} roughness={0.15} />
        </mesh>

      </group>
    </Float>
  );
}

export default function ProposeDay({ onBack }) {
  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative', background: '#050000' }}>
      
      <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
        <ambientLight intensity={0.3} />
        {/* Spotlight to make the diamond flash */}
        <spotLight position={[10, 10, 10]} angle={0.3} penumbra={1} intensity={1.5} color="white" />
        <spotLight position={[-10, -10, -5]} angle={0.5} penumbra={1} intensity={1} color="#ceb992" />
        
        {/* Environment map is CRITICAL for gold to look real */}
        <Environment preset="city" />
        
        <DiamondRing />
        
        <ContactShadows opacity={0.4} scale={20} blur={2.5} far={4} color="#ceb992" />
        <Sparkles count={150} scale={10} size={1} speed={0.3} opacity={0.3} color="#ceb992" />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>

      {/* Classy UI Overlay */}
      <div style={{ 
        position: 'absolute', bottom: '0', left: 0, width: '100%', height: '100%',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' 
      }}>
        {/* Floating Title */}
        <motion.div 
           initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 1.5 }}
           style={{ position: 'absolute', top: '15%', textAlign: 'center' }}
        >
          <h1 style={{ color: '#ceb992', fontSize: '3rem', margin: 0, textShadow: '0 0 20px rgba(206, 185, 146, 0.3)' }}>
            A Promise in Gold
          </h1>
        </motion.div>

        {/* Bottom Card */}
        <motion.div 
          className="glass-panel"
          initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1, duration: 1 }}
          style={{ 
            pointerEvents: 'auto', maxWidth: '500px', 
            position: 'absolute', bottom: '10%'
          }}
        >
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', fontStyle: 'italic', margin: '0 0 20px 0' }}>
            "This ring has no beginning and no end. It is a perfect circle, just like the loop of my thoughts when I think about you."
          </p>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '300', marginBottom: '30px' }}>
            Will you accept my heart?
          </h2>
          <button className="btn-elegant" onClick={onBack}>
            Yes, I Will
          </button>
        </motion.div>
      </div>
    </div>
  );
}