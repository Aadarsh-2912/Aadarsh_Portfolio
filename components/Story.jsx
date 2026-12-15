import React, { useRef } from 'react';
import Chap from './Chap';
import { useScene } from './useScene';

const text = 'I turn ideas into production software. React on the front, Node and AWS behind it, shipped fast and built to last.';
const words = text.split(' ');
const accent = new Set(['production', 'software.', 'shipped', 'last.']);

// Chapter 01: words light up one by one as you scroll.
export default function Story() {
  const ref = useRef(null);
  useScene(ref);
  return (
    <section id="story" ref={ref} className="scene" data-ch="1" style={{ '--vh': 2.2 }} aria-label="Introduction">
      <div className="scene__stick">
        <Chap n="01" title="The idea" />
        <div className="wrap">
          <p className="story__text" style={{ '--n': words.length }}>
            {words.map((w, i) => (
              <span key={i} className={`story__w ${accent.has(w) ? 'story__w--a' : ''}`} style={{ '--i': i }}>{w} </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
