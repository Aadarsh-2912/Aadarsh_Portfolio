import React, { useRef } from 'react';
import Chap from './Chap';
import { useScene } from './useScene';

const text = 'I turn ideas into production software. React on the front, Node and AWS behind it, shipped fast and built to last.';
const words = text.split(' ');
const accent = new Set(['production', 'software.', 'shipped', 'last.']);

// --at is the scroll progress where each piece arrives, timed to the words that mention it.
const stages = [
  { t: 'Idea', at: 0.02 },
  { t: 'Interface', at: 0.24 },
  { t: 'Systems', at: 0.42 },
  { t: 'Shipped', at: 0.66 },
];

// Chapter 01: words light up as you scroll, and the product they describe assembles beside them.
export default function Story() {
  const ref = useRef(null);
  useScene(ref);
  return (
    <section id="story" ref={ref} className="scene" data-ch="1" style={{ '--vh': 2.6 }} aria-label="Introduction">
      <div className="scene__stick">
        <Chap n="01" title="The idea" />
        <div className="wrap story">
          <div>
            <p className="story__text" style={{ '--n': words.length }}>
              {words.map((w, i) => (
                <span key={i} className={`story__w ${accent.has(w) ? 'story__w--a' : ''}`} style={{ '--i': i }}>{w} </span>
              ))}
            </p>
            <ol className="story__stages" aria-hidden="true">
              {stages.map((s) => <li key={s.t} style={{ '--at': s.at }}><i />{s.t}</li>)}
            </ol>
          </div>

          <div className="stack" aria-hidden="true">
            <div className="stack__rig">
              <div className="layer layer--cloud" style={{ '--at': 0.5 }}>
                <p className="layer__bar"><b>Cloud</b><span>AWS · CI/CD</span></p>
                <div className="layer__nodes">{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div>
              </div>
              <div className="layer layer--api" style={{ '--at': 0.4 }}>
                <p className="layer__bar"><b>API</b><span>Node.js</span></p>
                <pre className="layer__code">{`app.get('/api/ideas', async (req, res) => {
  const ideas = await db.ideas.findMany();
  res.json({ status: 'ready', ideas });
});`}</pre>
              </div>
              <div className="layer layer--ui" style={{ '--at': 0.22 }}>
                <p className="layer__bar"><b>Interface</b><span>React</span></p>
                <div className="layer__mock"><i /><i /><i /><i /><i /></div>
              </div>
              <div className="stack__spark" style={{ '--at': 0.22 }}><span>The idea</span></div>
              <div className="stack__live" style={{ '--at': 0.66 }}><b>✓</b>Live in production</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
