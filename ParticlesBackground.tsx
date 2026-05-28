import { useEffect, useRef } from 'react';

export default function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle class definition
    class Particle {
      x: number;
      y: number;
      size: number;
      baseX: number;
      baseY: number;
      density: number;
      speedX: number;
      speedY: number;
      color: string;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 0.8;
        this.baseX = this.x;
        this.baseY = this.y;
        this.density = Math.random() * 30 + 10;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;

        // Give a few particles neon cyan or violet hues, default is faint gray/white
        const prob = Math.random();
        if (prob > 0.95) {
          this.color = 'rgba(139, 92, 246, 0.6)'; // violet
        } else if (prob > 0.90) {
          this.color = 'rgba(6, 182, 212, 0.6)'; // cyan
        } else {
          this.color = 'rgba(255, 255, 255, 0.15)';
        }
      }

      update(mouseX: number, mouseY: number, isMouseIn: boolean) {
        // Simple drifting movement
        this.x += this.speedX;
        this.y += this.speedY;

        // Wrap around screen boundaries
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;

        // Cursor attraction/repulsion
        if (isMouseIn) {
          const dx = mouseX - this.x;
          const dy = mouseY - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const forceDirectionX = dx / distance;
          const forceDirectionY = dy / distance;

          const maxDistance = 160;
          if (distance < maxDistance) {
            const force = (maxDistance - distance) / maxDistance;
            this.x += forceDirectionX * force * 1.5;
            this.y += forceDirectionY * force * 1.5;
          }
        }
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    // Generate particle state arrays
    const totalParticles = Math.min(Math.floor((width * height) / 9000), 120);
    const particles: Particle[] = [];
    for (let i = 0; i < totalParticles; i++) {
      particles.push(new Particle());
    }

    const mouse = {
      x: 0,
      y: 0,
      isIn: false,
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.isIn = true;
    };

    const handleMouseLeave = () => {
      mouse.isIn = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Interactive Core Loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Render glowing spot gradients around mouse cursor in canvas for ultimate performance integration
      if (mouse.isIn) {
        const gradient = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          180
        );
        gradient.addColorStop(0, 'rgba(139, 92, 246, 0.05)');
        gradient.addColorStop(0.5, 'rgba(6, 182, 212, 0.02)');
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 180, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw lines between closely adjacent particles (Awwwards star linkage)
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const maxConnectDist = 120;
          if (dist < maxConnectDist) {
            const alpha = (maxConnectDist - dist) / maxConnectDist * 0.12;
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Update and draw particles
      particles.forEach((p) => {
        p.update(mouse.x, mouse.y, mouse.isIn);
        p.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-10 bg-transparent"
      id="cosmic-canvas"
    />
  );
}
