
import React, { useState } from 'react';
import { people } from '../data/people';
import { config } from '../config';

function FloralCorner({ position = 'topLeft', large = false }) {
  const positions = {
    topLeft: { top: 0, left: 0 },
    topRight: { top: 0, right: 0, transform: 'scaleX(-1)' },
    bottomLeft: { bottom: 0, left: 0, transform: 'scaleY(-1)' },
    bottomRight: {
      bottom: 0,
      right: 0,
      transform: 'scale(-1)',
    },
  };

  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      style={{
        ...styles.flowerCorner,
        ...positions[position],
        width: large ? 105 : 62,
        height: large ? 105 : 62,
        opacity: large ? 0.55 : 0.72,
      }}
    >
      <path
        d="M8 8 C25 25, 28 42, 48 52 S72 70, 88 92"
        fill="none"
        stroke="#a99acb"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <path
        d="M25 29 C12 20, 12 12, 12 12 C27 14, 33 22, 25 29"
        fill="#c7b6df"
      />

      <path
        d="M48 52 C36 42, 35 34, 35 34 C50 37, 56 45, 48 52"
        fill="#d8c3e8"
      />

      <path
        d="M70 73 C59 63, 58 56, 58 56 C72 59, 78 67, 70 73"
        fill="#c7b6df"
      />

      <g transform="translate(25 25)">
        <circle cx="0" cy="-9" r="7" fill="#c8b5e4" />
        <circle cx="8" cy="-3" r="7" fill="#d9c5ed" />
        <circle cx="5" cy="7" r="7" fill="#c8b5e4" />
        <circle cx="-5" cy="7" r="7" fill="#e2d1f0" />
        <circle cx="-8" cy="-3" r="7" fill="#c8b5e4" />
        <circle cx="0" cy="0" r="4" fill="#e9c99b" />
      </g>

      <g transform="translate(65 68)">
        <circle cx="0" cy="-8" r="6" fill="#e7b8ce" />
        <circle cx="7" cy="-2" r="6" fill="#f0c9d9" />
        <circle cx="4" cy="6" r="6" fill="#e7b8ce" />
        <circle cx="-5" cy="6" r="6" fill="#f0c9d9" />
        <circle cx="-7" cy="-2" r="6" fill="#e7b8ce" />
        <circle cx="0" cy="0" r="3.5" fill="#e9c99b" />
      </g>
    </svg>
  );
}

export default function NotesTab() {
  const [selected, setSelected] = useState(null);

  const getInitials = (name) =>
    name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

  const pastelColors = [
    '#b69ae8',
    '#cf8fb8',
    '#83acd9',
    '#8fc6a2',
    '#d9ad69',
    '#d58d96',
    '#9aafe2',
    '#b49bd8',
    '#d99bb5',
    '#83b9aa',
  ];

  const selectedIndex = selected
    ? people.findIndex((p) => p.id === selected.id)
    : 0;

  const selectedColor =
    pastelColors[
      (selectedIndex >= 0 ? selectedIndex : 0) %
        pastelColors.length
    ];

  return (
    <div style={styles.wrap}>
      <div style={styles.inner}>
        <h2 style={styles.heading}>
          <span style={styles.script}>notes for</span>
          <span style={styles.name}>{config.nickname}</span>
        </h2>

        <p style={styles.sub}>
          {people.length} people who love you 💜
        </p>

        <div style={styles.grid}>
          {people.map((person, i) => {
            const color = pastelColors[i % pastelColors.length];

            return (
              <button
                key={person.id}
                onClick={() => setSelected(person)}
                style={{
                  ...styles.card,
                  borderColor: color + '55',
                  boxShadow: `0 5px 18px ${color}25`,
                }}
              >
                <FloralCorner position="topLeft" />
                <FloralCorner position="bottomRight" />

                <span style={styles.watermark}>
                  HAPPY
                  <br />
                  47
                </span>

                <span style={styles.cardContent}>
                  {person.photo ? (
                    <img
                      src={person.photo}
                      alt={person.name}
                      style={styles.avatar}
                    />
                  ) : (
                    <span
                      style={{
                        ...styles.initials,
                        background: color + '30',
                        color: color,
                        borderColor: color + '80',
                      }}
                    >
                      {getInitials(person.name)}
                    </span>
                  )}

                  <span style={styles.cardName}>
                    {person.name}
                  </span>

                  <span style={styles.cardRelation}>
                    {person.relation}
                  </span>

                  <span style={styles.cardPreview}>
                    {person.note.slice(0, 50)}
                    {person.note.length > 50 ? '...' : ''}
                  </span>

                  <span
                    style={{
                      ...styles.readMore,
                      color,
                    }}
                  >
                    Tap to read 💌
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {selected && (
        <div
          style={styles.modalOverlay}
          onClick={() => setSelected(null)}
        >
          <div
            style={styles.modal}
            onClick={(e) => e.stopPropagation()}
            className="animate-fadeIn"
          >
            <FloralCorner position="topLeft" large />
            <FloralCorner position="topRight" large />
            <FloralCorner position="bottomLeft" large />
            <FloralCorner position="bottomRight" large />

            <button
              style={styles.closeBtn}
              onClick={() => setSelected(null)}
              aria-label="Close note"
            >
              ✕
            </button>

            <div style={styles.modalContent}>
              {selected.photo ? (
                <img
                  src={selected.photo}
                  alt={selected.name}
                  style={styles.modalAvatar}
                />
              ) : (
                <div
                  style={{
                    ...styles.modalInitials,
                    background: selectedColor + '30',
                    color: selectedColor,
                    borderColor: selectedColor + '90',
                  }}
                >
                  {getInitials(selected.name)}
                </div>
              )}

              <p style={styles.modalName}>
                {selected.name}
              </p>

              <p style={styles.modalRelation}>
                {selected.relation}
              </p>

              <div
                style={{
                  ...styles.noteBubble,
                  borderColor: selectedColor + '50',
                }}
              >
                <span
                  style={{
                    ...styles.noteWatermark,
                    color: selectedColor,
                  }}
                >
                  HAPPY 47
                </span>

                <p style={styles.noteText}>
                  {selected.note}
                </p>
              </div>

              <p style={styles.modalFooter}>
                Made with love for Dumebi 💜
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  wrap: {
    minHeight: '100%',
    background: 'var(--color-bg)',
    padding: '32px 20px 80px',
    overflowY: 'auto',
    boxSizing: 'border-box',
  },

  inner: {
    maxWidth: 680,
    margin: '0 auto',
  },

  heading: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 4,
  },

  script: {
    fontFamily: 'var(--font-script)',
    fontSize: 22,
    color: 'var(--color-primary)',
  },

  name: {
    fontFamily: 'var(--font-display)',
    fontWeight: 500,
    fontSize: 40,
    color: 'var(--color-text)',
  },

  sub: {
    textAlign: 'center',
    color: 'var(--color-text-muted)',
    fontSize: 14,
    marginBottom: 28,
  },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
    gap: 14,
  },

  card: {
    position: 'relative',
    overflow: 'hidden',
    background: 'linear-gradient(145deg, #fffefe, #f8f4ff)',
    border: '1px solid',
    borderRadius: 18,
    padding: '20px 12px 16px',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 6,
    minWidth: 0,
    width: '100%',
    fontFamily: 'inherit',
  },

  flowerCorner: {
    position: 'absolute',
    zIndex: 0,
    pointerEvents: 'none',
  },

  watermark: {
    position: 'absolute',
    right: -8,
    bottom: -12,
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 35,
    lineHeight: 0.9,
    letterSpacing: 2,
    opacity: 0.10,
    color: '#a88bd2',
    transform: 'rotate(-12deg)',
    pointerEvents: 'none',
    textAlign: 'right',
  },

  cardContent: {
    position: 'relative',
    zIndex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 6,
    width: '100%',
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid var(--color-border)',
  },

  initials: {
    width: 56,
    height: 56,
    borderRadius: '50%',
    border: '2px solid',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 20,
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    letterSpacing: 0.5,
    textShadow: '0 1px 1px rgba(255,255,255,0.5)',
  },

  cardName: {
    fontFamily: 'var(--font-body)',
    fontWeight: 700,
    fontSize: 13,
    color: 'var(--color-text)',
  },

  cardRelation: {
    fontSize: 11,
    color: 'var(--color-text-muted)',
    fontFamily: 'var(--font-body)',
  },

  cardPreview: {
    fontSize: 11,
    color: 'var(--color-text-muted)',
    fontStyle: 'italic',
    fontFamily: 'var(--font-display)',
    lineHeight: 1.5,
    overflowWrap: 'anywhere',
  },

  readMore: {
    fontSize: 10,
    fontWeight: 700,
    marginTop: 4,
    letterSpacing: 0.3,
  },

  modalOverlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(45,32,64,0.58)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
    padding: 16,
    boxSizing: 'border-box',
  },

  modal: {
    background: `
      radial-gradient(circle at 12% 15%, rgba(218,190,230,0.16), transparent 25%),
      radial-gradient(circle at 88% 85%, rgba(237,190,207,0.18), transparent 28%),
      #fff9ed
    `,
    border: '1px solid #eadcc9',
    borderRadius: 24,
    maxWidth: 460,
    width: '100%',
    maxHeight: 'calc(100vh - 32px)',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 20px 60px rgba(45,32,64,0.25)',
    boxSizing: 'border-box',
  },

  modalContent: {
    position: 'relative',
    zIndex: 1,
    padding: '48px 24px 28px',
    maxHeight: 'calc(100vh - 32px)',
    overflowY: 'auto',
    boxSizing: 'border-box',
    textAlign: 'center',
  },

  closeBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 5,
    background: 'var(--color-primary-pale)',
    color: 'var(--color-primary)',
    border: 'none',
    borderRadius: '50%',
    width: 34,
    height: 34,
    fontSize: 14,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  modalAvatar: {
    width: 80,
    height: 80,
    borderRadius: '50%',
    objectFit: 'cover',
    border: '3px solid var(--color-primary-soft)',
    marginBottom: 12,
  },

  modalInitials: {
    width: 80,
    height: 80,
    borderRadius: '50%',
    border: '3px solid',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 30,
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    margin: '0 auto 12px',
  },

  modalName: {
    fontFamily: 'var(--font-display)',
    fontWeight: 600,
    fontSize: 28,
    color: 'var(--color-text)',
    marginBottom: 4,
  },

  modalRelation: {
    fontSize: 13,
    color: 'var(--color-text-muted)',
    marginBottom: 20,
  },

  noteBubble: {
    position: 'relative',
    overflow: 'hidden',
    background: 'linear-gradient(145deg, #fffdf7, #fff8f2)',
    border: '1px solid',
    borderRadius: 18,
    padding: '24px 20px',
    textAlign: 'left',
  },

  noteWatermark: {
    position: 'absolute',
    right: 10,
    bottom: 0,
    fontSize: 30,
    fontWeight: 800,
    letterSpacing: 2,
    opacity: 0.08,
    fontFamily: 'var(--font-display)',
    pointerEvents: 'none',
  },

  noteText: {
    position: 'relative',
    zIndex: 1,
    fontFamily: 'var(--font-display)',
    fontStyle: 'italic',
    fontSize: 18,
    lineHeight: 1.8,
    color: 'var(--color-text)',
    whiteSpace: 'pre-wrap',
    overflowWrap: 'anywhere',
    margin: 0,
  },

  modalFooter: {
    marginTop: 20,
    fontFamily: 'var(--font-script)',
    fontSize: 18,
    color: 'var(--color-primary)',
  },
};
