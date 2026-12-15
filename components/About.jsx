import React from 'react';
import Reveal from './Reveal';
import { Magnetic, Tilt } from './FX';
import { asset, profile } from '../data/portfolio';

const highlights = [
  { t: 'Frontend', d: 'React, Next.js and pixel-careful, responsive UI.' },
  { t: 'Backend', d: 'Node.js APIs backed by MongoDB and MySQL.' },
  { t: 'Cloud', d: 'AWS deployments with automated CI/CD.' },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap about">
        <Reveal className="about__photo">
          <div className="ring" aria-hidden="true" />
          <Tilt className="about__frame" max={8}>
            <img src={asset('images/about.jpg')} alt={`Portrait of ${profile.name}`} width="520" height="520" loading="lazy" />
          </Tilt>
          <span className="about__badge">
            <b>{profile.location}</b>
            <small>Founding engineer at Aeza</small>
          </span>
        </Reveal>
        <Reveal className="about__text" delay={100}>
          <p className="eyebrow">About</p>
          <h2 className="h2">From idea to <span className="grad">production</span>, end to end.</h2>
          {profile.about.map((p) => <p key={p} className="lead">{p}</p>)}
          <div className="hl">
            {highlights.map((h) => (
              <Tilt key={h.t} className="hl__item" max={10}>
                <b>{h.t}</b><span>{h.d}</span>
              </Tilt>
            ))}
          </div>
          <div className="about__links">
            <Magnetic><a className="btn btn--ghost" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></Magnetic>
            <Magnetic><a className="btn btn--ghost" href={`mailto:${profile.email}`}>Email me</a></Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
