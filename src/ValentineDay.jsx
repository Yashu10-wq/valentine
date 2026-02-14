import React, { useState, useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Float, Sparkles, Environment, MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';

// --- CAMERA ZOOM CONTROLLER ---
function CameraRig({ isOpen }) {
  const { camera } = useThree();
  useFrame(() => {
    if (isOpen) {
      camera.position.lerp(new THREE.Vector3(0, 2.5, 4.5), 0.05);
      camera.lookAt(0, 2.5, 0);
    } else {
      camera.position.lerp(new THREE.Vector3(0, 4, 8), 0.05);
    }
  });
  return null;
}

// --- THE 3D POP-UP LETTER ---
function PopUpLetter({ isOpen }) {
  const mesh = useRef();
  useFrame((state, delta) => {
    if (isOpen && mesh.current.position.y < 2.5) {
      mesh.current.position.y += delta * 2.5;
      mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, 0, 0.1);
    }
  });

  return (
    <group ref={mesh} position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={isOpen ? 1.2 : 0}>
      <mesh>
        <boxGeometry args={[2.5, 1.8, 0.02]} />
        <meshStandardMaterial color="#fffef0" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, -0.02]}>
        <cylinderGeometry args={[0.2, 0.2, 0.03, 32]} rotation={[Math.PI / 2, 0, 0]} />
        <meshStandardMaterial color="#d00000" />
      </mesh>
    </group>
  );
}

function GiftBox({ isOpen, setIsOpen }) {
  const lidRef = useRef();
  useFrame((_, delta) => {
    if (isOpen && lidRef.current.position.y < 5) {
      lidRef.current.position.y += delta * 4;
      lidRef.current.position.x += delta * 2;
      lidRef.current.rotation.z += delta * 0.5;
    }
  });

  const boxMaterial = new THREE.MeshStandardMaterial({ color: "#880000", roughness: 0.4 });
  const ribbonMaterial = new THREE.MeshStandardMaterial({ color: "#ffd700", metalness: 0.8, roughness: 0.2 });

  return (
    <group onClick={(e) => { e.stopPropagation(); if(!isOpen) setIsOpen(true); }}>
      <mesh><boxGeometry args={[2, 1.5, 2]} /><primitive object={boxMaterial} /></mesh>
      <mesh position={[0, 0, 0]} scale={[1.01, 1, 0.2]}><boxGeometry args={[2, 1.52, 2]} /><primitive object={ribbonMaterial} /></mesh>
      <mesh position={[0, 0, 0]} scale={[0.2, 1, 1.01]}><boxGeometry args={[2, 1.52, 2]} /><primitive object={ribbonMaterial} /></mesh>
      <group ref={lidRef} position={[0, 0.85, 0]}>
        <mesh><boxGeometry args={[2.1, 0.2, 2.1]} /><primitive object={boxMaterial} /></mesh>
        <mesh position={[0, 0.15, 0]}><torusKnotGeometry args={[0.3, 0.1, 64, 8]} /><primitive object={ribbonMaterial} /></mesh>
      </group>
      <PopUpLetter isOpen={isOpen} />
    </group>
  );
}

export default function ValentineDay({ onBack }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative', background: '#000', overflow: 'hidden' }}>
      <Canvas camera={{ position: [0, 4, 8], fov: 45 }}>
        <CameraRig isOpen={isOpen} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} intensity={1.5} color="#ffd700" />
        <Environment preset="city" />
        <GiftBox isOpen={isOpen} setIsOpen={setIsOpen} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.8, 0]}>
          <planeGeometry args={[20, 20]} />
          <MeshReflectorMaterial blur={[300, 100]} resolution={1024} mixBlur={1} mixStrength={2} roughness={1} color="#101010" metalness={0.5} />
        </mesh>
        <Sparkles count={150} scale={10} size={2} speed={0.4} color="#ffd700" />
      </Canvas>

      {/* --- UI OVERLAY --- */}
      {/* We set pointer-events: none on the container but 'auto' on the children */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', pointerEvents: 'none', zIndex: 10 }}>
        
        <AnimatePresence>
          {!isOpen && (
            <motion.h1 exit={{ opacity: 0, y: -50 }} style={{ position: 'absolute', top: '15%', fontSize: '3.5rem', color: '#ffd700', fontFamily: 'serif', fontStyle: 'italic', textShadow: '0 0 20px rgba(255,215,0,0.5)' }}>
              A Gift For You
            </motion.h1>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ delay: 0.8 }}
              style={{ pointerEvents: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', width: '100%', zIndex: 20 }}
            >
              <div style={{ background: '#fffef0', padding: '40px', width: '90%', maxWidth: '400px', textAlign: 'center', position: 'relative', border: '1px solid #d4af37', boxShadow: '0 30px 70px rgba(0,0,0,1)' }}>
                <h2 style={{ color: '#880000', fontFamily: 'serif', marginBottom: '20px' }}>My Valentine,</h2>
                <p style={{ color: '#333', fontSize: '1.2rem', fontFamily: 'serif', lineHeight: '1.8', fontStyle: 'italic' }}>
                  "Since the day we met, you've made every moment feel like a celebration. Happy Valentine's Day to my favorite person!"
                </p>
                {/* EXPLICIT ONCLICK FIX */}
                <button 
                  onClick={(e) => {
                    console.log("Button clicked!"); // Debug check
                    onBack();
                  }}
                  style={{ marginTop: '30px', background: '#880000', color: 'white', border: 'none', padding: '14px 30px', cursor: 'pointer', letterSpacing: '3px', fontWeight: 'bold' }}
                >
                  WITH LOVE
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!isOpen && (
          <motion.p animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 2 }} style={{ position: 'absolute', bottom: '15%', color: 'white', fontSize: '1.1rem', letterSpacing: '2px' }}>
            ( Tap the Box to Open )
          </motion.p>
        )}
      </div>
    </div>
  );
}