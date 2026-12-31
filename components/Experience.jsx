import React, { useRef } from 'react';
import Chap from './Chap';
import { pad, useScene } from './useScene';
import { Tilt } from './FX';
import { experience } from '../data/portfolio';

// Chapter 03: one role per scroll beat, with the timeline rail filling as you go.
export default function Experience() {
  const ref = useRef(null);
  const n = experience.length;
  const step = useScene(ref, n);
  return (
    <section id="experience" ref={ref} className="scene" data-ch="3" style={{ '--vh': 1 + n * 0.95 }}>
      <div className="scene__stick">
        <Chap n="03" title="The journey" />
        <div className="wrap exp">
          <div className="exp__side">
            <h2 className="h2">Where I&apos;ve been <span className="grad">shipping</span>.</h2>
            <div className="exp__index" aria-hidden="true">
              <span className="exp__num">{pad(step + 1)}</span>
              <span className="exp__of">/ {pad(n)}</span>
            </div>
            <div className="rail" aria-hidden="true"><i /></div>
          </div>

          <ol className="beats exp__jobs">
            {experience.map((job, i) => (
              <li key={`${job.company}-${job.role}`} className={`beat ${step === i ? 'is-on' : step > i ? 'is-past' : ''}`}>
                <Tilt max={6} className={`job ${job.current ? 'job--current' : ''}`}>
                  <div className="job__top">
                    <div>
                      <h3 className="job__role">{job.role}</h3>
                      <p className="job__company">
                        {job.company}
                        {job.current && <span className="tag tag--live"><i className="ping" />Current</span>}
                      </p>
                    </div>
                    <p className="job__meta"><span>{job.period}</span><span>{job.type}</span></p>
                  </div>
                  <p className="job__summary">{job.summary}</p>
                  {job.points.length > 0 && <ul className="job__points">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>}
                  {job.stack.length > 0 && <ul className="chips">{job.stack.map((s) => <li key={s}>{s}</li>)}</ul>}
                </Tilt>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
