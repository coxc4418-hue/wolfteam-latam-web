import React, { useEffect, useRef } from 'react';

export const HeroCyberCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    const isMobile = width < 768;
    const emberCount = isMobile ? 28 : 65;

    const colors = ['#00f0ff', '#38bdf8', '#a855f7', '#0066ff', '#f43f5e'];

    const embers = Array.from({ length: emberCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.35) * 0.9,
      vy: -0.6 - Math.random() * 1.4,
      size: 1.2 + Math.random() * 2.6,
      alpha: 0.3 + Math.random() * 0.7,
      color: colors[Math.floor(Math.random() * colors.length)],
      pulse: Math.random() * Math.PI * 2
    }));

    // Subtle energy streaks shooting diagonally
    const streaks = Array.from({ length: isMobile ? 3 : 6 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: 70 + Math.random() * 110,
      speed: 2.4 + Math.random() * 2.8,
      alpha: 0.14 + Math.random() * 0.22,
      color: Math.random() > 0.4 ? '#00f0ff' : '#a855f7'
    }));

    let tick = 0;

    const render = () => {
      tick += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Rotating holographic radar ring in upper right background
      const cx = width * 0.76;
      const cy = height * 0.48;
      const maxR = Math.min(width, height) * 0.36;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tick * 0.35);
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.11)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([16, 18]);
      ctx.beginPath();
      ctx.arc(0, 0, maxR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.rotate(-tick * 0.7);
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.12)';
      ctx.setLineDash([8, 24]);
      ctx.beginPath();
      ctx.arc(0, 0, maxR * 0.74, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Diagonal cyber light streaks
      for (let i = 0; i < streaks.length; i++) {
        const s = streaks[i];
        s.x += s.speed;
        s.y -= s.speed * 0.35;
        if (s.x > width + s.len || s.y < -s.len) {
          s.x = -s.len;
          s.y = height * (0.35 + Math.random() * 0.75);
        }
        const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.len, s.y + s.len * 0.35);
        grad.addColorStop(0, s.color);
        grad.addColorStop(1, 'transparent');
        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.len, s.y + s.len * 0.35);
        ctx.stroke();
        ctx.restore();
      }

      // Rising glowing battle embers
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.pulse += 0.05;
        e.x += e.vx + Math.sin(e.pulse) * 0.25;
        e.y += e.vy;

        if (e.y < -12) {
          e.y = height + 12;
          e.x = Math.random() * width;
        }
        if (e.x < -12) e.x = width + 12;
        if (e.x > width + 12) e.x = -12;

        const a = e.alpha * (0.6 + 0.4 * Math.sin(e.pulse));
        ctx.save();
        ctx.globalAlpha = a;
        ctx.shadowBlur = 12;
        ctx.shadowColor = e.color;
        ctx.fillStyle = e.color;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 2
      }}
    />
  );
};

export default HeroCyberCanvas;
