import React, { useState } from 'react';
import { config } from '../config';

export default function LetterTab() {
  const [opened, setOpened] = useState(false);
  const { letter, nickname } = config;

  if (!opened) {
    return (
      <div style={styles.envelopeWrap}>
        <div style={styles.bgOrb} />
        <div style={styles.envelopeCard} className="animate-fadeIn">
          <div style={styles.envelopeIcon} className="animate-float">💌</div>
          <h2 style={styles.envelopeTitle}>A letter for {nickname}</h2>
          <p style={styles.envelopeSub}>Something personal, just for you 💜</p>
          <button onClick={() => setOpened(true)} style={styles.openBtn}>
            Open your letter 💌
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.wrap}>
      <div style={styles.inner}>
        <div style={styles.letterCard} className="animate-fadeIn">

          <div style={styles.letterTop}>
            <span style={styles.seal}>💜</span>
            <p style={styles.to}>To our dearest {nickname},</p>
          </div>

          <div style={styles.body}>
            {letter.lines.map((line, i) => (
              <p key={i} style={{ ...styles.line, animationDelay: `${i * 0.1}s` }}
                 className="animate-fadeIn">
                {line}
              </p>
            ))}
          </div>

          <div style={styles.letterBottom}>
            <p style={styles.closingLine}>With all the love in the world,</p>
            <p style={styles.from}>{letter.from}</p>
            <div style={styles.hearts}>💜 🌸 ✨</div>
          </div>
        </div>

        <button onClick={() => setOpened(false)} style={styles.closeBtn}>
          ← Close letter
        </button>
      </div>
    </div>
  );
}

const styles = {
  envelopeWrap: {
    minHeight: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--gradient-hero)',
    padding: 24,
    position: 'relative',
    overflow: 'hidden',
  },
  bgOrb: {
    position: 'absolute',
    top: '20%', left: '50%', transform: 'translateX(-50%)',
    width: 400, height: 400, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(196,175,240,0.3), transparent 70%)',
    pointerEvents: 'none',
  },
  envelopeCard: {
    position: 'relative',
    zIndex: 1,
    background: 'rgba(255,255,255,0.78)',
    backdropFilter: 'blur(20px)',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-xl)',
    padding: '48px 40px',
    maxWidth: 400,
    width: '90%',
    textAlign: 'center',
    boxShadow: 'var(--shadow-card)',
  },
  envelopeIcon: {
    fontSize: 56,
    display: 'block',
    marginBottom: 20,
    lineHeight: 1,
  },
  envelopeTitle: {
    fontFamily: 'var(--font-display)',
    fontWeight: 300,
    fontSize: 32,
    color: 'var(--color-text)',
    marginBottom: 8,
  },
  envelopeSub: {
    color: 'var(--color-text-muted)',
    fontSize: 14,
    marginBottom: 28,
  },
  openBtn: {
    padding: '14px 32px',
    borderRadius: 'var(--radius-md)',
    background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
    color: '#fff',
    fontSize: 15,
    fontFamily: 'var(--font-body)',
    fontWeight: 500,
    boxShadow: '0 4px 16px rgba(155,127,212,0.35)',
    transition: 'transform 0.2s, opacity 0.2s',
  },
  wrap: {
    minHeight: '100%',
    background: 'var(--gradient-hero)',
    padding: '32px 24px 80px',
    overflowY: 'auto',
  },
  inner: {
    maxWidth: 560,
    margin: '0 auto',
  },
  letterCard: {
    background: 'rgba(255,255,255,0.85)',
    backdropFilter: 'blur(20px)',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-lg)',
    padding: '40px 36px',
    boxShadow: 'var(--shadow-card)',
    marginBottom: 16,
  },
  letterTop: {
    textAlign: 'center',
    marginBottom: 28,
    paddingBottom: 20,
    borderBottom: '1px solid var(--color-border)',
  },
  seal: {
    fontSize: 32,
    display: 'block',
    marginBottom: 12,
  },
  to: {
    fontFamily: 'var(--font-display)',
    fontStyle: 'italic',
    fontSize: 22,
    color: 'var(--color-text)',
  },
  body: {
    marginBottom: 28,
  },
  line: {
    fontFamily: 'var(--font-display)',
    fontSize: 18,
    lineHeight: 1.8,
    color: 'var(--color-text)',
    marginBottom: 12,
  },
  letterBottom: {
    textAlign: 'right',
    paddingTop: 20,
    borderTop: '1px solid var(--color-border)',
  },
  closingLine: {
    fontFamily: 'var(--font-display)',
    fontStyle: 'italic',
    fontSize: 16,
    color: 'var(--color-text-muted)',
    marginBottom: 4,
  },
  from: {
    fontFamily: 'var(--font-script)',
    fontSize: 28,
    color: 'var(--color-primary)',
    marginBottom: 8,
  },
  hearts: {
    fontSize: 20,
    letterSpacing: 6,
  },
  closeBtn: {
    background: 'transparent',
    border: 'none',
    color: 'var(--color-text-muted)',
    fontSize: 14,
    fontFamily: 'var(--font-body)',
    padding: '8px 0',
    cursor: 'pointer',
  },
};
