import { useEffect, useState, useRef } from 'react';

export default function MouseTracker() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  const trailRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Check if the device is a touch screen
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    // Make visible only on desktop
    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Animate the smooth lagging tracker particle
      if (trailRef.current) {
        trailRef.current.animate(
          [
            { left: `${e.clientX}px`, top: `${e.clientY}px` }
          ],
          { duration: 400, fill: 'forwards', easing: 'ease-out' }
        );
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.tagName === 'INPUT' || 
        target.tagName === 'TEXTAREA' || 
        target.tagName === 'SELECT' || 
        target.closest('.cursor-pointer') ||
        target.closest('a') ||
        target.closest('button');

      setIsHovered(!!isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    document.body.classList.add('custom-cursor-active');

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.body.classList.remove('custom-cursor-active');
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* High precision cursor point */}
      <div
        className={`fixed pointer-events-none z-[100] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-100 ease-out hidden lg:block ${
          isHovered ? 'bg-[#f43f5e] w-2.5 h-2.5 scale-125' : 'bg-[#8b5cf6] w-1.5 h-1.5'
        }`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
        id="precision-pointer"
      />

      {/* Lagging light aura particle */}
      <div
        ref={trailRef}
        className={`fixed pointer-events-none z-[99] -translate-x-1/2 -translate-y-1/2 rounded-full border hidden lg:block transition-all duration-300 ${
          isHovered 
            ? 'w-10 h-10 border-[#06b6d4]/40 bg-[#06b6d4]/5 scale-110' 
            : 'w-6 h-6 border-[#8b5cf6]/20 bg-transparent'
        }`}
        id="pointer-light-aura"
      />
    </>
  );
}
