import React from 'react';
import { motion } from 'framer-motion';

const days = [
  { id: 'rose', title: 'Rose Day', icon: '🌹', date: 'Feb 7' },
  { id: 'propose', title: 'Propose Day', icon: '💍', date: 'Feb 8' },
  { id: 'chocolate', title: 'Chocolate Day', icon: '🍫', date: 'Feb 9' },
  { id: 'teddy', title: 'Teddy Day', icon: '🧸', date: 'Feb 10' },
  { id: 'promise', title: 'Promise Day', icon: '🤝', date: 'Feb 11' },
  { id: 'hug', title: 'Hug Day', icon: '🫂', date: 'Feb 12' },
  { id: 'kiss', title: 'Kiss Day', icon: '💋', date: 'Feb 13' },
  { id: 'valentine', title: 'Valentine\'s Day', icon: '❤️', date: 'Feb 14' }
];

export default function Dashboard({ onSelectDay }) {
  
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      padding: '40px 20px', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center',
      // Subtle gradient to match the velvet theme
      background: 'linear-gradient(to bottom, #1a0f0f, #050202)' 
    }}>
      
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 1 }}
        style={{ textAlign: 'center', marginBottom: '40px', marginTop: '10px' }}
      >
        <h1 style={{ 
          fontSize: '3rem', 
          color: '#ceb992', 
          marginBottom: '5px',
          fontFamily: 'Cormorant Garamond, serif',
          fontStyle: 'italic'
        }}>
          Our Love Calendar
        </h1>
        <p style={{ 
          color: '#f3e9dc', 
          fontSize: '0.9rem', 
          letterSpacing: '3px', 
          textTransform: 'uppercase',
          opacity: 0.6
        }}>
          Feb 7 — Feb 14
        </p>
      </motion.div>

      {/* Grid */}
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '20px', 
          width: '100%', 
          maxWidth: '1000px',
          paddingBottom: '50px'
        }}
      >
        {days.map((day) => (
          <motion.div
            key={day.id}
            variants={item}
            whileHover={{ 
              scale: 1.05, 
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              borderColor: '#ceb992'
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelectDay(day.id)}
            className="glass-panel"
            style={{ 
              padding: '25px', 
              cursor: 'pointer', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              borderRadius: '15px',
              border: '1px solid rgba(255,255,255,0.05)'
            }}
          >
            {/* Small Date Top Right */}
            <span style={{ 
              position: 'absolute', 
              top: '12px', 
              right: '15px', 
              fontSize: '0.7rem', 
              color: '#ceb992', 
              opacity: 0.7,
              letterSpacing: '1px'
            }}>
              {day.date}
            </span>

            {/* Cute Small Emoji */}
            <div style={{ 
              fontSize: '2rem',  /* Not too big, just right */
              marginBottom: '10px', 
              marginTop: '10px',
              filter: 'drop-shadow(0 0 5px rgba(255,255,255,0.2))' 
            }}>
              {day.icon}
            </div>

            {/* Title */}
            <h3 style={{ 
              fontSize: '1.4rem', 
              margin: '0', 
              color: '#f3e9dc',
              fontFamily: 'Cormorant Garamond, serif',
              fontWeight: '400'
            }}>
              {day.title}
            </h3>

          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}