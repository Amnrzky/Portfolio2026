import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, ShieldAlert, Sparkles, TrendingUp, Cpu, Binary, Eye } from 'lucide-react';
import { SkillCategory } from '../types';

interface SkillOrbitProps {
  categories: SkillCategory[];
}

export default function SkillOrbit({ categories }: SkillOrbitProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  // Icon mapping helper
  const getIcon = (name: string, className = "w-5 h-5") => {
    switch (name) {
      case 'MessageSquare': return <MessageSquare className={className} />;
      case 'ShieldAlert': return <ShieldAlert className={className} />;
      case 'Sparkles': return <Sparkles className={className} />;
      case 'TrendingUp': return <TrendingUp className={className} />;
      case 'Cpu': return <Cpu className={className} />;
      default: return <Binary className={className} />;
    }
  };

  const getSubcolor = (index: number) => {
    const colors = [
      'text-indigo-400 border-indigo-500/30 bg-indigo-500/5',
      'text-emerald-400 border-emerald-500/30 bg-emerald-500/5',
      'text-pink-400 border-pink-500/30 bg-pink-500/5',
      'text-cyan-400 border-cyan-500/30 bg-cyan-500/5',
      'text-amber-400 border-amber-500/30 bg-amber-500/5'
    ];
    return colors[index % colors.length];
  };

  const getGlossGlow = (index: number) => {
    const glows = [
      'shadow-indigo-500/10',
      'shadow-emerald-500/10',
      'shadow-pink-500/10',
      'shadow-cyan-500/10',
      'shadow-amber-500/10'
    ];
    return glows[index % glows.length];
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" id="skill-orbit-section">
      {/* Holographic Radar Visualizer (Left) */}
      <div className="col-span-1 lg:col-span-6 flex justify-center items-center relative aspect-square max-w-md mx-auto w-full">
        {/* Radar concentric circular trails */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-full h-full rounded-full border border-white/5 orbit-path animate-pulse" />
          <div className="w-4/5 h-4/5 absolute rounded-full border border-white/5 border-dashed" />
          <div className="w-3/5 h-3/5 absolute rounded-full border border-white/5" />
          <div className="w-2/5 h-2/5 absolute rounded-full border border-cyber-purple/10" />
        </div>

        {/* Central Glowing Nucleus */}
        <div className="absolute z-20 flex flex-col items-center justify-center p-4 bg-gray-950/90 rounded-full border border-white/10 w-32 h-32 text-center shadow-lg shadow-cyber-purple/20">
          <Cpu className="w-6 h-6 text-cyber-purple mb-1 animate-pulse" />
          <span className="font-display font-medium text-[10px] tracking-wider text-gray-400">CORE FOCUS</span>
          <span className="font-mono text-xs font-semibold text-white mt-0.5">COMMUNICATION</span>
        </div>

        {/* Orbit Category Satellite Buttons */}
        {categories.map((cat, idx) => {
          // Math positioning satelittes evenly on interactive circle bounds
          const angle = (idx * (360 / categories.length) * Math.PI) / 180;
          const radius = 145; // Pixels distance from center
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          const isActive = activeIndex === idx;

          return (
            <motion.button
              key={cat.title}
              className={`absolute z-30 flex items-center justify-center w-14 h-14 rounded-full border transition-all duration-300 ${
                isActive 
                  ? 'border-cyber-purple bg-cyber-purple/20 text-white shadow-lg shadow-cyber-purple/30 scale-110'
                  : 'border-white/10 bg-gray-950/80 text-gray-400 hover:border-white/25 hover:text-white hover:scale-105'
              }`}
              style={{
                x: x,
                y: y,
              }}
              whileHover={{ scale: 1.15 }}
              onClick={() => setActiveIndex(idx)}
              title={cat.title}
              id={`skill-satellite-${idx}`}
            >
              {getIcon(cat.iconName, "w-6 h-6")}

              {/* Orbital tiny locator line linking to core */}
              <div 
                className={`absolute w-[1px] h-32 bottom-full origin-bottom rotate-[180deg] bg-gradient-to-t pointer-events-none opacity-40 ${
                  isActive ? 'from-cyber-purple to-transparent opacity-80' : 'from-white/5 to-transparent'
                }`}
                style={{
                  transform: `rotate(${idx * (360 / categories.length) + 90}deg)`,
                  height: `${radius - 30}px`,
                }}
              />
            </motion.button>
          );
        })}

        {/* Tech Ambient Data Grid Ring */}
        <div className="absolute w-22 h-22 rounded-full border border-cyber-blue/10 animate-spin" style={{ animationDuration: '40s' }} />
      </div>

      {/* Futuristic Tactical Digital Readout Console (Right) */}
      <div className="col-span-1 lg:col-span-6 flex flex-col justify-center">
        <div className="text-left mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-xs text-cyber-purple uppercase tracking-widest font-semibold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-cyber-purple animate-ping inline-block" />
              SYSTEM READOUT // SPECTRUM
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="glass-panel p-6 rounded-2xl relative border-l-2 border-l-cyber-purple shadow-xl"
              id="skill-readout-panel"
            >
              {/* Grid micro coordinates background */}
              <div className="absolute top-3 right-4 font-mono text-[9px] text-gray-600 select-none">
                0x8F9B // UNIT_{activeIndex + 1}
              </div>

              <div className="flex items-center gap-3 mb-5">
                <div className={`p-2.5 rounded-xl border ${getSubcolor(activeIndex)} ${getGlossGlow(activeIndex)}`}>
                  {getIcon(categories[activeIndex].iconName, "w-6 h-6")}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-white">
                    {categories[activeIndex].title}
                  </h3>
                  <p className="font-mono text-[10px] text-cyber-blue tracking-wider">
                    MODULE ACTIVE // PARSED CREDENTIALS
                  </p>
                </div>
              </div>

              {/* Skill Pill badges with glowing triggers */}
              <div className="flex flex-wrap gap-2.5">
                {categories[activeIndex].skills.map((skill, sIdx) => (
                  <motion.div
                    key={skill}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/5 hover:border-white/10 text-xs sm:text-sm text-gray-300 hover:text-white transition-all duration-300"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: sIdx * 0.05 }}
                    whileHover={{ scale: 1.03, backgroundColor: 'rgba(255, 255, 255, 0.06)' }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyber-blue mr-1" />
                    {skill}
                  </motion.div>
                ))}
              </div>

              {/* Interactive micro prompt simulation footer */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-[10px] text-gray-400">
                  <Eye className="w-3.5 h-3.5 text-cyber-purple" />
                  <span>ISO 14001, 45001, 31000 SYNCED</span>
                </div>
                <span className="font-mono text-[9px] text-cyber-purple uppercase tracking-tight">
                  verified profile
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
