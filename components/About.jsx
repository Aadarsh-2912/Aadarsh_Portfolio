import React, { useRef } from 'react';
import Chap from './Chap';
import { Magnetic } from './FX';
import { useScene } from './useScene';
import { asset, profile } from '../data/portfolio';

const highlights = [
  { t: 'Frontend', d: 'React, Next.js and pixel-careful, responsive UI.' },
  { t: 'Backend', d: 'Node.js APIs backed by PostgreSQL and MySQL.' },
  { t: 'Cloud', d: 'AWS deployments with automated CI/CD.' },
];

// Chapter 02: the portrait settles into place while the story is told in beats.
export default function About() {
  const ref = useRef(null);
  const step = useScene(ref, 3);
  const beat = (i) => (step === i ? 'beat is-on' : step > i ? 'beat is-past' : 'beat');
  return (
    <section id="about" ref={ref} className="scene" data-ch="2" style={{ '--vh': 3.6 }}>
      <div className="scene__stick">
        <Chap n="02" title="The builder" />
        <div className="wrap about">
          <div className="about__photo">
            <div className="about__frame">
              <img src={asset('images/about.jpg')} alt={`Portrait of ${profile.name}`} width="520" height="520" loading="lazy" />
            </div>
            <span className="about__badge">
              <b>{profile.location}</b>
              <small>Former founding engineer at Aeza</small>
            </span>
          </div>
          <div className="about__text">
            <h2 className="h2">From idea to <span className="grad">production</span>, end to end.</h2>
            <div className="beats">
              <div className={beat(0)}><p className="lead">{profile.about[0]}</p></div>
              <div className={beat(1)}><p className="lead">{profile.about[1]}</p></div>
              <div className={beat(2)}>
                <div className="hl">
                  {highlights.map((h) => (
                    <div key={h.t} className="hl__item"><b>{h.t}</b><span>{h.d}</span></div>
                  ))}
                </div>
                <div className="about__links">
                  <Magnetic><a className="btn btn--ghost" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></Magnetic>
                  <Magnetic><a className="btn btn--ghost" href={`mailto:${profile.email}`}>Email me</a></Magnetic>
                </div>
              </div>
            </div>
            <ol className="steps" aria-hidden="true">
              {[0, 1, 2].map((i) => <li key={i} className={step >= i ? 'is-on' : ''} />)}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
