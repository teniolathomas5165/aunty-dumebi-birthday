import React, { useEffect, useRef } from 'react';

const COLORS = [
  '#9b7fd4','#c4aff0','#d4a0c8','#f0d4ea',
  '#e8dffb','#ffffff','#b794f4','#f687b3',
  '#ffd700','#ff85a1','#a78bfa','#f9a8d4'
];

function rand(a, b) { return a + Math.random() * (b - a); }

function createParticle(canvas, side) {
  // side: 'left' | 'right'
  const x = side === 'left' ? rand(-20, 60) : rand(canvas.width - 60, canvas.width + 20);
  const y = rand(canvas.height * 0.3, canvas.height * 0.75);
  const angle = side === 'left'
    ? rand(-60, 30)   // shoots right
    : rand(150, 240); // shoots left
  const speed = rand(18, 32);
  const rad = (angle * Math.PI) / 180;
  return {
    x, y,
    vx: Math.cos(rad) * speed,
    vy: Math.sin(rad) * speed,
    gravity: rand(0.45, 0.75),
    drag: rand(0.97, 0.99),
    rotation: rand(0, Math.PI * 2),
    rotSpeed: rand(-0.2, 0.2),
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    shape: Math.random() < 0.5 ? 'rect' : Math.random() < 0.5 ? 'circle' : 'ribbon',
    w: rand(8, 16),
    h: rand(5, 11),
    opacity: 1,
    delay: Math.floor(rand(0, 18)),
    wobble: rand(0, Math.PI * 2),
    wobbleSpeed: rand(0.05, 0.12),
  };
}

export default function Confetti({ active }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // spawn big burst from both sides
    const particles = [];
    for (let i = 0; i < 160; i++) {
      particles.push(createParticle(canvas, i % 2 === 0 ? 'left' : 'right'));
    }
    // extra wave after 300ms
    let extraSpawned = false;

    let frame = 0;
    let raf;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;

      if (!extraSpawned && frame > 18) {
        extraSpawned = true;
        for (let i = 0; i < 80; i++) {
          const p = createParticle(canvas, i % 2 === 0 ? 'left' : 'right');
          p.delay = 0;
          particles.push(p);
        }
      }

      let alive = false;
      for (const p of particles) {
        if (frame < p.delay) { alive = true; continue; }

        p.wobble   += p.wobbleSpeed;
        p.x        += p.vx + Math.sin(p.wobble) * 1.2;
        p.y        += p.vy;
        p.vy       += p.gravity;
        p.vx       *= p.drag;
        p.rotation += p.rotSpeed;

        if (p.y > canvas.height + 40) p.opacity = 0;
        else p.opacity = Math.max(0, p.opacity - 0.0055);

        if (p.opacity <= 0) continue;
        alive = true;

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'rect') {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        } else if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.w / 2, p.h / 2.5, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // ribbon / streamer
          ctx.beginPath();
          ctx.moveTo(-p.w / 2, -p.h / 2);
          ctx.quadraticCurveTo(0, p.h, p.w / 2, -p.h / 2);
          ctx.quadraticCurveTo(0, -p.h, -p.w / 2, -p.h / 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (alive) raf = requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', inset: 0,
        pointerEvents: 'none',
        zIndex: 999,
      }}
    />
  );
}