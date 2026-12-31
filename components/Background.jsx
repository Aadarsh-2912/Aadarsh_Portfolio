import React, { useEffect, useRef } from 'react';
import { isFlow } from './flow';

const DEPTH = 2400; // how far the world stretches before it repeats
const FOCAL = 520;
const RING_GAP = 400;

// Icosahedron: the wireframe solid that turns as the story advances.
const PHI = (1 + Math.sqrt(5)) / 2;
const VERTS = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
];
const EDGES = [];
VERTS.forEach((a, i) => VERTS.forEach((b, j) => {
  if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 2.01) EDGES.push([i, j]);
}));
const linked = (i, j) => EDGES.some(([a, b]) => (a === i && b === j) || (a === j && b === i));
const FACES = [];
for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let k = j + 1; k < 12; k++) {
  if (linked(i, j) && linked(j, k) && linked(i, k)) FACES.push([i, j, k]);
}

const wrap = (v) => ((v % DEPTH) + DEPTH) % DEPTH;

// Fixed backdrop: a 3D world the camera flies through as you scroll.
// Drawn on a 2D canvas with perspective projection, so it needs no 3D library.
export default function Background() {
  const ref = useRef(null);

  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext('2d');
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const still = reduce || isFlow(); // phones draw one static frame to keep scrolling smooth
    const aim = { x: 0, y: 0 };
    const look = { x: 0, y: 0 };
    let w = 0, h = 0, stars = [], raf = 0, cam = window.scrollY * 0.55, solid = 0;

    const resize = () => {
      // Mobile toolbars fire resize while scrolling; only rebuild when the width changes.
      if (window.innerWidth === w) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      c.width = w * dpr; c.height = h * dpr;
      c.style.width = `${w}px`; c.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(260, Math.floor((w * h) / 5200));
      stars = Array.from({ length: n }, () => ({
        x: (Math.random() - 0.5) * w * 3,
        y: (Math.random() - 0.5) * h * 3,
        z: Math.random() * DEPTH,
        warm: Math.random() < 0.3,
      }));
    };

    const draw = (t = 0) => {
      const target = window.scrollY * 0.55;
      const speed = still ? 0 : target - cam;
      cam += speed * 0.09;
      look.x += (aim.x - look.x) * 0.05;
      look.y += (aim.y - look.y) * 0.05;
      if (!still) {
        root.style.setProperty('--px', look.x.toFixed(3));
        root.style.setProperty('--py', look.y.toFixed(3));
      }
      const drift = still ? 0 : t * 0.02;
      const cx = w / 2 - look.x * 40, cy = h / 2 - look.y * 30;
      ctx.clearRect(0, 0, w, h);

      // Stars, stretched into streaks while the camera is moving fast.
      const streak = Math.max(-90, Math.min(90, speed * 0.25));
      for (const s of stars) {
        const z = wrap(s.z - cam - drift) + 40;
        const k = FOCAL / z;
        const x = cx + (s.x - look.x * 120) * k, y = cy + (s.y - look.y * 90) * k;
        if (x < -40 || x > w + 40 || y < -40 || y > h + 40) continue;
        const a = Math.min(1, (1 - z / DEPTH) * 1.4) * Math.min(1, z / 220);
        const color = s.warm ? `rgba(255,140,95,${a})` : `rgba(235,240,225,${a * 0.8})`;
        const r = Math.min(2.6, 1.1 * k);
        if (Math.abs(streak) > 4) {
          const k2 = FOCAL / Math.max(40, z + streak);
          ctx.strokeStyle = color;
          ctx.lineWidth = r;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(cx + (s.x - look.x * 120) * k2, cy + (s.y - look.y * 90) * k2);
          ctx.stroke();
        } else {
          ctx.fillStyle = color;
          ctx.fillRect(x - r / 2, y - r / 2, r, r);
        }
      }

      // A floor grid running to the horizon.
      const horizon = cy + h * 0.08, drop = h * 0.62;
      ctx.lineWidth = 1;
      for (let i = 0; i < 16; i++) {
        const z = wrap(i * (DEPTH / 16) - cam - drift) + 40;
        const y = horizon + (drop * FOCAL * 0.6) / z;
        if (y > h) continue;
        ctx.strokeStyle = `rgba(255,106,61,${Math.max(0, 1 - z / (DEPTH * 0.7)) * 0.26})`;
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
      const fade = ctx.createLinearGradient(0, horizon, 0, h);
      fade.addColorStop(0, 'rgba(143,211,195,0)');
      fade.addColorStop(1, 'rgba(143,211,195,0.2)');
      ctx.strokeStyle = fade;
      ctx.beginPath();
      for (let i = -12; i <= 12; i++) {
        ctx.moveTo(cx + i * 10, horizon);
        ctx.lineTo(cx + i * w * 0.16 - look.x * 90, h);
      }
      ctx.stroke();

      // Hexagonal gates that rush past, giving the sense of travelling forward.
      const radius = Math.max(w, h) * 0.75;
      ctx.lineWidth = 1;
      for (let i = 0; i < DEPTH / RING_GAP; i++) {
        const z = wrap(i * RING_GAP - cam - drift) + 40;
        const k = FOCAL / z;
        const a = (1 - z / DEPTH) * Math.min(1, (z - 40) / 500) * 0.22;
        const turn = i * 0.35 + cam * 0.00035;
        ctx.strokeStyle = i % 2 ? `rgba(143,211,195,${a})` : `rgba(255,106,61,${a})`;
        ctx.beginPath();
        for (let v = 0; v <= 6; v++) {
          const ang = turn + (v * Math.PI) / 3;
          const x = cx + (Math.cos(ang) * radius - look.x * 120) * k;
          const y = cy + (Math.sin(ang) * radius - look.y * 90) * k;
          if (v) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        }
        ctx.stroke();
      }

      // The solid drifts from side to side as chapters change.
      const spinY = cam * 0.0016 + drift * 0.012 + look.x * 0.6;
      const spinX = cam * 0.0009 + drift * 0.007 + look.y * 0.4;
      const size = Math.min(w, h) * 0.17;
      const ox = w * (0.5 + 0.34 * Math.cos(cam * 0.00075)), oy = h * (0.5 + 0.16 * Math.sin(cam * 0.0011));
      const pts = VERTS.map(([x, y, z]) => {
        const x1 = x * Math.cos(spinY) + z * Math.sin(spinY);
        const z1 = z * Math.cos(spinY) - x * Math.sin(spinY);
        const y1 = y * Math.cos(spinX) - z1 * Math.sin(spinX);
        const z2 = y * Math.sin(spinX) + z1 * Math.cos(spinX);
        const k = 5 / (5 + z2);
        return [ox + x1 * size * k, oy + y1 * size * k, k, x1, y1, z2];
      });
      // The first two chapters have their own centrepieces, so the solid stays out of their way.
      const wanted = w > 900 && Number(root.dataset.ch || 0) < 2 ? 0 : 1;
      solid += (wanted - solid) * (still ? 1 : 0.06);
      ctx.globalAlpha = solid;
      // Glassy faces, lit from the upper left. Only the near side is filled.
      for (const [i, j, k] of FACES) {
        const nx = pts[i][3] + pts[j][3] + pts[k][3], ny = pts[i][4] + pts[j][4] + pts[k][4], nz = pts[i][5] + pts[j][5] + pts[k][5];
        if (nz > 0) continue;
        const lit = Math.max(0, (-nx - ny - nz) / (Math.hypot(nx, ny, nz) * 1.73));
        ctx.fillStyle = `rgba(255,${Math.round(106 + lit * 80)},${Math.round(61 + lit * 60)},${0.015 + lit * 0.13})`;
        ctx.beginPath();
        ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[j][0], pts[j][1]); ctx.lineTo(pts[k][0], pts[k][1]);
        ctx.fill();
      }
      for (const [i, j] of EDGES) {
        const near = (pts[i][2] + pts[j][2]) / 2;
        ctx.strokeStyle = `rgba(255,150,105,${Math.max(0.04, (near - 0.75) * 0.55)})`;
        ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[j][0], pts[j][1]); ctx.stroke();
      }
      ctx.globalAlpha = 1;

      if (!still) raf = requestAnimationFrame(draw);
    };

    const move = (e) => { aim.x = (e.clientX / w) * 2 - 1; aim.y = (e.clientY / h) * 2 - 1; };
    const leave = () => { aim.x = aim.y = 0; };
    resize(); draw();
    const onResize = () => { resize(); if (still) draw(); };
    window.addEventListener('resize', onResize);
    if (!still) window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div className="bg" aria-hidden="true">
      <i className="bg__blob b1" /><i className="bg__blob b2" /><i className="bg__blob b3" />
      <canvas ref={ref} />
      <div className="bg__vignette" />
    </div>
  );
}
