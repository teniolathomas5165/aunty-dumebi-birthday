import React from 'react';
import { config } from '../config';

export default function NavBar({ activeTab, setActiveTab }) {
  const tabs = config.tabs.filter(t => t.visible);

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              ...styles.tab,
              ...(activeTab === tab.id ? styles.tabActive : {}),
            }}
          >
            <span style={styles.icon}>{tab.icon}</span>
            <span style={{
              ...styles.label,
              ...(activeTab === tab.id ? styles.labelActive : {}),
            }}>
              {tab.label}
            </span>
            {activeTab === tab.id && <div style={styles.activeDot} />}
          </button>
        ))}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    position: 'fixed',
    bottom: 0, left: 0, right: 0,
    zIndex: 50,
    padding: '0 12px 8px',
    background: 'linear-gradient(to top, rgba(250,248,255,0.98) 60%, transparent)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
  },
  inner: {
    display: 'flex',
    justifyContent: 'space-around',
    background: 'rgba(255,255,255,0.85)',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-xl)',
    padding: '6px 8px',
    maxWidth: 480,
    margin: '0 auto',
    boxShadow: 'var(--shadow-card)',
  },
  tab: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
    padding: '8px 4px',
    borderRadius: 'var(--radius-md)',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    position: 'relative',
    transition: 'background 0.2s',
  },
  tabActive: {
    background: 'var(--color-primary-pale)',
  },
  icon: {
    fontSize: 20,
    lineHeight: 1,
  },
  label: {
    fontSize: 10,
    fontFamily: 'var(--font-body)',
    color: 'var(--color-text-muted)',
    fontWeight: 400,
    letterSpacing: 0.3,
  },
  labelActive: {
    color: 'var(--color-primary)',
    fontWeight: 500,
  },
  activeDot: {
    position: 'absolute',
    bottom: 2,
    width: 4, height: 4,
    borderRadius: '50%',
    background: 'var(--color-primary)',
  },
};
