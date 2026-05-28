import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  ChevronDown, 
  MapPin, 
  Compass, 
  Sliders, 
  Globe2, 
  Clock, 
  Award, 
  FileCheck, 
  Cpu, 
  Sparkles,
  Link2,
  BookOpen
} from 'lucide-react';

// Structured project modular imports
import LoadingScreen from './components/LoadingScreen';
import ParticlesBackground from './components/ParticlesBackground';
import ThreeDCard from './components/ThreeDCard';
import SkillOrbit from './components/SkillOrbit';
import ExperienceTimeline from './components/ExperienceTimeline';
import CertificationsGrid from './components/CertificationsGrid';
import ContactConsole from './components/ContactConsole';
import MouseTracker from './components/MouseTracker';
import { AnimatedCounter } from './components/AnimatedCounter';

import { 
  personalInfo, 
  stats, 
  projectsData, 
  skillsData, 
  certificationsData, 
  educationData 
} from './data';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('Home');
  const [utcTime, setUtcTime] = useState('');
  const [typedTitle, setTypedTitle] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Dynamic scroll depth tracker for the viewport top progress indicator
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      } else {
        setScrollProgress(0);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger initial calculation
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const typewriterPhrases = [
    'DIGITAL MARKETING SPECIALIST',
    'CORPORATE COMMUNICATION SPECIALIST',
    'CORPORATE SOCIAL RESPONSIBILITY',
    'AI ENTHUSIAST'
  ];

  // Dynamic system clock updating in real-time UTC
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setUtcTime(now.toUTCString().replace('GMT', 'UTC'));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Premium typewriter sequence loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentPhrase = typewriterPhrases[wordIdx];

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedTitle(currentPhrase.substring(0, typedTitle.length - 1));
        setTypingSpeed(45);
      }, typingSpeed);
    } else {
      timer = setTimeout(() => {
        setTypedTitle(currentPhrase.substring(0, typedTitle.length + 1));
        setTypingSpeed(90);
      }, typingSpeed);
    }

    if (!isDeleting && typedTitle === currentPhrase) {
      // Pause on full word
      timer = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && typedTitle === '') {
      setIsDeleting(false);
      setWordIdx((prev) => (prev + 1) % typewriterPhrases.length);
    }

    return () => clearTimeout(timer);
  }, [typedTitle, isDeleting, wordIdx, typingSpeed]);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Loading cinematic sequence gating the workspace with entry/exit AnimatePresence */}
      <AnimatePresence mode="popLayout">
        {isLoading && (
          <motion.div key="loading-page">
            <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative min-h-screen bg-[#050505] text-gray-200 noise-overlay overflow-x-hidden selection:bg-cyber-purple/30 pb-16"
          >
            {/* Slim Premium Scroll Progress Bar */}
            <div className="fixed top-0 left-0 right-0 h-[3px] bg-white/[0.02] z-[100] pointer-events-none select-none">
              <div 
                className="h-full bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink shadow-[0_0_10px_rgba(34,211,238,0.5)] transition-[width] duration-75 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>

            {/* Integrated interactive floating particle web background */}
            <ParticlesBackground />
            
            {/* Micro mouse tracker elements (lagging aura & point) on desktop */}
            <MouseTracker />

            {/* Glowing background strategic aesthetic spotlight centers */}
            <div className="absolute top-10 left-10 w-[450px] h-[450px] rounded-full glow-spot-indigo pointer-events-none select-none z-0" />
            <div className="absolute top-[40vh] right-12 w-[350px] h-[350px] rounded-full glow-spot-cyan pointer-events-none select-none z-0" />
            <div className="absolute bottom-40 left-12 w-[400px] h-[400px] rounded-full glow-spot-pink pointer-events-none select-none z-0" />

            {/* STICKY HEADER NAV BAR */}
            <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/5" id="navigation-bar">
              <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
                
                {/* Branding initial monogram with tech bracket labels */}
                <div 
                  className="flex items-center gap-3.5 cursor-pointer"
                  onClick={() => scrollToSection('home-hero-anchor')}
                >
                  <div className="w-8 h-8 bg-gradient-to-tr from-cyber-blue to-cyber-purple rounded-sm rotate-45 flex items-center justify-center shadow-lg shadow-cyber-purple/20 transition-transform duration-550 hover:rotate-135">
                    <span className="text-white font-sans font-black text-[10px] -rotate-45 select-none">AR</span>
                  </div>
                  <div className="hidden sm:block">
                    <span className="font-display font-semibold text-xs tracking-wide text-white block">
                      AMIN RIZKI
                    </span>
                    <span className="font-mono text-[9px] text-cyber-blue tracking-tight block">
                      S1 ILMU KOMUNIKASI // S.I.KOM
                    </span>
                  </div>
                </div>

                {/* Main desktop & mobile quick-jump horizontal nodes list */}
                <nav className="flex items-center gap-3 sm:gap-6 font-mono text-[#fafafa] select-none overflow-x-auto max-w-[55%] sm:max-w-none scrollbar-none pr-1">
                  {[
                    { label: 'HOME', anchor: 'home-hero-anchor' },
                    { label: 'ABOUT', anchor: 'about-me-anchor' },
                    { label: 'SKILLS', anchor: 'skills-orbit-anchor' },
                    { label: 'PROJECTS', anchor: 'experience-parallax-anchor' },
                    { label: 'CERTIFICATIONS', anchor: 'certifications-anchor' },
                    { label: 'CONTACT', anchor: 'contact-anchor' }
                  ].map((tab) => (
                    <button
                      key={tab.label}
                      onClick={() => {
                        setActiveTab(tab.label);
                        scrollToSection(tab.anchor);
                      }}
                      className={`relative py-1 cursor-pointer transition-colors text-[9px] sm:text-xs tracking-wider shrink-0 ${
                        activeTab === tab.label ? 'text-white font-medium' : 'text-gray-400 hover:text-white'
                      }`}
                      id={`header-nav-${tab.label}`}
                    >
                      {tab.label}
                      {activeTab === tab.label && (
                        <motion.div
                          layoutId="activeNavIndicator"
                          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-cyber-purple to-cyber-blue"
                          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                        />
                      )}
                    </button>
                  ))}
                </nav>

                {/* Right localized online indicator dashboard */}
                <div className="flex items-center gap-4 shrink-0">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/5 font-mono text-[9px] sm:text-[10px] text-gray-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-ping" />
                    <span className="hidden sm:inline">STATUS // </span> OPEN TO COLLABORATION
                  </div>
                </div>

              </div>
            </header>

            {/* DYNAMIC AMBIENT COORDINATES SIDE BAR GRID */}
            <div className="hidden xl:flex fixed left-6 bottom-16 flex-col items-center gap-6 z-30 pointer-events-none select-none">
              <span className="font-mono text-[9px] tracking-widest text-gray-500 transform -rotate-90 origin-bottom mb-10 w-28 text-center bg-[#050505]/40 py-1 rounded inline-block backdrop-blur-sm border border-white/5">
                UTC TIME CLOCK //
              </span>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-gray-950/60 border border-white/5 backdrop-blur-md">
                <Clock className="w-3.5 h-3.5 text-cyber-purple" />
                <span className="font-mono text-[9.5px] font-semibold text-gray-300">{utcTime ? utcTime.split(' ')[4] : '00:00:00'}</span>
              </div>
            </div>

            <div className="hidden xl:flex fixed right-6 bottom-16 flex-col items-center gap-6 z-30 pointer-events-none select-none">
              <span className="font-mono text-[9px] tracking-widest text-cyber-blue transform rotate-90 origin-bottom w-28 text-center bg-[#050505]/40 py-1 rounded inline-block backdrop-blur-sm border border-white/5">
                COORD: BANJARMASIN
              </span>
            </div>

            {/* MAIN PORTFOLIO SHELL */}
            <main className="max-w-7xl mx-auto px-4 sm:px-8 relative z-20 space-y-28 sm:space-y-40">
              
              {/* SECTION 1: HERO SECTION */}
              <section 
                id="home-hero-anchor" 
                className="min-h-[85vh] flex flex-col justify-center items-center text-center relative pt-8 pb-12"
              >
                {/* 3D FLOATING BACKGROUND GEOMETRIC ELEMENTS - move following coordinates */}
                <motion.div 
                  className="absolute top-1/4 -left-12 w-20 h-20 rounded-xl bg-gradient-to-tr from-cyber-purple/10 to-transparent border border-cyber-purple/20 hidden md:block"
                  animate={{
                    y: [0, -25, 0],
                    rotate: [0, 45, 0],
                  }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                />
                
                <motion.div 
                  className="absolute bottom-1/4 -right-12 w-24 h-24 rounded-full bg-gradient-to-bl from-cyber-blue/10 to-transparent border border-cyber-blue/25 hidden md:block"
                  animate={{
                    y: [0, 30, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 9,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                />

                {/* Core Title Stack */}
                <div className="relative max-w-4xl space-y-4 mt-6">
                  
                  {/* Giant Brand Name display typography with Light Gradient overlays from Professional Polish theme */}
                  <h2 className="font-display text-[46px] sm:text-[72px] md:text-[96px] leading-[0.85] font-black tracking-tighter mb-4 text-white">
                    M. AMIN<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/85 to-white/40">RIZKI,</span><br />
                    <span className="text-cyber-blue italic">S.I.KOM_</span>
                  </h2>

                  {/* Dynamic typewriter credentials layout */}
                  <div className="h-10 flex items-center justify-center">
                    <span className="font-mono text-xs sm:text-lg text-cyber-blue font-bold tracking-widest relative">
                      {typedTitle}
                      <span className="w-[2px] h-[15px] sm:h-[22px] bg-cyber-pink inline-block ml-1 animate-pulse" />
                    </span>
                  </div>

                  {/* Short descriptive layout */}
                  <p className="max-w-3xl mx-auto text-gray-300 text-xs sm:text-sm md:text-base font-sans font-light leading-relaxed pt-2 px-4 text-justify sm:text-center">
                    Di era ketika perhatian datang hanya dalam hitungan detik, saya membantu brand, institusi, dan tokoh publik menciptakan dampak yang benar-benar terasa. Berbekal pengalaman menghasilkan audience growth 400%+, gross revenue Rp1,2 miliar+, serta membangun komunikasi publik dengan tingkat penyelesaian aduan 98% tepat waktu, saya memadukan strategi digital, komunikasi, dan pendekatan manusia untuk membangun kepercayaan, memperkuat reputasi, dan menghubungkan pesan dengan orang yang tepat. Bagi saya, komunikasi bukan sekadar terlihat ramai, tetapi tentang menciptakan hasil nyata yang diingat, dipercaya, dan memberi pengaruh jangka panjang.
                  </p>

                </div>

                {/* Direct Dashboard numerical stats panel */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl mt-16 sm:mt-24 pt-8 border-t border-white/5">
                  {stats.map((stat, sIdx) => (
                    <motion.div 
                      key={stat.id}
                      className="text-center p-3 rounded-xl bg-white/[0.01]"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + sIdx * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="font-display font-bold text-2xl sm:text-4xl text-white block">
                        <AnimatedCounter value={stat.value} />
                      </span>
                      <span className="font-mono text-[9px] sm:text-[10px] text-gray-500 uppercase tracking-widest block mt-0.5">
                        {stat.label}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Action CTAs - 3 Link buttons directly to WhatsApp, Drive CV and LinkedIn - relocated below stats */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10 md:mt-12 w-full max-w-4xl z-30 relative pointer-events-auto">
                  <a
                    href="https://wa.me/6281257782375"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs sm:text-sm font-mono tracking-widest font-semibold flex items-center justify-center gap-2.5 transition-all shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 hover:brightness-110 cursor-pointer"
                  >
                    HUBUNGI SAYA AT WA
                    <ArrowRight className="w-4 h-4 text-white" />
                  </a>

                  <a
                    href="https://drive.google.com/drive/folders/1RdE6WGU5E18YLI9qBoKlpt5-Pi2gXtYh?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyber-purple to-cyber-blue text-white text-xs sm:text-sm font-mono tracking-widest font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyber-purple/10 hover:shadow-cyber-purple/20 hover:brightness-110 cursor-pointer"
                  >
                    DOWNLOAD CV
                  </a>
                  
                  <a
                    href="https://www.linkedin.com/in/m-amin-rizki/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 rounded-xl border border-white/10 hover:border-white/20 bg-white/[0.02] text-xs sm:text-sm font-mono tracking-widest font-semibold text-gray-300 hover:text-white transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    LINKEDIN
                  </a>
                </div>

                {/* Bottom section skip suggestion pointer */}
                <div 
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer opacity-60 hover:opacity-100 transition-opacity"
                  onClick={() => scrollToSection('about-me-anchor')}
                >
                  <span className="font-mono text-[9px] tracking-widest uppercase">System Scroll Down</span>
                  <ChevronDown className="w-4 h-4 text-cyber-purple animate-bounce" />
                </div>

              </section>

              {/* SECTION 2: ABOUT ME & ACADEMICS */}
              <section id="about-me-anchor" className="scroll-mt-20">
                <div className="relative text-center mb-12">
                  <span className="font-mono text-xs text-cyber-purple uppercase tracking-widest block mb-1">
                    01 // SYNOPSIS
                  </span>
                  <h3 className="font-display font-medium text-2xl sm:text-3xl text-white">
                    Executive Profile & Education
                  </h3>
                  <div className="w-12 h-1 bg-gradient-to-r from-cyber-purple to-cyber-blue mx-auto mt-3 rounded-full" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-6">
                  {/* 3D TILT EFFECT CARD PORTFOLIO (Left) */}
                  <ThreeDCard className="col-span-1 lg:col-span-7" id="about-me-3d-card">
                    <div className="p-6 sm:p-8 space-y-6 flex flex-col justify-between h-full">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <Compass className="w-5 h-5 text-cyber-purple animate-pulse" />
                          <h4 className="font-display font-semibold text-lg sm:text-xl text-white">
                            Turning Ideas Into Impact, Not Just Content
                          </h4>
                        </div>
                        <p className="text-gray-300 text-xs sm:text-sm font-sans leading-relaxed text-justify">
                          Saya percaya komunikasi yang bagus bukan cuma soal viral atau ramai di timeline, tapi soal bagaimana sebuah pesan bisa dipercaya, diingat, lalu memberi dampak nyata.
                        </p>
                        <p className="text-gray-300 text-xs sm:text-sm font-sans leading-relaxed text-justify">
                          Berangkat dari pengalaman di digital marketing, corporate communication, political branding, hingga community development, saya terbiasa membangun strategi yang menghubungkan brand, institusi, dan audiens secara lebih manusiawi. Mulai dari meningkatkan audience growth 400%+, menghasilkan gross revenue Rp1,2 miliar+, sampai mengelola komunikasi publik dengan tingkat penyelesaian aduan 98% tepat waktu, semua saya kerjakan dengan pendekatan yang kreatif, berbasis data, dan tetap dekat dengan kebutuhan orang di balik layar.
                        </p>
                        <p className="text-gray-400 text-xs sm:text-sm font-sans leading-relaxed italic text-justify">
                          Karena di balik setiap angka, selalu ada cerita, kepercayaan, dan pengaruh yang sedang dibangun.
                        </p>
                      </div>

                      {/* Small visual items highlighting coordinates */}
                      <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/5 font-mono text-[10px] sm:text-xs text-gray-500">
                        <div>
                          <span className="block text-gray-600 uppercase font-semibold">LOCALE</span>
                          <span className="text-gray-300 flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3.5 h-3.5 text-cyber-blue" />
                            BANJARMASIN, INDONESIA
                          </span>
                        </div>
                        <div>
                          <span className="block text-gray-600 uppercase font-semibold">REPRESENTATIVE CODES</span>
                          <span className="text-gray-300 mt-0.5 block">S1 ILMU KOMUNIKASI</span>
                        </div>
                      </div>
                    </div>
                  </ThreeDCard>

                  {/* Academic Details Frame (Right) */}
                  <div className="col-span-1 lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-gray-900/40 border border-white/5 flex flex-col justify-between relative" id="academics-panel">
                    
                    {/* Background watermark badge */}
                    <div className="absolute top-4 right-4 pointer-events-none select-none">
                      <BookOpen className="w-12 h-12 text-white/[0.02]" />
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-2.5 mb-2">
                        <Award className="w-5 h-5 text-cyber-blue" />
                        <h4 className="font-display font-semibold text-base sm:text-lg text-white">
                          Academic Foundations
                        </h4>
                      </div>

                      <div>
                        <span className="font-mono text-[9px] text-[#06b6d4] font-semibold tracking-wider block">
                          UNIVERSITAS LAMBUNG MANGKURAT
                        </span>
                        <h5 className="font-display font-medium text-xs sm:text-sm text-gray-100 mt-0.5">
                          {educationData.degree}
                        </h5>
                        <p className="font-mono text-[10px] text-gray-500 font-medium">
                          Concentration: {educationData.concentration}
                        </p>
                      </div>

                      <ul className="space-y-3.5 pt-4 border-t border-white/5 text-[11.5px] sm:text-xs text-gray-400">
                        {educationData.achievements.map((item, idX) => (
                          <li key={idX} className="flex gap-2.5 items-start">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyber-purple mt-1.5 flex-shrink-0" />
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Honor GPA indicator */}
                    <div className="mt-8 p-3 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between">
                      <span className="font-mono text-[10px] text-gray-500 font-semibold uppercase">CREDENTIAL GPA STATUS</span>
                      <span className="font-mono text-xs text-cyber-blue font-bold">LULUS IPK: 3.42</span>
                    </div>

                  </div>
                </div>

              </section>

              {/* SECTION 3: SKILLS ORBITAL RADAR */}
              <section id="skills-orbit-anchor" className="scroll-mt-20">
                <div className="relative text-center mb-12">
                  <span className="font-mono text-xs text-cyber-purple uppercase tracking-widest block mb-1">
                    02 // EXPERTISE SPECTRUM
                  </span>
                  <h3 className="font-display font-medium text-2xl sm:text-3xl text-white">
                    Core Competencies
                  </h3>
                  <div className="w-12 h-1 bg-gradient-to-r from-cyber-purple to-cyber-blue mx-auto mt-3 rounded-full" />
                </div>

                <div className="pt-6">
                  <SkillOrbit categories={skillsData} />
                </div>
              </section>

              {/* SECTION 4: HORIZONTAL EXPERIENCE TIMELINE & PROJECTS */}
              <section id="experience-parallax-anchor" className="scroll-mt-20">
                <div className="relative text-center mb-12">
                  <span className="font-mono text-xs text-[#06b6d4] uppercase tracking-widest block mb-1">
                    03 // HISTORICAL MILESTONES
                  </span>
                  <h3 className="font-display font-medium text-2xl sm:text-3xl text-white">
                    Work Experience
                  </h3>
                  <div className="w-12 h-1 bg-gradient-to-r from-cyber-blue to-[#10b981] mx-auto mt-3 rounded-full" />
                </div>

                <div className="pt-6">
                  <ExperienceTimeline projects={projectsData} />
                </div>
              </section>

              {/* SECTION 5: SEARCHABLE CREDENTIAL LICENSE GRILL */}
              <section id="certifications-anchor" className="scroll-mt-20">
                <div className="relative text-center mb-12">
                  <span className="font-mono text-xs text-cyber-purple uppercase tracking-widest block mb-1">
                    04 // LICENSE DIRECTORIES
                  </span>
                  <h3 className="font-display font-medium text-2xl sm:text-3xl text-white">
                    Verified Professional Certifications
                  </h3>
                  <div className="w-12 h-1 bg-gradient-to-r from-cyber-purple to-cyber-blue mx-auto mt-3 rounded-full" />
                </div>

                <div className="pt-6">
                  <CertificationsGrid certs={certificationsData} />
                </div>
              </section>

              {/* SECTION 7: CONTACT TERMINAL CONSOLE */}
              <section id="contact-anchor" className="scroll-mt-20 pb-16">
                <div className="relative text-center mb-12">
                  <span className="font-mono text-xs text-cyber-purple uppercase tracking-widest block mb-1">
                    05 // INTEGRATIONS CHANNEL
                  </span>
                  <h3 className="font-display font-medium text-2xl sm:text-3xl text-white">
                    Establish Communication Link
                  </h3>
                  <div className="w-12 h-1 bg-gradient-to-r from-cyber-purple to-cyber-blue mx-auto mt-3 rounded-full" />
                </div>

                <div className="pt-6">
                  <ContactConsole />
                </div>
              </section>

            </main>

            {/* SECURE SYSTEM FOOTER */}
            <footer className="border-t border-white/5 pt-12 mt-12 pb-6 text-gray-500 font-mono text-[10px] w-full bg-gray-950/20 relative z-30" id="main-footer">
              <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                
                {/* Branding copyright labels */}
                <div className="text-center md:text-left space-y-1">
                  <p className="text-gray-300 font-semibold font-display text-xs">
                    M. AMIN RIZKI, S.I.KOM
                  </p>
                  <p className="text-[9px] text-gray-400 leading-tight">
                    Digital Marketing Specialist, Corporate Communication Specialist, Corporate Social Responsibility
                  </p>
                </div>

                {/* Status directory */}
                <div className="flex flex-wrap justify-center gap-6 items-center text-gray-400 select-none">
                  <span className="hover:text-cyber-purple transition-colors cursor-pointer" onClick={() => scrollToSection('about-me-anchor')}>
                    01 // ABOUT
                  </span>
                  <span className="hover:text-cyber-purple transition-colors cursor-pointer" onClick={() => scrollToSection('skills-orbit-anchor')}>
                    02 // COMPETENCIES
                  </span>
                  <span className="hover:text-[#06b6d4] transition-colors cursor-pointer" onClick={() => scrollToSection('experience-parallax-anchor')}>
                    03 // MILESTONES
                  </span>
                  <span className="hover:text-cyber-purple transition-colors cursor-pointer" onClick={() => scrollToSection('certifications-anchor')}>
                    04 // LICENSES
                  </span>
                </div>

                {/* Core WA & LinkedIn floating action links */}
                <div className="flex items-center gap-3">
                  <a 
                    href="https://wa.me/6281257782375" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="px-3.5 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/25 border border-emerald-500/20 text-[#10b981] text-[10px] uppercase font-mono tracking-wider transition-all hover:scale-[1.03]"
                  >
                    WhatsApp Chat
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/m-amin-rizki/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="px-3.5 py-1.5 rounded-lg bg-[#06b6d4]/10 hover:bg-[#06b6d4]/25 border border-[#06b6d4]/20 text-[#06b6d4] text-[10px] uppercase font-mono tracking-wider transition-all hover:scale-[1.03]"
                  >
                    LinkedIn Link
                  </a>
                </div>

              </div>
            </footer>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
