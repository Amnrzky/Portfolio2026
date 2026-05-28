import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Terminal, Disc } from 'lucide-react';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export default function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'completed'>('loading');

  const statusLogs = [
    'INITIALIZING LUXURY CORE...',
    'SYNCHRONIZING PR PORTFOLIO SYSTEMS...',
    'FETCHING ESG & ISO 14001 CREDENTIAL MODULES...',
    'INITIALIZING CLAUDE AI WORKSPACE AGENT...',
    'CALCULATING POLITICAL REPUTATION GRAPHS (+79%)...',
    'RENDERING BRAND STORY ENGINE [OK]...',
    'M. AMIN RIZKI PORTFOLIO ONLINE.'
  ];

  const onCompleteRef = useRef(onLoadingComplete);

  // Keep the ref updated with the latest callback
  useEffect(() => {
    onCompleteRef.current = onLoadingComplete;
  }, [onLoadingComplete]);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    // Progress increment timer
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setPhase('completed');
          timeoutId = setTimeout(() => {
            onCompleteRef.current();
          }, 1000);
          return 100;
        }
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 120);

    return () => {
      clearInterval(interval);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    // Status text switcher
    if (progress < 20) setStatusIndex(0);
    else if (progress < 40) setStatusIndex(1);
    else if (progress < 60) setStatusIndex(2);
    else if (progress < 75) setStatusIndex(3);
    else if (progress < 90) setStatusIndex(4);
    else if (progress < 98) setStatusIndex(5);
    else setStatusIndex(6);
  }, [progress]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-white overflow-hidden noise-overlay"
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        scale: 1.05,
        filter: 'blur(10px)',
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
      }}
      id="loading-screen"
    >
      {/* Subtle grid pattern background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20" />

      <div className="relative flex flex-col items-center max-w-lg px-6 text-center">
        {/* Futuristic Hexagonal Scanner Ring */}
        <motion.div 
          className="relative flex items-center justify-center w-24 h-24 mb-8"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, ease: 'linear', repeat: Infinity }}
        >
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyber-purple/50 animate-pulse" />
          <div className="absolute inset-2 rounded-full border border-cyber-blue/30 scale-90" />
          <motion.div 
            className="absolute inset-4 rounded-full bg-gradient-to-tr from-cyber-purple/10 to-cyber-blue/20 flex items-center justify-center"
            animate={{ scale: [0.95, 1.05, 0.95] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Cpu className="w-8 h-8 text-cyber-blue animate-pulse" />
          </motion.div>
        </motion.div>

        {/* Branding Name */}
        <motion.h1 
          className="font-display font-bold tracking-widest text-lg sm:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-300 to-cyber-blue"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          M. AMIN RIZKI, S. I.KOM
        </motion.h1>
        <motion.p 
          className="text-xs tracking-[0.25em] text-cyber-purple/70 font-mono mt-1 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          SYSTEM BOOTLET v3.5
        </motion.p>

        {/* Progress bar container */}
        <div className="relative w-64 h-[4px] bg-gray-900 rounded-full overflow-hidden mb-6 border border-white/5">
          <motion.div
            className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-cyber-purple via-cyber-blue to-[#10b981]"
            style={{ width: `${progress}%` }}
            transition={{ ease: "easeOut" }}
          />
        </div>

        {/* Loading status details */}
        <div className="h-10 flex flex-col items-center justify-center font-mono text-[10px] sm:text-xs text-gray-400">
          <div className="flex items-center gap-2 mb-1">
            <Disc className="w-3 h-3 text-cyber-purple/80 animate-spin" />
            <span className="text-white font-semibold font-mono">{progress}%</span>
          </div>
          
          <motion.div
            key={statusIndex}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="text-cyber-blue text-center flex items-center gap-1 leading-relaxed uppercase tracking-wider"
          >
            <Terminal className="w-3 h-3 flex-shrink-0" />
            <span>{statusLogs[statusIndex]}</span>
          </motion.div>
        </div>
      </div>

      {/* Diagonal wipe lines on completion */}
      <AnimatePresence>
        {phase === 'completed' && (
          <div className="absolute inset-0 pointer-events-none z-50">
            <motion.div 
              className="absolute top-0 left-0 w-full h-[50vh] bg-cyber-purple/10 border-b border-cyber-purple/50"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              exit={{ y: '-100vh' }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            />
            <motion.div 
              className="absolute bottom-0 left-0 w-full h-[50vh] bg-cyber-blue/10 border-t border-cyber-blue/50"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              exit={{ y: '100vh' }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            />
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
