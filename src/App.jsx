import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Ask from './Ask';
import Dashboard from './Dashboard';
import RoseDay from './RoseDay';
import ProposeDay from './ProposeDay';
import ChocolateDay from './ChocolateDay';
import TeddyDay from './TeddyDay';
import PromiseDay from './PromiseDay';
import HugDay from './HugDay';
import KissDay from './KissDay';
import ValentineDay from './ValentineDay';
export default function App() {
  const [screen, setScreen] = useState('ask'); 

  const FadeTransition = ({ children }) => (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5, ease: "easeInOut" }} // Slow, elegant transition
      style={{ width: '100%', height: '100%' }}
    >
      {children}
    </motion.div>
  );

  return (
    <AnimatePresence mode="wait">
      {screen === 'ask' && <FadeTransition key="ask"><Ask onYes={() => setScreen('dashboard')} /></FadeTransition>}
      {screen === 'dashboard' && <FadeTransition key="dashboard"><Dashboard onSelectDay={setScreen} /></FadeTransition>}
      {screen === 'rose' && <FadeTransition key="rose"><RoseDay onBack={() => setScreen('dashboard')} /></FadeTransition>}
      {screen === 'propose' && <FadeTransition key="propose"><ProposeDay onBack={() => setScreen('dashboard')} /></FadeTransition>}
      {screen === 'chocolate' && <FadeTransition key="chocolate"><ChocolateDay onBack={() => setScreen('dashboard')} /></FadeTransition>}
      {screen === 'teddy' && <FadeTransition key="teddy"><TeddyDay onBack={() => setScreen('dashboard')} /></FadeTransition>}
      {screen === 'promise' && <FadeTransition key="promise"><PromiseDay onBack={() => setScreen('dashboard')} /></FadeTransition>}
      {screen === 'hug' && <FadeTransition key="hug"><HugDay onBack={() => setScreen('dashboard')} /></FadeTransition>}
      {screen === 'kiss' && <FadeTransition key="kiss"><KissDay onBack={() => setScreen('dashboard')} /></FadeTransition>}
      {screen === 'valentine' && <FadeTransition key="valentine"><ValentineDay onBack={() => setScreen('dashboard')} /></FadeTransition>}
    </AnimatePresence>
  );
}