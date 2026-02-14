import React, { useRef, useLayoutEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sparkles, ContactShadows, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

// --- THE LIPS SCULPTURE ---
function ElegantRedLips() {
  const topLipRef = useRef();
  const bottomLipRef = useRef();
  const group = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Gentle Pulse (Smaller scale: 0.6)
    const pulse = 0.6 + Math.sin(t * 2) * 0.02; 
    group.current.scale.set(pulse, pulse, pulse);
    group.current.rotation.z = Math.sin(t * 0.5) * 0.05;
  });

  // --- CURVES ---
  const curves = useMemo(() => {
    // Top Lip: Distinct "M" shape
    const top = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4, 0, 0),       // Corner Left
      new THREE.Vector3(-2, 1.2, 0.2),   // Peak Left
      new THREE.Vector3(0, 0.4, 0.5),    // Dip Center
      new THREE.Vector3(2, 1.2, 0.2),    // Peak Right
      new THREE.Vector3(4, 0, 0),        // Corner Right
    ]);
    
    // Bottom Lip: Flatter "U" shape
    const bottom = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4, 0, 0),       // Corner Left
      new THREE.Vector3(-2, -1.0, 0.3),  // Lobe Left
      new THREE.Vector3(0, -1.5, 0.6),   // Center Plump
      new THREE.Vector3(2, -1.0, 0.3),   // Lobe Right
      new THREE.Vector3(4, 0, 0),        // Corner Right
    ]);
    return { top, bottom };
  }, []);

  // --- FLATTENING THE TUBES (Crucial for realism) ---
  const flattenGeometry = (geometry) => {
    const pos = geometry.attributes.position;
    const count = pos.count;
    geometry.computeBoundingBox();
    const maxX = 4; 

    for (let i = 0; i < count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);

      // Distance from center (0 to 1)
      const dist = Math.abs(x) / maxX;
      
      // Taper at ends
      let scale = Math.cos(dist * (Math.PI / 2)); 
      if(scale < 0.1) scale = 0.1;

      // FLATTEN Z-AXIS: 
      // This is the fix. Multiply Z by 0.4 to squash the balloon into a lip shape.
      pos.setY(i, y * scale); 
      pos.setZ(i, z * scale * 0.4 + (scale * 0.2)); // 0.4 flattens it
    }
    geometry.attributes.position.needsUpdate = true;
    geometry.computeVertexNormals();
  };

  useLayoutEffect(() => {
    if (topLipRef.current) flattenGeometry(topLipRef.current.geometry);
    if (bottomLipRef.current) flattenGeometry(bottomLipRef.current.geometry);
  }, []);

  // --- MATERIAL: DEEP MATTE RED (No White Reflections) ---
  const deepRedMaterial = new THREE.MeshStandardMaterial({
    color: "#b30000",      // Deep Blood Red
    emissive: "#660000",   // Dark Red Glow
    emissiveIntensity: 0.6,
    roughness: 0.4,        // Satin finish (not mirror)
    metalness: 0.1,        // Slight sheen
  });

  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
      <group ref={group} rotation={[0, 0, 0]}>
        <mesh ref={topLipRef}>
          <tubeGeometry args={[curves.top, 64, 1.2, 32, false]} />
          <primitive object={deepRedMaterial} />
        </mesh>
        <mesh ref={bottomLipRef}>
          <tubeGeometry args={[curves.bottom, 64, 1.4, 32, false]} />
          <primitive object={deepRedMaterial} />
        </mesh>
      </group>
    </Float>
  );
}

// --- PARTICLES ---
function HeartParticle({ position }) {
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    const x = 0, y = 0;
    s.moveTo(x + 0.25, y + 0.25);
    s.bezierCurveTo(x + 0.25, y + 0.25, x + 0.20, y, x, y);
    s.bezierCurveTo(x - 0.30, y, x - 0.30, y + 0.35, x - 0.30, y + 0.35);
    s.bezierCurveTo(x - 0.30, y + 0.55, x - 0.15, y + 0.77, x + 0.25, y + 0.95);
    s.bezierCurveTo(x + 0.60, y + 0.77, x + 0.80, y + 0.55, x + 0.80, y + 0.35);
    s.bezierCurveTo(x + 0.80, y + 0.35, x + 0.80, y, x + 0.50, y);
    s.bezierCurveTo(x + 0.35, y, x + 0.25, y + 0.25, x + 0.25, y + 0.25);
    return s;
  }, []);

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={1}>
      <mesh position={position} rotation={[0,0,Math.PI]} scale={0.25}>
        <shapeGeometry args={[shape]} />
        <meshBasicMaterial color="#ff4d6d" transparent opacity={0.6} />
      </mesh>
    </Float>
  );
}

export default function KissDay({ onBack }) {
  return (
    <div style={{ 
      width: '100%', height: '100vh', position: 'relative', 
      background: 'radial-gradient(circle at center, #590d22 0%, #2b060f 60%, #000000 100%)' 
    }}>
      
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <fog attach="fog" args={['#2b060f', 5, 25]} />
        
        {/* LIGHTING: Only Red/Warm Lights */}
        <ambientLight intensity={0.5} color="#ffcccc" />
        <spotLight position={[5, 5, 5]} intensity={1.5} color="#ff0000" /> {/* Pure Red Light */}
        <pointLight position={[-5, 0, 5]} intensity={1} color="#ff0000" />
        
        <ElegantRedLips />

        {[...Array(40)].map((_, i) => (
          <HeartParticle 
            key={i} 
            position={[
              (Math.random() - 0.5) * 12, 
              (Math.random() - 0.5) * 8, 
              (Math.random() - 0.5) * 4
            ]} 
          />
        ))}

        <Sparkles count={150} scale={12} size={3} speed={0.4} opacity={0.4} color="#ffb3c1" />
        <ContactShadows opacity={0.5} scale={10} blur={3} far={4} color="#000" />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>

      {/* UI OVERLAY */}
      <div style={{ 
        position: 'absolute', bottom: '0', left: 0, width: '100%', height: '100%',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' 
      }}>
        
        <motion.h1 
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          style={{ 
            position: 'absolute', top: '15%', 
            fontSize: '3.5rem', color: '#ffccd5', 
            fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
            textShadow: '0 0 25px rgba(255, 0, 64, 0.4)'
          }}
        >
          Sealed with a Kiss
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
          style={{ 
            pointerEvents: 'auto', width: '80%', maxWidth: '500px', 
            position: 'absolute', bottom: '15%', 
            padding: '40px 30px', textAlign: 'center',
            background: 'linear-gradient(to bottom, rgba(89, 13, 34, 0.6), rgba(43, 6, 15, 0.8))',
            backdropFilter: 'blur(12px)',
            borderTop: '1px solid rgba(255, 77, 109, 0.5)',
            boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
          }}
        >
          <p style={{ fontSize: '1.2rem', lineHeight: '1.6', margin: '0 0 25px 0', color: '#ffccd5' }}>
            "Distance keeps us apart, but my love travels instantly.<br/>
            Here is a kiss, sent through the stars, just for you."
          </p>
          <button onClick={onBack} style={{ 
            padding: '12px 35px', fontSize: '0.9rem', letterSpacing: '2px', textTransform: 'uppercase',
            background: 'transparent', border: '1px solid #ffccd5', color: '#ffccd5', cursor: 'pointer',
            transition: '0.3s'
          }}>
            Catch It
          </button>
        </motion.div>
      </div>
    </div>
  );
}