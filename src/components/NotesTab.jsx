import React, { useState } from 'react';
import { people } from '../data/people';
import { config } from '../config';

export default function NotesTab() {
  const [selected, setSelected] = useState(null);

  const getInitials = (name) =>
    name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  const pastelColors = [
    '#c4aff0','#d4a0c8','#a8c8e8','#b8e0b8','#f0d4a8',
    '#e8b4b8','#c4d4f0','#d4c4e8','#f0c4d4','#b8d4c8',
  ];

  return (
    <div style={styles.wrap}>
      <div style={styles.inner}>

        <h2 style={styles.heading}>
          <span style={styles.script}>notes for</span>
          <span style={styles.name}>{config.nickname}</span>
        </h2>
        <p style={styles.sub}>{people.length} people who love you 💜</p>

        {/* grid */}
        <div style={styles.grid}>
          {people.map((person, i) => {
            const color = pastelColors[i % pastelColors.length];
            return (
              <button
                key={person.id}
                onClick={() => setSelected(person)}
                style={styles.card}
              >
                {person.photo ? (
                  <img src={person.photo} alt={person.name} style={styles.avatar} />
                ) : (
                  <div style={{ ...styles.initials, background: color + '55', color: color }}>
                    {getInitials(person.name)}
                  </div>
                )}
                <p style={styles.cardName}>{person.name}</p>
                <p style={styles.cardRelation}>{person.relation}</p>
                <p style={styles.cardPreview}>
                  {person.note.slice(0, 50)}{person.note.length > 50 ? '...' : ''}
                </p>
              </button>
            );
          })}
        </div>

      </div>

      {/* modal */}
      {selected && (
        <div style={styles.modalOverlay} onClick={() => setSelected(null)}>
          <div style={styles.modal} onClick={e => e.stopPropagation()} className="animate-fadeIn">
            <button style={styles.closeBtn} onClick={() => setSelected(null)}>✕</button>

            {selected.photo ? (
              <img src={selected.photo} alt={selected.name} style={styles.modalAvatar} />
            ) : (
              <div style={{
                ...styles.modalInitials,
                background: pastelColors[people.findIndex(p => p.id === selected.id) % pastelColors.length] + '33',
                color: pastelColors[people.findIndex(p => p.id === selected.id) % pastelColors.length],
              }}>
                {getInitials(selected.name)}
              </div>
            )}

            <p style={styles.modalName}>{selected.name}</p>
            <p style={styles.modalRelation}>{selected.relation}</p>

            <div style={styles.noteBubble}>
              <p style={styles.noteText}>{selected.note}</p>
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
    fontWeight: 300,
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
    gap: 12,
  },
  card: {
    background: 'rgba(255,255,255,0.85)',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-md)',
    padding: '20px 12px 16px',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 6,
  },
  avatar: {
    width: 56, height: 56,
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid var(--color-border)',
  },
  initials: {
    width: 56, height: 56,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 18,
    fontFamily: 'var(--font-display)',
    fontWeight: 600,
  },
  cardName: {
    fontFamily: 'var(--font-body)',
    fontWeight: 500,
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
    lineHeight: 1.4,
  },
  modalOverlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(45,32,64,0.5)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
    padding: 24,
  },
  modal: {
    background: 'rgba(255,255,255,0.95)',
    borderRadius: 'var(--radius-xl)',
    padding: '40px 32px',
    maxWidth: 420,
    width: '100%',
    textAlign: 'center',
    position: 'relative',
    boxShadow: '0 20px 60px rgba(45,32,64,0.2)',
  },
  closeBtn: {
    position: 'absolute',
    top: 16, right: 16,
    background: 'var(--color-primary-pale)',
    color: 'var(--color-primary)',
    border: 'none',
    borderRadius: '50%',
    width: 32, height: 32,
    fontSize: 13,
    cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  modalAvatar: {
    width: 80, height: 80,
    borderRadius: '50%',
    objectFit: 'cover',
    border: '3px solid var(--color-primary-soft)',
    marginBottom: 12,
  },
  modalInitials: {
    width: 80, height: 80,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 28,
    fontFamily: 'var(--font-display)',
    fontWeight: 600,
    margin: '0 auto 12px',
  },
  modalName: {
    fontFamily: 'var(--font-display)',
    fontWeight: 400,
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
    background: 'var(--color-primary-pale)',
    borderRadius: 'var(--radius-md)',
    padding: '20px 24px',
  },
  noteText: {
    fontFamily: 'var(--font-display)',
    fontStyle: 'italic',
    fontSize: 18,
    lineHeight: 1.7,
    color: 'var(--color-text)',
  },
};
