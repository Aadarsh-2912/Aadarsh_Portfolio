import React, { useEffect, useRef } from 'react';
import { useFlow } from './flow';

// [label, brand colour]
const TAGS = [
  ['React', '#61dafb'], ['Node.js', '#7ccf5a'], ['AWS', '#ff9900'], ['TypeScript', '#4f9cff'],
  ['Python', '#ffd343'], ['PostgreSQL', '#7aa6da'], ['Redis', '#ff5a4f'], ['FastAPI', '#2fd3b5'],
  ['Docker', '#4db5ff'], ['Next.js', '#f3ebdd'], ['MongoDB', '#4fd06b'], ['LLMs', '#c59bff'],
  ['pgvector', '#8fd3c3'], ['Tailwind', '#38d9f0'],
];

// Evenly spread n points over a unit sphere.
const sphere = (n) => Array.from({ length: n }, (_, i) => {
  const y = 1 - ((i + 0.5) / n) * 2;
  const r = Math.sqrt(1 - y * y);
  const a = i * Math.PI * (3 - Math.sqrt(5));
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});

const DOTS = sphere(900);
const NODES = sphere(TAGS.length);
const unit = ([x, y, z]) => { const l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; };

// Arcs that leap between technologies, lifted off the surface in the middle.
const ARCS = [[0, 1], [1, 5], [2, 8], [3, 9], [4, 7], [4, 11], [5, 12], [6, 1], [13, 0], [10, 2]].map(([a, b]) =>
  Array.from({ length: 33 }, (_, i) => {
    const t = i / 32;
    const lift = 1 + Math.sin(Math.PI * t) * 0.3;
    return unit(NODES[a].map((v, k) => v * (1 - t) + NODES[b][k] * t)).map((v) => v * lift);
  })
);

// Tilted orbits, each with a satellite.
const ORBITS = [
  { radius: 1.42, tiltX: 1.25, tiltZ: -0.35, speed: 0.0009, color: '255,140,95' },
  { radius: 1.56, tiltX: 1.5, tiltZ: 0.55, speed: -0.00065, color: '143,211,195' },
  { radius: 1.3, tiltX: 0.45, tiltZ: 1.1, speed: 0.0012, color: '255,200,150' },
];

// A 3D tech globe. It turns on its own, leans toward the pointer and can be dragged to spin.
export default function Globe() {
  const ref = useRef(null);
  const flow = useFlow();

  useEffect(() => {
    const el = ref.current;
    if (!el || flow) return undefined;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = el.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const tags = [...el.querySelectorAll('span')];
    let size = 0, spin = 0.6, tilt = -0.35, fling = 0, raf = 0, last = 0, drag = null;

    const draw = (t = 0) => {
      const w = el.offsetWidth;
      if (!w) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (w !== size) {
        size = w;
        canvas.width = canvas.height = w * dpr;
      }
      const style = document.documentElement.style;
      const px = parseFloat(style.getPropertyValue('--px')) || 0;
      const py = parseFloat(style.getPropertyValue('--py')) || 0;
      const dt = last ? Math.min(50, t - last) : 0;
      last = t;
      if (!drag) {
        spin += dt * 0.00022 + fling;
        fling *= 0.95;
        tilt += (-0.35 + py * 0.45 - tilt) * 0.04;
      }
      const c = w / 2;
      const R = w * 0.3;
      const turn = spin + px * 0.5;
      const cs = Math.cos(turn), ss = Math.sin(turn), ct = Math.cos(tilt), st = Math.sin(tilt);

      // Rotate, then project with a little perspective. z > 0 faces the viewer.
      const view = (x, y, z) => {
        const k = 4 / (4 - z);
        return [c + x * R * k, c + y * R * k, z, k];
      };
      const project = ([x, y, z]) => {
        const x1 = x * cs + z * ss, z1 = z * cs - x * ss;
        return view(x1, y * ct - z1 * st, y * st + z1 * ct);
      };
      const line = (a, b, color, width = 1) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      };
      const orbit = (o, a) => {
        const x = Math.cos(a) * o.radius, y0 = Math.sin(a) * o.radius;
        const y = y0 * Math.cos(o.tiltX), z = y0 * Math.sin(o.tiltX);
        const cz = Math.cos(o.tiltZ), sz = Math.sin(o.tiltZ);
        return view(x * cz - y * sz, x * sz + y * cz, z);
      };
      // Half of every orbit passes behind the planet and half in front.
      const orbits = (front) => ORBITS.forEach((o) => {
        for (let i = 0; i < 90; i++) {
          const a = orbit(o, (i / 90) * Math.PI * 2), b = orbit(o, ((i + 1) / 90) * Math.PI * 2);
          if ((a[2] > 0) === front) line(a, b, `rgba(${o.color},${front ? 0.45 : 0.14})`);
        }
        const head = t * o.speed;
        for (let i = 24; i >= 0; i--) {
          const p = orbit(o, head - Math.sign(o.speed) * i * 0.035);
          if ((p[2] > 0) !== front) continue;
          ctx.fillStyle = `rgba(${o.color},${(1 - i / 25) * (front ? 1 : 0.35)})`;
          ctx.beginPath(); ctx.arc(p[0], p[1], (i ? 2.4 * (1 - i / 30) : 4.5) * p[3], 0, Math.PI * 2); ctx.fill();
        }
      });

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, w);

      const halo = ctx.createRadialGradient(c, c, R * 0.85, c, c, R * 1.6);
      halo.addColorStop(0, 'rgba(255,106,61,0.45)');
      halo.addColorStop(0.3, 'rgba(255,106,61,0.14)');
      halo.addColorStop(1, 'rgba(255,106,61,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, w);

      orbits(false);

      const body = ctx.createRadialGradient(c - R * 0.45, c - R * 0.5, R * 0.05, c, c, R * 1.05);
      body.addColorStop(0, 'rgba(120,58,36,0.96)');
      body.addColorStop(0.45, 'rgba(34,30,28,0.94)');
      body.addColorStop(1, 'rgba(8,18,18,0.94)');
      ctx.fillStyle = body;
      ctx.beginPath(); ctx.arc(c, c, R * 1.02, 0, Math.PI * 2); ctx.fill();

      // Surface: a shell of dots, warm on the lit side and teal in shadow.
      for (const d of DOTS) {
        const p = project(d);
        const front = p[2] > 0;
        const lit = Math.max(0, (-(p[0] - c) - (p[1] - c)) / (R * 1.6) + 0.45);
        const a = front ? 0.25 + p[2] * 0.6 : 0.07;
        ctx.fillStyle = lit > 0.5 ? `rgba(255,170,120,${a})` : `rgba(143,211,195,${a * 0.8})`;
        const r = (front ? 1 + p[2] * 0.7 : 0.8) * (w / 520);
        ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2);
      }

      const rim = ctx.createLinearGradient(c - R, c - R, c + R, c + R);
      rim.addColorStop(0, 'rgba(255,190,140,0.95)');
      rim.addColorStop(0.5, 'rgba(255,106,61,0.25)');
      rim.addColorStop(1, 'rgba(143,211,195,0.7)');
      ctx.strokeStyle = rim;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(c, c, R * 1.02, 0, Math.PI * 2); ctx.stroke();

      ARCS.forEach((arc, n) => {
        const pts = arc.map(project);
        for (let i = 1; i < pts.length; i++) {
          const z = pts[i][2];
          line(pts[i - 1], pts[i], `rgba(255,140,95,${z > 0 ? 0.15 + z * 0.3 : 0.05})`, 1.2);
        }
        const head = Math.floor(((t * 0.00035 + n * 0.29) % 1.4) * 32);
        for (let i = Math.max(1, head - 7); i <= Math.min(32, head); i++) {
          if (pts[i][2] > -0.1) line(pts[i - 1], pts[i], `rgba(255,236,205,${1 - (head - i) / 8})`, 2.4);
        }
      });

      orbits(true);

      // Labels float just above their point on the surface; far ones slip behind the globe.
      NODES.forEach((node, i) => {
        const base = project(node);
        const top = project(node.map((v) => v * 1.3));
        const z = top[2] / 1.3;
        if (z > 0) {
          line(base, top, `rgba(255,190,140,${z * 0.7})`);
          ctx.fillStyle = TAGS[i][1];
          ctx.beginPath(); ctx.arc(base[0], base[1], 3, 0, Math.PI * 2); ctx.fill();
        }
        const tag = tags[i];
        tag.style.transform = `translate(${top[0]}px, ${top[1]}px) translate(-50%, -50%) scale(${(0.82 + z * 0.22).toFixed(3)})`;
        tag.style.opacity = (z > 0 ? 0.6 + z * 0.4 : Math.max(0.1, 0.6 + z)).toFixed(3);
        tag.style.zIndex = z > 0 ? 3 : 1;
      });
    };

    const down = (e) => { drag = { x: e.clientX, y: e.clientY }; el.setPointerCapture(e.pointerId); };
    const move = (e) => {
      if (!drag) return;
      fling = (e.clientX - drag.x) * 0.006;
      spin += fling;
      tilt = Math.max(-1.2, Math.min(1.2, tilt - (e.clientY - drag.y) * 0.006));
      drag = { x: e.clientX, y: e.clientY };
      if (still) draw();
    };
    const up = () => { drag = null; };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    const off = () => {
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
    };

    const loop = (t) => { draw(t); raf = requestAnimationFrame(loop); };
    if (still) {
      const ro = new ResizeObserver(() => draw());
      ro.observe(el);
      return () => { ro.disconnect(); off(); };
    }
    // Only animate while the prologue is on screen.
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (e.isIntersecting) raf = requestAnimationFrame(loop);
    });
    io.observe(el.closest('section'));
    return () => { io.disconnect(); cancelAnimationFrame(raf); off(); };
  }, [flow]);

  return (
    <div className="globe" aria-hidden="true">
      <div className="globe__stage" ref={ref}>
        <canvas />
        {TAGS.map(([label, color]) => <span key={label} style={{ '--c': color }}><i />{label}</span>)}
      </div>
    </div>
  );
}
