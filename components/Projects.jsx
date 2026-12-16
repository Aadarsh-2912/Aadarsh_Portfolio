import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Chap from './Chap';
import { pad, useScene } from './useScene';
import { startScroll, stopScroll } from './scroll';
import { asset, projects } from '../data/portfolio';

function ProjectModal({ project, onClose }) {
  const [i, setI] = useState(0);
  const closeRef = useRef(null);
  const n = project.images.length;
  const go = useCallback((d) => setI((v) => (v + d + n) % n), [n]);
  const touch = useRef(null);
  const onTouchStart = (e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; };
  const onTouchEnd = (e) => {
    const t = touch.current;
    touch.current = null;
    if (!t || n < 2) return;
    const dx = e.changedTouches[0].clientX - t.x;
    const dy = e.changedTouches[0].clientY - t.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
  };

  useEffect(() => {
    const prevFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    stopScroll();
    closeRef.current?.focus();
    const key = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', key);
    return () => {
      document.body.style.overflow = '';
      startScroll();
      window.removeEventListener('keydown', key);
      prevFocus?.focus?.();
    };
  }, [go, onClose]);

  const cur = project.images[i];

  return createPortal(
    <div className="modal" role="dialog" aria-modal="true" aria-label={project.title} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal__panel" data-lenis-prevent>
        <button ref={closeRef} className="modal__close" onClick={onClose} aria-label="Close project details">&times;</button>

        <div className="gallery">
          <div className={`gallery__stage ${cur.mobile ? 'is-mobile' : ''}`} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <img key={cur.src} src={asset(cur.src)} alt={`${project.title}: ${cur.caption}`} />
            {n > 1 && (
              <>
                <button className="gallery__nav gallery__nav--prev" onClick={() => go(-1)} aria-label="Previous screenshot">&#8249;</button>
                <button className="gallery__nav gallery__nav--next" onClick={() => go(1)} aria-label="Next screenshot">&#8250;</button>
              </>
            )}
          </div>
          <p className="gallery__cap"><b>{i + 1}/{n}</b> {cur.caption}</p>
          {n > 1 && (
            <ul className="gallery__thumbs">
              {project.images.map((im, k) => (
                <li key={im.src}>
                  <button className={k === i ? 'is-on' : ''} onClick={() => setI(k)} aria-label={`Screenshot ${k + 1}: ${im.caption}`}>
                    <img src={asset(im.src)} alt="" loading="lazy" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="modal__info">
          <p className="eyebrow">{project.kind}</p>
          <h3 className="modal__title">{project.title}</h3>
          {project.role && <p className="modal__role">{project.role}</p>}
          <p className="modal__text">{project.overview}</p>

          <h4>Highlights</h4>
          <ul className="job__points">
            {project.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>

          <h4>Built with</h4>
          <ul className="chips">{project.stack.map((s) => <li key={s}>{s}</li>)}</ul>

          {project.links && (
            <>
              <h4>Live portals</h4>
              <ul className="portals">
                {project.links.map((l) => (
                  <li key={l.url}>
                    <a href={l.url} target="_blank" rel="noopener noreferrer">{l.label} <span aria-hidden="true">&#8599;</span></a>
                  </li>
                ))}
              </ul>
              {project.note && <p className="modal__note">{project.note}</p>}
            </>
          )}

          <div className="modal__cta">
            {project.live && <a className="btn" href={project.live} target="_blank" rel="noopener noreferrer">Visit live site <span aria-hidden="true">&#8599;</span></a>}
            {project.source && <a className="btn btn--ghost" href={project.source} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">&#8599;</span></a>}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

// Chapter 04: the page pins and the work slides past sideways.
export default function Projects() {
  const ref = useRef(null);
  const track = useRef(null);
  const [open, setOpen] = useState(null);
  const [dist, setDist] = useState(0);
  const close = useCallback(() => setOpen(null), []);

  useLayoutEffect(() => {
    const measure = () => setDist(Math.max(0, track.current.offsetWidth - window.innerWidth));
    measure();
    window.addEventListener('resize', measure);
    // The track changes width when the layout switches (rotation, resize) after the resize event.
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    return () => { window.removeEventListener('resize', measure); ro.disconnect(); };
  }, []);

  useScene(ref, 0, [dist]);

  return (
    <section
      id="projects"
      ref={ref}
      className="scene scene--h"
      data-ch="4"
      style={{ '--dist': `${dist}px`, height: `calc(${dist}px + 100svh)` }}
    >
      <div className="scene__stick">
        <Chap n="04" title="The work" />
        <div className="track" ref={track}>
          <div className="panel panel--intro">
            <h2 className="h2">Live work and things I&apos;ve <span className="grad">built</span>.</h2>
            <p className="lead">Production projects from Aeza, plus personal builds you can open right now. Keep scrolling, then click any project for screenshots and details.</p>
            <p className="panel__hint" aria-hidden="true">Scroll <span>&rarr;</span></p>
          </div>
          {projects.map((p, i) => (
            <article key={p.title} className="panel panel--card" style={{ '--i': i }}>
              <span className="panel__n" aria-hidden="true">{pad(i + 1)}</span>
              <button className="panel__media" onClick={() => setOpen(p)} aria-label={`Open ${p.title} details`}>
                <img src={asset(p.images[0].src)} alt="" loading="lazy" />
                <span className={`tag ${p.live ? 'tag--live' : ''}`}>{p.live && <i className="ping" />}{p.kind}</span>
                <span className="card__count">{p.images.length} screenshots</span>
                <span className="card__view">View details</span>
              </button>
              <div className="panel__body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul className="chips">{p.stack.slice(0, 5).map((s) => <li key={s}>{s}</li>)}</ul>
                <div className="card__links">
                  <button className="card__link card__link--btn" onClick={() => setOpen(p)}>Details <span aria-hidden="true">&rarr;</span></button>
                  {p.live && <a className="card__link" href={p.live} target="_blank" rel="noopener noreferrer">Live site <span aria-hidden="true">&#8599;</span></a>}
                  {p.source && <a className="card__link card__link--alt" href={p.source} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">&#8599;</span></a>}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="hbar" aria-hidden="true"><i /></div>
      </div>
      {open && <ProjectModal project={open} onClose={close} />}
    </section>
  );
}
