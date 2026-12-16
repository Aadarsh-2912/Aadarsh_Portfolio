import Lenis from 'lenis';
import { isFlow } from './flow';

// One scroll loop for the whole site: Lenis gives inertial smoothing, and every scene
// subscribes here instead of attaching its own scroll listener.
const subs = new Set();
let lenis = null;
let raf = 0;
let started = false;
let lastY = -1;

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const notify = () => {
  const y = window.scrollY;
  if (y === lastY) return;
  lastY = y;
  subs.forEach((fn) => fn(y));
};

export function initScroll() {
  if (started) return;
  started = true;
  if (reduced() || isFlow()) { // phones keep their own native momentum scrolling
    window.addEventListener('scroll', notify, { passive: true });
    return;
  }
  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1, smoothWheel: true, anchors: true });
  lenis.on('scroll', notify);
  const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
}

export function subscribe(fn) {
  subs.add(fn);
  return () => subs.delete(fn);
}

export const stopScroll = () => lenis && lenis.stop();
export const startScroll = () => lenis && lenis.start();
export const scrollToY = (y) => (lenis ? lenis.scrollTo(y) : window.scrollTo(0, y));
