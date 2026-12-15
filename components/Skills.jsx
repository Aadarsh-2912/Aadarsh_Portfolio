import React from 'react';
import Reveal from './Reveal';
import { Tilt } from './FX';
import { skills } from '../data/portfolio';

export default function Skills() {
  const all = skills.flatMap((s) => s.items);
  const row = (items) => [...items, ...items];
  return (
    <section id="skills" className="section section--alt">
      <div className="wrap">
        <Reveal className="head">
          <p className="eyebrow">Skills</p>
          <h2 className="h2">The stack I <span className="grad">work in</span>.</h2>
        </Reveal>
        <div className="skills">
          {skills.map((g, i) => (
            <Reveal key={g.group} delay={i * 90}>
              <Tilt className="skill" max={8}>
                <h3>{g.group}</h3>
                <ul className="chips chips--lg">
                  {g.items.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">{row(all).map((s, i) => <span key={i}>{s}</span>)}</div>
        <div className="marquee__track marquee__track--rev">{row([...all].reverse()).map((s, i) => <span key={i}>{s}</span>)}</div>
      </div>
    </section>
  );
}
