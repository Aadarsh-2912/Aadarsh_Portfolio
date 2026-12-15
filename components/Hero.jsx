import React from 'react';
import { profile, projects, skills } from '../data/portfolio';
import { Counter, Magnetic, Tilt, Typewriter } from './FX';

const words = ['fast web apps.', 'scalable APIs.', 'cloud infrastructure.', 'things that ship.'];
const techCount = skills.reduce((n, g) => n + g.items.length, 0);
const liveCount = projects.filter((p) => p.live).length;
const strip = ['Building at Aeza', 'Full stack', 'React', 'Node.js', 'AWS', 'Founding engineer', 'MongoDB', 'MySQL'];

export default function Hero() {
  const greet = ['Hi,', "I'm"];
  return (
    <section id="top" className="hero">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="pill rise" style={{ '--d': '0ms' }}>
            <span className="pill__dot" /> Founding Full Stack Engineer at Aeza
          </p>
          <h1 className="hero__title">
            <span className="hero__line">
              {greet.map((w, i) => <span key={w} className="word rise" style={{ '--d': `${100 + i * 90}ms` }}>{w}&nbsp;</span>)}
            </span>
            <span className="hero__line hero__name">
              {profile.name.split(' ').map((w, i) => (
                <span key={w} className="word rise grad" style={{ '--d': `${290 + i * 110}ms` }}>{w}&nbsp;</span>
              ))}
            </span>
            <span className="hero__line hero__type rise" style={{ '--d': '560ms' }}>
              I build <Typewriter words={words} />
            </span>
          </h1>
          <p className="hero__lead rise" style={{ '--d': '700ms' }}>{profile.intro}</p>
          <div className="hero__actions rise" style={{ '--d': '820ms' }}>
            <Magnetic><a href="#projects" className="btn">See my work <span aria-hidden="true">&rarr;</span></a></Magnetic>
            <Magnetic><a href="#experience" className="btn btn--ghost">Experience at Aeza</a></Magnetic>
          </div>
          <dl className="hero__stats rise" style={{ '--d': '940ms' }}>
            <div><dt><Counter to={projects.length} /></dt><dd>Projects</dd></div>
            <div><dt><Counter to={liveCount} /></dt><dd>Live sites</dd></div>
            <div><dt><Counter to={techCount} suffix="+" /></dt><dd>Technologies</dd></div>
          </dl>
        </div>

        <div className="hero__visual rise" style={{ '--d': '400ms' }}>
          <Tilt className="term" max={12} aria-hidden="true">
            <div className="term__bar">
              <i /><i /><i />
              <span>aadarsh.js</span>
            </div>
            <pre className="term__body">
<span className="c">// who am i</span>{'\n'}
<span className="k">const</span> <span className="v">developer</span> <span className="o">=</span> {'{'}{'\n'}
{'  '}name: <span className="s">&apos;Aadarsh Anand&apos;</span>,{'\n'}
{'  '}role: <span className="s">&apos;Full Stack&apos;</span>,{'\n'}
{'  '}team: <span className="s">&apos;Aeza&apos;</span>,{'\n'}
{'  '}stack: [<span className="s">&apos;React&apos;</span>, <span className="s">&apos;Node&apos;</span>, <span className="s">&apos;AWS&apos;</span>],{'\n'}
{'  '}shipping: <span className="b">true</span>,{'\n'}
{'}'};{'\n'}
<span className="caret" />
            </pre>
          </Tilt>
          <span className="float f1">React</span>
          <span className="float f2">Node.js</span>
          <span className="float f3">AWS</span>
          <span className="float f4">PostgreSQL</span>
        </div>
      </div>

      <div className="band" aria-hidden="true">
        <div className="band__track">
          {[...strip, ...strip].map((s, i) => <span key={i}>{s}</span>)}
        </div>
      </div>
    </section>
  );
}
