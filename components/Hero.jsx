import React, { useRef } from 'react';
import { profile, projects, skills } from '../data/portfolio';
import { Counter, Magnetic, Typewriter } from './FX';
import { useScene } from './useScene';
import Globe from './Globe';

const words = ['fast web apps.', 'scalable APIs.', 'cloud infrastructure.', 'things that ship.'];
const techCount = skills.reduce((n, g) => n + g.items.length, 0);
const liveCount = projects.filter((p) => p.live).length;

// Prologue: the name opens huge, then shrinks away as the intro rises in behind it.
export default function Hero() {
  const ref = useRef(null);
  useScene(ref);
  return (
    <section id="top" ref={ref} className="scene scene--hero" data-ch="0" style={{ '--vh': 2.2 }}>
      <div className="scene__stick">
        <div className="wrap hero">
          <div className="hero__head">
            <p className="pill rise" style={{ '--d': '0ms' }}>
              Previously Founding Full Stack Engineer at Aeza
            </p>
            <h1 className="hero__title">
              <span className="hero__line hero__hi">
                {['Hi,', "I'm"].map((w, i) => <span key={w} className="word rise" style={{ '--d': `${100 + i * 90}ms` }}>{w}&nbsp;</span>)}
              </span>
              <span className="hero__line hero__name">
                {profile.name.split(' ').map((w, i) => (
                  <span key={w} className="word rise solid" data-text={w} style={{ '--d': `${290 + i * 110}ms` }}><span className="grad">{w}&nbsp;</span></span>
                ))}
              </span>
            </h1>
            <p className="hero__type rise" style={{ '--d': '560ms' }}>I build <Typewriter words={words} /></p>
          </div>

          <Globe />

          <div className="hero__reveal">
            <div>
              <p className="hero__lead">{profile.intro}</p>
              <div className="hero__actions">
                <Magnetic><a href="#projects" className="btn">See my work <span aria-hidden="true">&rarr;</span></a></Magnetic>
                <Magnetic><a href="#experience" className="btn btn--ghost">Experience at Aeza</a></Magnetic>
              </div>
            </div>
            <dl className="hero__stats">
              <div><dt><Counter to={projects.length} /></dt><dd>Projects</dd></div>
              <div><dt><Counter to={liveCount} /></dt><dd>Live sites</dd></div>
              <div><dt><Counter to={techCount} suffix="+" /></dt><dd>Technologies</dd></div>
            </dl>
          </div>
        </div>
        <a href="#story" className="scroll-cue rise" style={{ '--d': '1100ms' }} aria-label="Scroll down">
          <span>Scroll</span><i aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
