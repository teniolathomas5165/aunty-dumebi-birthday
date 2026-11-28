import React, { useState } from 'react';
import { config } from '../config';

export default function GalleryTab() {
  const [lightbox, setLightbox] = useState(null);
  const photos = config.gallery;

  return (
    <div style={styles.wrap}>
      <div style={styles.inner}>

        <h2 style={styles.heading}>
          <span style={styles.script}>photos of</span>
          <span style={styles.name}>{config.nickname}</span>
        </h2>
        <p style={styles.sub}>Moments worth keeping 📸</p>

        {/* masonry grid */}
        <div style={styles.masonry}>
          {photos.map((photo, i) => (
            <div
              key={i}
              style={styles.photoWrap}
              onClick={() => setLightbox(i)}
            >
              <img
                src={photo.src}
                alt={photo.caption || `Photo ${i + 1}`}
                style={styles.photo}
                loading="lazy"
              />
              <div style={styles.overlay}>
                <span style={styles.overlayIcon}>🔍</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* lightbox */}
      {lightbox !== null && (
        <div style={styles.lightboxOverlay} onClick={() => setLightbox(null)}>
          <div style={styles.lightboxContent} onClick={e => e.stopPropagation()} className="animate-fadeIn">
            <button style={styles.lbClose} onClick={() => setLightbox(null)}>✕</button>
            <img
              src={photos[lightbox].src}
              alt={photos[lightbox].caption || `Photo ${lightbox + 1}`}
              style={styles.lbImg}
            />
            {photos[lightbox].caption && (
              <p style={styles.lbCaption}>{photos[lightbox].caption}</p>
            )}
            <div style={styles.lbNav}>
              <button
                style={styles.lbBtn}
                onClick={() => setLightbox((lightbox - 1 + photos.length) % photos.length)}
              >
                ←
              </button>
              <span style={styles.lbCount}>{lightbox + 1} / {photos.length}</span>
              <button
                style={styles.lbBtn}
                onClick={() => setLightbox((lightbox + 1) % photos.length)}
              >
                →
              </button>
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
    maxWidth: 700,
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
    marginBottom: 24,
  },
  masonry: {
    columns: '2 180px',
    columnGap: 12,
  },
  photoWrap: {
    position: 'relative',
    marginBottom: 12,
    borderRadius: 'var(--radius-md)',
    overflow: 'hidden',
    cursor: 'pointer',
    breakInside: 'avoid',
  },
  photo: {
    width: '100%',
    display: 'block',
    borderRadius: 'var(--radius-md)',
    transition: 'transform 0.3s',
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    background: 'var(--gradient-overlay)',
    opacity: 0,
    transition: 'opacity 0.3s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'var(--radius-md)',
  },
  overlayIcon: {
    fontSize: 24,
    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
  },
  lightboxOverlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(20,10,30,0.85)',
    backdropFilter: 'blur(12px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 200,
    padding: 24,
  },
  lightboxContent: {
    position: 'relative',
    maxWidth: 520,
    width: '100%',
    textAlign: 'center',
  },
  lbClose: {
    position: 'absolute',
    top: -40, right: 0,
    background: 'rgba(255,255,255,0.15)',
    color: '#fff',
    border: 'none',
    borderRadius: '50%',
    width: 32, height: 32,
    fontSize: 14,
    cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  lbImg: {
    width: '100%',
    maxHeight: '70vh',
    objectFit: 'contain',
    borderRadius: 'var(--radius-md)',
    display: 'block',
  },
  lbCaption: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontStyle: 'italic',
    fontFamily: 'var(--font-display)',
    marginTop: 12,
  },
  lbNav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    marginTop: 16,
  },
  lbBtn: {
    background: 'rgba(255,255,255,0.15)',
    color: '#fff',
    border: 'none',
    borderRadius: 'var(--radius-sm)',
    padding: '8px 18px',
    fontSize: 18,
    cursor: 'pointer',
  },
  lbCount: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 13,
    fontFamily: 'var(--font-body)',
  },
};
