import React, { useRef } from 'react';
import Chap from './Chap';
import { pad, useScene } from './useScene';
import { skills } from '../data/portfolio';

// Chapter 05: the toolkit, one discipline at a time.
export default function Skills() {
  const ref = useRef(null);
  const n = skills.length;
  const step = useScene(ref, n);
  const all = skills.flatMap((s) => s.items);
  const row = (items) => [...items, ...items];
  return (
    <section id="skills" ref={ref} className="scene" data-ch="5" style={{ '--vh': 1 + n * 0.8 }}>
      <div className="scene__stick">
        <Chap n="05" title="The toolkit" />
        <div className="wrap tk">
          <ol className="tk__names" style={{ '--n': n }}>
            {skills.map((g, i) => (
              <li key={g.group} className={step === i ? 'is-on' : ''} style={{ '--i': i }}><sup>{pad(i + 1)}</sup>{g.group}</li>
            ))}
          </ol>
          <div className="beats tk__chips">
            {skills.map((g, i) => (
              <ul key={g.group} style={{ '--i': i }} className={`chips chips--lg beat ${step === i ? 'is-on' : step > i ? 'is-past' : ''}`}>
                {g.items.map((s, k) => <li key={s} style={{ '--k': k }}>{s}</li>)}
              </ul>
            ))}
          </div>
        </div>
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">{row(all).map((s, i) => <span key={i}>{s}</span>)}</div>
        </div>
      </div>
    </section>
  );
}
