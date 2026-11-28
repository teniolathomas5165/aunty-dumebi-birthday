import React, { useState, useRef } from 'react';
import { config } from '../config';

export default function LockScreen({ onUnlock }) {
  const [value, setValue] = useState('');
  const [shake, setShake]   = useState(false);
  const [error, setError]   = useState('');
  const inputRef = useRef(null);

  const attempt = () => {
    if (value.trim().toLowerCase() === config.lockScreen.password.toLowerCase()) {
      onUnlock();
    } else {
      setError(config.lockScreen.wrongMsg);
      setShake(true);
      setValue('');
      setTimeout(() => setShake(false), 600);
      setTimeout(() => setError(''), 2000);
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') attempt();
  };

  return (
    <div style={styles.wrap}>
      {/* background orbs */}
      <div style={styles.orb1} />
      <div style={styles.orb2} />
      <div style={styles.orb3} />

      <div style={{ ...styles.card, ...(shake ? styles.shake : {}) }}>
        {/* icon */}
        <div style={styles.iconWrap} className="animate-float">
          <span style={styles.icon}>🎂</span>
        </div>

        <p style={styles.script}>for</p>
        <h1 style={styles.name}>{config.nickname}</h1>
        <p style={styles.tagline}>Enter the password to open your surprise 💜</p>

        <div style={styles.hint}>{config.lockScreen.hint}</div>

        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKey}
          placeholder="type here..."
          style={styles.input}
          autoComplete="off"
          spellCheck="false"
        />

        {error && <p style={styles.error}>{error}</p>}

        <button onClick={attempt} style={styles.btn}>
          Open 💜
        </button>
      </div>
    </div>
  );
}

const styles = {
  wrap: {
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--gradient-hero)',
    position: 'relative',
    overflow: 'hidden',
  },
  orb1: {
    position: 'absolute', top: '-10%', right: '-5%',
    width: 400, height: 400, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(196,175,240,0.4), transparent 70%)',
    pointerEvents: 'none',
  },
  orb2: {
    position: 'absolute', bottom: '-10%', left: '-5%',
    width: 500, height: 500, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(212,160,200,0.3), transparent 70%)',
    pointerEvents: 'none',
  },
  orb3: {
    position: 'absolute', top: '40%', left: '30%',
    width: 300, height: 300, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(155,127,212,0.15), transparent 70%)',
    pointerEvents: 'none',
  },
  card: {
    position: 'relative',
    zIndex: 1,
    background: 'rgba(255,255,255,0.72)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: '1px solid rgba(155,127,212,0.25)',
    borderRadius: 'var(--radius-xl)',
    padding: '48px 40px',
    maxWidth: 440,
    width: '90%',
    textAlign: 'center',
    boxShadow: 'var(--shadow-card)',
  },
  shake: {
    animation: 'none',
    transform: 'translateX(0)',
  },
  iconWrap: {
    width: 80, height: 80,
    borderRadius: '50%',
    background: 'var(--gradient-hero)',
    border: '2px solid var(--color-primary-soft)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    margin: '0 auto 20px',
    fontSize: 36,
  },
  icon: { lineHeight: 1 },
  script: {
    fontFamily: 'var(--font-script)',
    fontSize: 22,
    color: 'var(--color-primary)',
    letterSpacing: 1,
    marginBottom: 2,
  },
  name: {
    fontFamily: 'var(--font-display)',
    fontWeight: 300,
    fontSize: 48,
    color: 'var(--color-text)',
    letterSpacing: 1,
    lineHeight: 1,
    marginBottom: 12,
  },
  tagline: {
    fontFamily: 'var(--font-body)',
    fontSize: 14,
    color: 'var(--color-text-muted)',
    marginBottom: 24,
  },
  hint: {
    display: 'inline-block',
    background: 'var(--color-primary-pale)',
    color: 'var(--color-primary)',
    fontSize: 13,
    fontFamily: 'var(--font-body)',
    borderRadius: 20,
    padding: '6px 16px',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    padding: '14px 20px',
    borderRadius: 'var(--radius-md)',
    border: '1.5px solid var(--color-border)',
    background: 'rgba(255,255,255,0.8)',
    fontFamily: 'var(--font-display)',
    fontStyle: 'italic',
    fontSize: 18,
    color: 'var(--color-text)',
    outline: 'none',
    textAlign: 'center',
    marginBottom: 12,
    transition: 'border-color 0.2s',
  },
  error: {
    color: '#e07a9f',
    fontSize: 13,
    marginBottom: 8,
  },
  btn: {
    marginTop: 8,
    width: '100%',
    padding: '14px',
    borderRadius: 'var(--radius-md)',
    background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
    color: '#fff',
    fontSize: 15,
    fontFamily: 'var(--font-body)',
    fontWeight: 500,
    letterSpacing: 0.5,
    transition: 'opacity 0.2s, transform 0.2s',
    boxShadow: '0 4px 16px rgba(155,127,212,0.35)',
  },
};
