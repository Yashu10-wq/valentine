import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sparkles, ContactShadows, Environment } from '@react-three/drei';
import * as THREE from 'three'; // <--- THIS IMPORT IS CRITICAL
import { motion } from 'framer-motion';

// --- THE VELVET BEAR ---
function VelvetBear() {
  const group = useRef();

  // Breathing Animation
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    group.current.position.y = Math.sin(t) * 0.05;
    group.current.rotation.y = Math.sin(t * 0.5) * 0.1; 
  });

  // Bear Colors
  const furColor = "#8B4513"; // Saddle Brown
  const snoutColor = "#f3e9dc"; // Cream

  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
      <group ref={group} scale={1.3}>
        
        {/* --- HEAD --- */}
        <mesh position={[0, 1.2, 0]}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial color={furColor} roughness={1} />
        </mesh>

        {/* --- EARS --- */}
        <mesh position={[-0.8, 2, -0.1]} rotation={[0,0,0.2]}>
          <sphereGeometry args={[0.35, 32, 32]} />
          <meshStandardMaterial color={furColor} roughness={1} />
        </mesh>
        <mesh position={[0.8, 2, -0.1]} rotation={[0,0,-0.2]}>
          <sphereGeometry args={[0.35, 32, 32]} />
          <meshStandardMaterial color={furColor} roughness={1} />
        </mesh>
        
        {/* Inner Ears */}
        <mesh position={[-0.8, 2, 0.2]} rotation={[0,0,0.2]} scale={[0.7, 0.7, 0.5]}>
           <sphereGeometry args={[0.35, 32, 32]} />
           <meshStandardMaterial color={snoutColor} roughness={1} />
        </mesh>
        <mesh position={[0.8, 2, 0.2]} rotation={[0,0,-0.2]} scale={[0.7, 0.7, 0.5]}>
           <sphereGeometry args={[0.35, 32, 32]} />
           <meshStandardMaterial color={snoutColor} roughness={1} />
        </mesh>

        {/* --- FACE --- */}
        {/* Snout */}
        <mesh position={[0, 1.1, 0.8]} scale={[1, 0.8, 0.6]}>
          <sphereGeometry args={[0.45, 32, 32]} />
          <meshStandardMaterial color={snoutColor} roughness={1} />
        </mesh>

        {/* Nose Tip */}
         <mesh position={[0, 1.25, 1.15]} scale={[1, 0.7, 0.5]}>
          <sphereGeometry args={[0.15, 32, 32]} />
          <meshStandardMaterial color="#2e1503" roughness={0.4} />
        </mesh>

        {/* Eyes (Glossy Black) */}
        <mesh position={[-0.35, 1.35, 0.85]}>
          <sphereGeometry args={[0.12, 32, 32]} />
          <meshPhysicalMaterial color="black" roughness={0} clearcoat={1} />
        </mesh>
        <mesh position={[0.35, 1.35, 0.85]}>
          <sphereGeometry args={[0.12, 32, 32]} />
          <meshPhysicalMaterial color="black" roughness={0} clearcoat={1} />
        </mesh>

        {/* --- BODY --- */}
        <mesh position={[0, -0.5, 0]} scale={[1.1, 1.2, 0.9]}>
          <sphereGeometry args={[1.2, 32, 32]} />
          <meshStandardMaterial color={furColor} roughness={1} />
        </mesh>

        {/* Arms */}
        <mesh position={[-1.2, 0.2, 0.2]} rotation={[0, 0, 0.4]}>
          <capsuleGeometry args={[0.35, 1.2, 4, 8]} />
          <meshStandardMaterial color={furColor} roughness={1} />
        </mesh>
        <mesh position={[1.2, 0.2, 0.2]} rotation={[0, 0, -0.4]}>
          <capsuleGeometry args={[0.35, 1.2, 4, 8]} />
          <meshStandardMaterial color={furColor} roughness={1} />
        </mesh>

        {/* Legs */}
        <mesh position={[-0.7, -1.8, 0.3]} rotation={[0.2, 0, 0.1]}>
           <capsuleGeometry args={[0.4, 1.3, 4, 8]} />
           <meshStandardMaterial color={furColor} roughness={1} />
        </mesh>
        <mesh position={[0.7, -1.8, 0.3]} rotation={[0.2, 0, -0.1]}>
           <capsuleGeometry args={[0.4, 1.3, 4, 8]} />
           <meshStandardMaterial color={furColor} roughness={1} />
        </mesh>

        {/* Paw Pads */}
        <mesh position={[-0.7, -2.4, 0.5]} rotation={[0.5, 0, 0.1]} scale={[1, 0.1, 1]}>
           <sphereGeometry args={[0.25, 16, 16]} />
           <meshStandardMaterial color={snoutColor} roughness={1} />
        </mesh>
        <mesh position={[0.7, -2.4, 0.5]} rotation={[0.5, 0, -0.1]} scale={[1, 0.1, 1]}>
           <sphereGeometry args={[0.25, 16, 16]} />
           <meshStandardMaterial color={snoutColor} roughness={1} />
        </mesh>

      </group>
    </Float>
  );
}

// --- FLOATING HEARTS (Fixed to use useMemo) ---
function FloatingHeart({ position, color }) {
  // Use useMemo so we don't recreate the shape math every single frame
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    const x = 0, y = 0;
    shape.moveTo(x + 0.5, y + 0.5);
    shape.bezierCurveTo(x + 0.5, y + 0.5, x + 0.4, y, x, y);
    shape.bezierCurveTo(x - 0.6, y, x - 0.6, y + 0.7, x - 0.6, y + 0.7);
    shape.bezierCurveTo(x - 0.6, y + 1.1, x - 0.3, y + 1.54, x + 0.5, y + 1.9);
    shape.bezierCurveTo(x + 1.2, y + 1.54, x + 1.6, y + 1.1, x + 1.6, y + 0.7);
    shape.bezierCurveTo(x + 1.6, y + 0.7, x + 1.6, y, x + 1, y);
    shape.bezierCurveTo(x + 0.7, y, x + 0.5, y + 0.5, x + 0.5, y + 0.5);
    return new THREE.ExtrudeGeometry(shape, { depth: 0.2, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.1, bevelSegments: 2 });
  }, []);

  return (
    <Float speed={1} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh position={position} rotation={[0, 0, Math.PI]} scale={0.5} geometry={geometry}>
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
    </Float>
  );
}

export default function TeddyDay({ onBack }) {
  return (
    <div style={{ 
      width: '100%', 
      height: '100vh', 
      position: 'relative', 
      background: 'radial-gradient(circle at center, #4a1c25 0%, #2e0e15 50%, #0f0505 100%)' 
    }}>
      
      <Canvas camera={{ position: [0, 0, 9], fov: 45 }}>
        <fog attach="fog" args={['#2e0e15', 5, 25]} />
        
        {/* Soft Evening Light */}
        <Environment preset="sunset" intensity={0.5} blur={1} />
        <ambientLight intensity={0.4} />
        <spotLight position={[5, 10, 5]} angle={0.4} intensity={1} color="#ffddcc" penumbra={1} castShadow />
        <spotLight position={[-5, 5, -5]} intensity={2} color="#ff99ac" angle={0.5} penumbra={1} />

        <VelvetBear />

        {/* Background Elements */}
        <FloatingHeart position={[-3, 2, -3]} color="#d63353" />
        <FloatingHeart position={[3.5, -1, -4]} color="#ff99ac" />
        <FloatingHeart position={[-2.5, -3, 0]} color="#8d6e63" />

        <Sparkles count={100} scale={12} size={2} speed={0.4} opacity={0.3} color="#ffccaa" />
        <ContactShadows position={[0, -4, 0]} opacity={0.5} scale={12} blur={2.5} far={5} color="#000" />
        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 1.6} minPolarAngle={Math.PI / 2.5} />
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
            fontSize: '3rem', color: '#ffddcc', 
            fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
            textShadow: '0 0 20px rgba(74, 28, 37, 0.8)'
          }}
        >
          Warmest Cuddles
        </motion.h1>

        <motion.div 
          className="glass-panel"
          initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1, duration: 1 }}
          style={{ 
            pointerEvents: 'auto', maxWidth: '500px', 
            position: 'absolute', bottom: '10%', 
            borderTop: '2px solid #ff99ac',
            background: 'rgba(46, 14, 21, 0.7)'
          }}
        >
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6', margin: '0 0 20px 0', color: '#ffddcc' }}>
            "I built this little guy pixel by pixel to keep you company.<br/>
            It's soft, safe, and always ready for a virtual hug."
          </p>
          <button className="btn-elegant" style={{ borderColor: '#ffddcc', color: '#ffddcc' }} onClick={onBack}>
            Return
          </button>
        </motion.div>
      </div>
    </div>
  );
}