import React, { useState } from 'react';
import LockScreen      from './components/LockScreen.jsx';
import NavBar          from './components/NavBar.jsx';
import HomeTab         from './components/HomeTab.jsx';
import LetterTab       from './components/LetterTab.jsx';
import NotesTab        from './components/NotesTab.jsx';
import GalleryTab      from './components/GalleryTab.jsx';
import IntroAnimation  from './components/IntroAnimation.jsx';
import CakeAnimation   from './components/CakeAnimation.jsx';
import Confetti        from './components/Confetti.jsx';
import { config }      from './config.js';

export default function App() {
  const [stage, setStage]       = useState('intro');
  // stages: intro → lock → cake → main
  const [confetti, setConfetti] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const visibleTabs = config.tabs.filter(t => t.visible);

  const renderTab = () => {
    switch (activeTab) {
      case 'home':    return <HomeTab />;
    
      case 'letter':  return <LetterTab />;
      case 'notes':   return <NotesTab />;
      case 'gallery': return <GalleryTab />;
      default:        return <HomeTab />;
    }
  };

  const handleUnlock = () => {
    setConfetti(true);
    setTimeout(() => setStage('cake'), 400);
  };

  const handleCakeDone = () => {
    setStage('main');
  };

  return (
    <>
      {/* confetti fires right after unlock */}
      <Confetti active={confetti} />

      {stage === 'intro' && (
        <IntroAnimation onDone={() => setStage('lock')} />
      )}

      {stage === 'lock' && (
        <LockScreen onUnlock={handleUnlock} />
      )}

      {stage === 'cake' && (
        <CakeAnimation onDone={handleCakeDone} />
      )}

      {stage === 'main' && (
        <div style={styles.app}>
          <div style={styles.content}>{renderTab()}</div>
          {visibleTabs.length > 1 && (
            <NavBar activeTab={activeTab} setActiveTab={setActiveTab} />
          )}
        </div>
      )}
    </>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
  },
  content: {
    flex: 1,
    position: 'relative',
  },
};
