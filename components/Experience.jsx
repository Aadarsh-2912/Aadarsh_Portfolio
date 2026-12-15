import React, { useEffect, useRef } from 'react';
import Reveal from './Reveal';
import { Tilt } from './FX';
import { experience } from '../data/portfolio';

export default function Experience() {
  const ref = useRef(null);

  // The glowing line fills as the timeline scrolls through the viewport.
  useEffect(() => {
    const el = ref.current;
    const on = () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - r.top) / r.height));
      el.style.setProperty('--p', p.toFixed(3));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);

  return (
    <section id="experience" className="section section--alt">
      <div className="wrap">
        <Reveal className="head">
          <p className="eyebrow">Experience</p>
          <h2 className="h2">Where I&apos;ve been <span className="grad">shipping</span>.</h2>
        </Reveal>

        <ol className="timeline" ref={ref}>
          {experience.map((job, i) => (
            <Reveal as="li" key={`${job.company}-${job.role}`} delay={i * 90} className="job-wrap">
              <span className="job__dot" aria-hidden="true" />
              <Tilt className={`job ${job.current ? 'job--current' : ''}`} max={3}>
                <div className="job__top">
                  <div>
                    <h3 className="job__role">{job.role}</h3>
                    <p className="job__company">
                      {job.company}
                      {job.current && <span className="tag tag--live"><i className="ping" />Current</span>}
                    </p>
                  </div>
                  <p className="job__meta">
                    <span>{job.period}</span>
                    <span>{job.type}</span>
                  </p>
                </div>
                <p className="job__summary">{job.summary}</p>
                {job.points.length > 0 && (
                  <ul className="job__points">
                    {job.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                )}
                {job.stack.length > 0 && (
                  <ul className="chips">
                    {job.stack.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                )}
              </Tilt>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
