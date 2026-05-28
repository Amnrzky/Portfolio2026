import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Calendar, Briefcase, Award, TrendingUp, Sparkles, Building2 } from 'lucide-react';
import { Project } from '../types';

interface ExperienceTimelineProps {
  projects: Project[];
}

export default function ExperienceTimeline({ projects }: ExperienceTimelineProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const nextProject = () => {
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  const prevProject = () => {
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  // Color theme generator based on project category
  const getCategoryStyles = (category: string) => {
    switch (category) {
      case 'Communication':
        return {
          glow: 'from-indigo-500/10 to-blue-500/5 border-indigo-500/25',
          text: 'text-indigo-400',
          badge: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
          radialGlow: 'rgba(99, 102, 241, 0.15)'
        };
      case 'Branding':
        return {
          glow: 'from-pink-500/10 to-rose-500/5 border-pink-500/25',
          text: 'text-pink-400',
          badge: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
          radialGlow: 'rgba(236, 72, 153, 0.15)'
        };
      case 'Sustainability':
        return {
          glow: 'from-emerald-500/10 to-teal-500/5 border-emerald-500/25',
          text: 'text-emerald-400',
          badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
          radialGlow: 'rgba(16, 185, 129, 0.15)'
        };
      case 'Marketing':
      default:
        return {
          glow: 'from-cyan-500/10 to-blue-500/5 border-cyan-500/25',
          text: 'text-cyan-400',
          badge: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
          radialGlow: 'rgba(6, 182, 212, 0.15)'
        };
    }
  };

  return (
    <div className="relative w-full" id="experience-parallax-section">
      {/* Outer Horizontal Nav bar */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h3 className="font-display font-medium text-xl sm:text-2xl text-white">
            Milestones & Executive Projects
          </h3>
        </div>
        
        {/* Navigation buttons */}
        <div className="flex gap-2.5 z-20">
          <motion.button
            onClick={prevProject}
            className="w-10 h-10 rounded-full flex items-center justify-center border border-white/10 hover:border-white/20 bg-gray-950 text-gray-300 hover:text-white transition-all cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Previous Project"
            id="timeline-prev-btn"
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>
          <motion.button
            onClick={nextProject}
            className="w-10 h-10 rounded-full flex items-center justify-center border border-white/10 hover:border-white/20 bg-gray-950 text-gray-300 hover:text-white transition-all cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Next Project"
            id="timeline-next-btn"
          >
            <ChevronRight className="w-5 h-5 animate-pulse" />
          </motion.button>
        </div>
      </div>

      {/* Slide hint indicator for touch devices */}
      <div className="flex justify-start mb-2">
        <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest animate-pulse">
          ← Drag or Swipe Cards Left/Right to explore milestones → (Geser Kartu untuk Berpindah)
        </span>
      </div>

      {/* Main Slide Carousel stage */}
      <div ref={containerRef} className="relative w-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100, filter: 'blur(10px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, x: -100, filter: 'blur(10px)' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.4}
            onDragEnd={(event, info) => {
              if (info.offset.x < -60) {
                nextProject();
              } else if (info.offset.x > 60) {
                prevProject();
              }
            }}
            className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch cursor-grab active:cursor-grabbing select-none"
            id={`experience-slide-${currentIndex}`}
          >
            {/* Project Hologram Widget & Analytics Metrics (Left) */}
            <div className="col-span-1 lg:col-span-5 flex flex-col justify-between p-6 rounded-2xl glass-panel relative overflow-hidden border border-white/5 min-h-[350px]">
              {/* Dynamic decorative backdrop radial spot */}
              <div 
                className="absolute inset-0 pointer-events-none opacity-30 select-none animate-pulse"
                style={{
                  background: `radial-gradient(circle 280px at 50% 50%, ${getCategoryStyles(projects[currentIndex].category).radialGlow}, transparent 80%)`
                }}
              />

              {/* Card Header metadata */}
              <div className="relative z-10">
                <div className="flex justify-between items-start gap-4 mb-4">
                  <span className={`text-[10px] sm:text-xs font-mono font-semibold tracking-wider px-2.5 py-1 rounded-full border ${getCategoryStyles(projects[currentIndex].category).badge}`}>
                    {projects[currentIndex].category.toUpperCase()}
                  </span>
                  <span className="font-mono text-xs text-gray-500 font-semibold tracking-wide">
                    {projects[currentIndex].period}
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <Briefcase className="w-4 h-4 text-cyber-purple" />
                  <p className="font-mono text-xs text-gray-400 font-medium">
                    {projects[currentIndex].role}
                  </p>
                </div>

                <h4 className="font-display font-semibold text-lg sm:text-2xl text-white tracking-tight leading-tight">
                  {projects[currentIndex].title}
                </h4>

                <div className="flex items-center gap-1.5 mt-3 text-sm text-gray-400 font-semibold">
                  <Building2 className="w-4 h-4 text-cyber-blue" />
                  <span>{projects[currentIndex].company}</span>
                </div>
              </div>

              {/* 3D Mockup Hologram Analytics Panel */}
              <div className="relative z-10 mt-8 p-4 rounded-xl bg-gray-950/70 border border-white/5 font-mono text-[11px] space-y-2">
                <div className="flex justify-between border-b border-white/5 pb-1 text-gray-500">
                  <span>METRIC_LABEL</span>
                  <span>SYSTEM_VALUE</span>
                </div>
                {projects[currentIndex].metrics.map((metric, idx) => (
                  <div key={idx} className="flex justify-between items-center text-gray-300">
                    <span className="flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-cyber-blue" />
                      KPI_0{idx + 1}
                    </span>
                    <span className="font-semibold text-white">{metric}</span>
                  </div>
                ))}
              </div>

              {/* Subtle background overlay coordinate label */}
              <div className="absolute bottom-3 right-4 font-mono text-[9px] text-gray-700 select-none">
                COORD // 0x{currentIndex * 13 + 4}A
              </div>
            </div>

            {/* Deep Project Details & Parallax Highlights (Right) */}
            <div className="col-span-1 lg:col-span-7 flex flex-col justify-center p-8 rounded-2xl bg-gray-900/40 border border-white/5 relative">
              
              {/* Giant Background Parallax Metric Label */}
              <div className="absolute top-0 right-8 -translate-y-12 select-none pointer-events-none opacity-[0.02] font-display font-extrabold text-[120px] tracking-tighter text-white">
                {projects[currentIndex].highlight.split(' ')[0]}
              </div>

              <div className="relative z-10 space-y-6">
                <div>
                  <h5 className="font-mono text-xs text-cyber-purple tracking-widest uppercase mb-1.5 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-cyber-purple animate-pulse" />
                    Project Summary
                  </h5>
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-sans">
                    {projects[currentIndex].description}
                  </p>
                </div>

                <div className="space-y-3.5 pt-4 border-t border-white/5">
                  <h5 className="font-mono text-xs text-cyber-blue tracking-widest uppercase mb-2 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-cyber-blue" />
                    Key Milestones Accomplished
                  </h5>
                  <ul className="space-y-3">
                    {projects[currentIndex].details.map((detail, idx) => (
                      <motion.li
                        key={idx}
                        className="flex items-start gap-3.5 text-xs sm:text-sm text-gray-400 leading-relaxed"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 + idx * 0.1 }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyber-purple mt-2 flex-shrink-0" />
                        <span>{detail}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {projects[currentIndex].links && projects[currentIndex].links.length > 0 && (
                  <div className="pt-4 border-t border-white/5 relative z-30 pointer-events-auto">
                    <h5 className="font-mono text-xs text-[#06b6d4] tracking-widest uppercase mb-2 flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5 text-[#06b6d4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                      </svg>
                      Hasil Kerja / Tautan Portofolio (Click to Open)
                    </h5>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {projects[currentIndex].links.map((link, lIdx) => (
                        <a
                          key={lIdx}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-cyber-blue/10 hover:bg-cyber-blue/20 border border-cyber-blue/20 text-[10.5px] sm:text-xs text-white transition-all flex items-center gap-1.5 hover:scale-[1.03] font-mono select-text"
                          onClick={(e) => {
                            e.stopPropagation(); // prevent carousel drag interference
                          }}
                        >
                          {link.label}
                          <svg className="w-3.5 h-3.5 ml-0.5 text-cyber-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dynamic bottom index indicator dots */}
        <div className="flex gap-2 justify-center mt-6">
          {projects.map((_, idx) => (
            <button
              key={idx}
              className={`w-6 h-[3px] rounded-full transition-all duration-300 ${
                currentIndex === idx ? 'bg-cyber-purple w-12' : 'bg-white/10 hover:bg-white/20'
              }`}
              onClick={() => setCurrentIndex(idx)}
              title={`View Project ${idx + 1}`}
              id={`timeline-indicator-dot-${idx}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
