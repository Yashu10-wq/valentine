import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Ask({ onYes }) {
  const [noPos, setNoPos] = useState({ x: 0, y: 0, position: 'relative' });

  const moveNo = () => {
    const x = Math.random() * (window.innerWidth - 200);
    const y = Math.random() * (window.innerHeight - 100) - (window.innerHeight / 2);
    setNoPos({ position: 'absolute', left: `${x}px`, top: `${y}px` });
  };

  return (
    <div style={{ 
      height: '100vh', display: 'flex', flexDirection: 'column', 
      alignItems: 'center', justifyContent: 'center', 
      background: 'radial-gradient(circle, #2b1111 0%, #000000 100%)'
    }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 2 }}
        style={{ textAlign: 'center', zIndex: 10 }}
      >
        <h1 style={{ fontSize: '4rem', color: '#ceb992', marginBottom: '10px' }}>My Dearest,</h1>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '300', marginBottom: '50px' }}>Will you be my Valentine?</h2>
        
        <div style={{ display: 'flex', gap: '40px', justifyContent: 'center', alignItems: 'center' }}>
          <button className="btn-elegant" onClick={onYes}>Yes, I Will</button>
          
          <button 
            className="btn-elegant" 
            onMouseEnter={moveNo}
            onClick={moveNo}
            style={{ 
              ...noPos, 
              borderColor: '#555', color: '#777', opacity: 0.6 
            }}
          >
            No
          </button>
        </div>
      </motion.div>
    </div>
  );
}