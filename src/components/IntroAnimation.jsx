import React, { useEffect, useState } from 'react';
import { config } from '../config';

// ─── Timing (ms) ───────────────────────────────────────────
const WRITE_DURATION   = 4800;  // how long the name takes to write
const HOLD_DURATION    = 1200;  // pause after fully written
const FADE_OUT         = 1600;  // fade to lock screen
const TOTAL            = WRITE_DURATION + HOLD_DURATION + FADE_OUT;

export default function IntroAnimation({ onDone }) {
  const [phase, setPhase] = useState('writing'); // writing | holding | fading
  const [progress, setProgress] = useState(0);   // 0→1 stroke progress

  useEffect(() => {
    let start = null;
    let raf;

    const tick = (ts) => {
      if (!start) start = ts;
      const elapsed = ts - start;
      const p = Math.min(elapsed / WRITE_DURATION, 1);
      setProgress(p);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setPhase('holding');
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (phase === 'holding') {
      const t = setTimeout(() => setPhase('fading'), HOLD_DURATION);
      return () => clearTimeout(t);
    }
    if (phase === 'fading') {
      const t = setTimeout(onDone, FADE_OUT);
      return () => clearTimeout(t);
    }
  }, [phase, onDone]);

  const eased = easeInOutCubic(progress);

  return (
    <div style={{
      ...styles.wrap,
      opacity: phase === 'fading' ? 0 : 1,
      transition: phase === 'fading' ? `opacity ${FADE_OUT}ms cubic-bezier(0.4,0,0.2,1)` : 'none',
    }}>
      {/* background orbs */}
      <div style={styles.orb1} />
      <div style={styles.orb2} />
      <div style={styles.orb3} />

      {/* particle sparkles */}
      {sparkles.map((s, i) => (
        <div key={i} style={{
          ...styles.sparkle,
          left: s.x, top: s.y,
          width: s.size, height: s.size,
          animationDelay: `${s.delay}s`,
          animationDuration: `${s.duration}s`,
          opacity: phase === 'writing' ? 0 : 1,
          transition: 'opacity 1s ease',
        }} />
      ))}

      {/* SVG signature */}
      <div style={styles.sigWrap}>

        {/* "happy birthday" above */}
        <p style={{
          ...styles.above,
          opacity: progress > 0.1 ? 1 : 0,
          transform: progress > 0.1 ? 'translateY(0)' : 'translateY(8px)',
          transition: 'opacity 1s ease, transform 1s ease',
        }}>
          happy birthday
        </p>

        <svg
          viewBox="0 0 500 160"
          style={styles.svg}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="sigGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stopColor="#9b7fd4" />
              <stop offset="50%"  stopColor="#c4aff0" />
              <stop offset="100%" stopColor="#d4a0c8" />
            </linearGradient>
          </defs>

          {/* Name path — drawn progressively via strokeDashoffset */}
          <text
            x="50%"
            y="120"
            textAnchor="middle"
            style={{
              fontFamily: "'Pinyon Script', cursive",
              fontSize: 110,
              fill: 'none',
              stroke: 'url(#sigGrad)',
              strokeWidth: 1.5,
              strokeDasharray: 2400,
              strokeDashoffset: 2400 - (2400 * eased),
              filter: 'drop-shadow(0 2px 12px rgba(155,127,212,0.4))',
            }}
          >
            {config.name}
          </text>

          {/* Filled name fades in at the end */}
          <text
            x="50%"
            y="120"
            textAnchor="middle"
            style={{
              fontFamily: "'Pinyon Script', cursive",
              fontSize: 110,
              fill: 'url(#sigGrad)',
              opacity: progress > 0.85 ? (progress - 0.85) / 0.15 : 0,
              filter: 'drop-shadow(0 2px 16px rgba(155,127,212,0.35))',
            }}
          >
            {config.name}
          </text>
        </svg>

        {/* underline flourish */}
        <svg viewBox="0 0 300 30" style={styles.flourish}>
          <path
            d="M 20 15 Q 150 28 280 15"
            fill="none"
            stroke="url(#sigGrad)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="300"
            strokeDashoffset={progress > 0.75 ? 300 - (300 * ((progress - 0.75) / 0.25)) : 300}
            opacity="0.6"
          />
          {/* small heart at end */}
          <text
            x="285" y="19"
            fontSize="12"
            style={{
              opacity: progress > 0.95 ? 1 : 0,
              transition: 'opacity 0.4s ease',
            }}
          >
            💜
          </text>
        </svg>

        {/* "this is for you" below */}
        <p style={{
          ...styles.below,
          opacity: progress > 0.7 ? 1 : 0,
          transform: progress > 0.7 ? 'translateY(0)' : 'translateY(8px)',
          transition: 'opacity 1.2s ease, transform 1.2s ease',
        }}>
          this is for you ✨
        </p>

      </div>
    </div>
  );
}

// ─── Easing ────────────────────────────────────────────────
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// ─── Sparkle positions ────────────────────────────────────
const sparkles = Array.from({ length: 12 }, (_, i) => ({
  x: `${8 + Math.random() * 84}%`,
  y: `${8 + Math.random() * 84}%`,
  size: 4 + Math.random() * 6,
  delay: Math.random() * 2,
  duration: 1.5 + Math.random() * 1.5,
}));

// ─── Styles ───────────────────────────────────────────────
const styles = {
  wrap: {
    position: 'fixed',
    inset: 0,
    zIndex: 999,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--gradient-hero)',
    overflow: 'hidden',
  },
  orb1: {
    position: 'absolute', top: '-10%', right: '-5%',
    width: 500, height: 500, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(196,175,240,0.45), transparent 65%)',
    pointerEvents: 'none',
  },
  orb2: {
    position: 'absolute', bottom: '-10%', left: '-8%',
    width: 550, height: 550, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(212,160,200,0.35), transparent 65%)',
    pointerEvents: 'none',
  },
  orb3: {
    position: 'absolute', top: '35%', left: '25%',
    width: 350, height: 350, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(155,127,212,0.18), transparent 70%)',
    pointerEvents: 'none',
  },
  sparkle: {
    position: 'absolute',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(196,175,240,0.9), transparent)',
    animation: 'pulse 2s ease-in-out infinite',
    pointerEvents: 'none',
  },
  sigWrap: {
    position: 'relative',
    zIndex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '90%',
    maxWidth: 560,
  },
  above: {
    fontFamily: 'var(--font-body)',
    fontSize: 13,
    letterSpacing: 4,
    textTransform: 'uppercase',
    color: 'var(--color-text-muted)',
    marginBottom: 0,
  },
  svg: {
    width: '100%',
    overflow: 'visible',
  },
  flourish: {
    width: '60%',
    maxWidth: 300,
    marginTop: -8,
    overflow: 'visible',
  },
  below: {
    fontFamily: 'var(--font-display)',
    fontStyle: 'italic',
    fontSize: 18,
    color: 'var(--color-text-muted)',
    marginTop: 16,
  },
}