
import React from 'react';
import { config } from '../config';

const petals = [
  { top: '10%', left: '8%', symbol: '✿', delay: '0s' },
  { top: '18%', right: '9%', symbol: '♡', delay: '1s' },
  { top: '43%', left: '4%', symbol: '✧', delay: '2s' },
  { bottom: '18%', right: '7%', symbol: '✿', delay: '0.5s' },
  { bottom: '27%', left: '10%', symbol: '♡', delay: '1.5s' },
  { top: '66%', right: '5%', symbol: '✧', delay: '2.5s' },
];

export default function HomeTab() {
  const { hero, name, age, birthday } = config;

  return (
    <main className="home-page">
      <div className="home-orb home-orb-one" />
      <div className="home-orb home-orb-two" />
      <div className="home-orb home-orb-three" />

      {/* Floating name in the background */}
      <div className="floating-name-layer" aria-hidden="true">
        <span>{name}</span>
        <span>{name}</span>
        <span>{name}</span>
      </div>

      {/* Floating decorations */}
      {petals.map((petal, index) => (
        <span
          key={index}
          className="home-petal"
          aria-hidden="true"
          style={{
            top: petal.top,
            left: petal.left,
            right: petal.right,
            bottom: petal.bottom,
            animationDelay: petal.delay,
          }}
        >
          {petal.symbol}
        </span>
      ))}

      <section className="home-content animate-fadeIn">
        <div className="birthday-pill">
          <span className="birthday-pill-dot" />
          <span>{birthday}</span>
          <span className="pill-divider">✦</span>
          <span>Chapter {age}</span>
        </div>

        <p className="home-script">{hero.subtitle}</p>

        <h1 className="home-headline">
          <span>{hero.line1}</span>
          <em>{hero.line2}</em>
        </h1>

        <div className="home-name-wrap">
          <span className="home-name-sparkle sparkle-one">✧</span>
          <h2 className="home-name">{name}</h2>
          <span className="home-name-sparkle sparkle-two">✧</span>
        </div>

        <div className="home-divider">
          <span />
          <span className="home-divider-flower">✿</span>
          <span />
        </div>

        <p className="home-dedication">{hero.dedication}</p>

        <div className="age-card">
          <span className="age-card-top">A beautiful new chapter</span>
          <span className="age-card-number">{age}</span>
          <span className="age-card-bottom">years of being wonderful</span>
          <span className="age-card-star">✦</span>
          
        </div>

        <p className="home-footer-note">
          Made with love, just for you <span>♥</span>
        </p>
      </section>
    </main>
  );
}
