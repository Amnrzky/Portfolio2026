import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';

interface ThreeDCardProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export default function ThreeDCard({ children, className = '', id }: ThreeDCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glowX, setGlowX] = useState(50);
  const [glowY, setGlowY] = useState(50);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate mouse position relative to card boundaries
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Convert to percentage values (-0.5 to 0.5)
    const normX = mouseX / width - 0.5;
    const normY = mouseY / height - 0.5;

    // Calculate dynamic rotation degrees
    const maxRotation = 12; // Maximum tilt angle
    const rotX = -normY * maxRotation;
    const rotY = normX * maxRotation;

    setRotateX(rotX);
    setRotateY(rotY);

    // Calculate glow highlight position percentages
    const pctX = (mouseX / width) * 100;
    const pctY = (mouseY / height) * 100;
    setGlowX(pctX);
    setGlowY(pctY);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
    setGlowX(50);
    setGlowY(50);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-all duration-300 ease-out preserve-3d cursor-pointer ${className}`}
      style={{
        perspective: '1000px',
      }}
      id={id}
    >
      <motion.div
        className="w-full h-full rounded-2xl glass-panel relative p-[1px] overflow-hidden"
        animate={{
          rotateX: rotateX,
          rotateY: rotateY,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 25,
          mass: 0.5,
        }}
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Dynamic inner shiny grid/gradient shadow effect */}
        <div 
          className="absolute inset-0 transition-opacity duration-500 rounded-2xl pointer-events-none"
          style={{
            background: `radial-gradient(circle 350px at ${glowX}% ${glowY}%, rgba(139, 92, 246, 0.12), transparent 80%)`,
            opacity: isHovered ? 1 : 0,
          }}
        />

        {/* Dynamic subtle white spotlight border effect */}
        <div 
          className="absolute inset-0 transition-opacity duration-300 pointer-events-none rounded-2xl"
          style={{
            background: `radial-gradient(circle 120px at ${glowX}% ${glowY}%, rgba(255, 255, 255, 0.12), transparent 90%)`,
            opacity: isHovered ? 0.8 : 0,
          }}
        />

        {/* Content Wrapper targeting 3D depth shift for inner items */}
        <div 
          className="relative rounded-2xl w-full h-full z-10"
          style={{
            transform: isHovered ? 'translateZ(30px)' : 'translateZ(0px)',
            transition: 'transform 0.3s ease-out',
          }}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}
