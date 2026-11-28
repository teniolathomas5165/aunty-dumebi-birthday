
import React, { useState } from 'react';
import { people } from '../data/people';
import { config } from '../config';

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
      (selectedIndex >= 0 ? selectedIndex : 0) % pastelColors.length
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
                  boxShadow: `0 5px 18px ${color}18`,
                }}
              >
                {/* Birthday watermark */}
                <span style={{ ...styles.watermark, color }}>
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

                  <span style={{ ...styles.readMore, color }}>
                    Tap to read 💌
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full note popup */}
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
    background: 'linear-gradient(145deg, #ffffff, #fbf8ff)',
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
    background: 'rgba(255,255,255,0.98)',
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
    padding: '42px 24px 28px',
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
    background: 'linear-gradient(145deg, #faf6ff, #fff8fc)',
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
