import React, { useEffect, useRef, useState } from 'react';

const fine = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 3D tilt + cursor spotlight. Sets --rx/--ry/--mx/--my consumed by .tilt in CSS. */
export function Tilt({ as: Tag = 'div', max = 9, className = '', children, ...rest }) {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current;
    if (!el || !fine()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    if (!reduced()) {
      el.style.setProperty('--rx', `${((0.5 - y) * max).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${((x - 0.5) * max).toFixed(2)}deg`);
    }
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };
  return (
    <Tag ref={ref} className={`tilt ${className}`} onMouseMove={move} onMouseLeave={leave} {...rest}>
      {children}
    </Tag>
  );
}

/* Wrapper that pulls its child toward the pointer. */
export function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null);
  const move = (e) => {
    if (!fine() || reduced()) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  };
  const leave = () => { ref.current.style.transform = ''; };
  return <span ref={ref} className="magnetic" onMouseMove={move} onMouseLeave={leave}>{children}</span>;
}

/* Counts up from 0 once visible. */
export function Counter({ to, suffix = '', duration = 1400 }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (reduced() || !('IntersectionObserver' in window)) { setN(to); return; }
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / duration);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, duration]);
  return <span ref={ref}>{n}{suffix}</span>;
}

/* Cycles through words with a typing / deleting effect. */
export function Typewriter({ words }) {
  const [text, setText] = useState(reduced() ? words[0] : '');
  useEffect(() => {
    if (reduced()) { setText(words[0]); return; }
    let i = 0, j = 0, del = false, t;
    const step = () => {
      const word = words[i];
      j += del ? -1 : 1;
      setText(word.slice(0, j));
      let d = del ? 35 : 75;
      if (!del && j === word.length) { del = true; d = 1500; }
      else if (del && j === 0) { del = false; i = (i + 1) % words.length; d = 350; }
      t = setTimeout(step, d);
    };
    t = setTimeout(step, 600);
    return () => clearTimeout(t);
  }, [words]);
  return <span className="typed">{text}<i className="typed__caret" /></span>;
}

/* Soft spotlight + ring that trail the pointer (fine pointers only). */
export function Cursor() {
  const ring = useRef(null);
  const glow = useRef(null);
  useEffect(() => {
    if (!fine()) return;
    let tx = -100, ty = -100, rx = tx, ry = ty, gx = tx, gy = ty, raf;
    const move = (e) => {
      tx = e.clientX; ty = e.clientY;
      ring.current.classList.add('on');
      glow.current.classList.add('on');
      ring.current.classList.toggle('hover', !!(e.target.closest && e.target.closest('a, button, input, textarea, label')));
    };
    const loop = () => {
      rx += (tx - rx) * 0.2; ry += (ty - ry) * 0.2;
      gx += (tx - gx) * 0.07; gy += (ty - gy) * 0.07;
      ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      glow.current.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div ref={glow} className="cursor-glow" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
    </>
  );
}

/* Thin progress bar showing how far down the page you are. */
export function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      ref.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  return <div ref={ref} className="progress" aria-hidden="true" />;
}
