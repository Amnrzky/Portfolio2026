@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Space Grotesk", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
  
  --color-cyber-purple: #a855f7;
  --color-cyber-blue: #22d3ee;
  --color-cyber-pink: #ec4899;
  --color-accent-teal: #a7f3d0;
  --color-dark-bg: #050505;
  --color-card-dark: #0a0a0c;
}

/* Base resets & custom smooth scrolling */
html, body {
  background-color: var(--color-dark-bg);
  color: #fafafa;
  scroll-behavior: smooth;
  font-family: var(--font-sans);
  overflow-x: hidden;
}

/* Hide default cursor on desktop when using custom follow particle, but keep default for interactivity fallback */
@media (min-width: 1024px) {
  .custom-cursor-active {
    cursor: none;
  }
}

/* Selection aesthetics */
::selection {
  background-color: rgba(168, 85, 247, 0.35);
  color: #ffffff;
}

/* Glassmorphism Presets inspired by Professional Polish code: bg-white/[0.03] border-white/10 */
.glass-panel {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: border-color 0.4s ease, box-shadow 0.4s ease;
}

.glass-panel:hover {
  border-color: rgba(34, 211, 238, 0.3);
}

.glass-panel-heavy {
  background: rgba(5, 5, 5, 0.85);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.glass-btn {
  background: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.glass-btn:hover {
  background: rgba(255, 255, 255, 0.09);
  border-color: rgba(34, 211, 238, 0.5);
  box-shadow: 0 0 25px rgba(34, 211, 238, 0.15);
}

/* Static Animated Noise effect overlay */
.noise-overlay {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.02'/%3E%3C/svg%3E");
}

/* Futuristic scrollbar customization */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: #050505;
}

::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(168, 85, 247, 0.4);
}

/* Custom gorgeous glow overlays corresponding to Drake.Studio theme specs */
.glow-spot-indigo {
  filter: blur(120px);
  opacity: 0.18;
  background: radial-gradient(circle, rgba(147, 51, 234, 0.25) 0%, transparent 70%);
}

.glow-spot-cyan {
  filter: blur(120px);
  opacity: 0.18;
  background: radial-gradient(circle, rgba(6, 182, 212, 0.25) 0%, transparent 70%);
}

.glow-spot-pink {
  filter: blur(100px);
  opacity: 0.14;
  background: radial-gradient(circle, rgba(236, 72, 153, 0.2) 0%, transparent 70%);
}

/* Custom orbit lines */
.orbit-path {
  border: 1px dashed rgba(255, 255, 255, 0.06);
}

/* Animated Gradient Borders using background-origin */
.animated-border {
  position: relative;
  border-radius: 12px;
  background: linear-gradient(#0a0a0c, #0a0a0c) padding-box,
              linear-gradient(to right, #a855f7, #22d3ee, #ec4899) border-box;
  border: 1px solid transparent;
}

