
import React, { useRef, useEffect } from 'react';
import { useTheme } from '../hooks/useTheme';

const Starfield: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const stars = Array.from({ length: 500 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.5,
      vx: Math.floor(Math.random() * 50) - 25,
      vy: Math.floor(Math.random() * 50) - 25,
    }));
    
    const mouse = { x: 0, y: 0 };
    const handleMouseMove = (event: MouseEvent) => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const starColor = theme === 'dark' ? 'white' : 'black';
      ctx.fillStyle = starColor;
      
      stars.forEach(star => {
        ctx.beginPath();
        
        let tx = star.x - (mouse.x - canvas.width / 2) * 0.02;
        let ty = star.y - (mouse.y - canvas.height / 2) * 0.02;
        
        if (tx < 0) tx = canvas.width;
        if (tx > canvas.width) tx = 0;
        if (ty < 0) ty = canvas.height;
        if (ty > canvas.height) ty = 0;
        
        ctx.arc(tx, ty, star.radius, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const animate = () => {
        draw();
        animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [theme]);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
};

export default Starfield;
