import { useEffect, useState } from 'react';
import { subscribe } from './scroll';
import { useFlow } from './flow';

// Drives a tall "scene" section. Sets --p (0..1) on it as you scroll through,
// and returns the active step when the scene is split into `steps` beats.
// Geometry is measured once (and on resize) so the per-frame work never forces layout.
export function useScene(ref, steps = 0, deps = []) {
  const [step, setStep] = useState(0);
  const flow = useFlow();
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (flow) { el.style.removeProperty('--p'); return undefined; }
    let top = 0;
    let total = 1;
    let lastP = -1;
    let lastStep = -1;

    const apply = (y) => {
      const p = Math.min(1, Math.max(0, (y - top) / total));
      if (p === lastP) return; // fully above/below the scene: nothing to repaint
      lastP = p;
      el.style.setProperty('--p', p.toFixed(4));
      if (steps) {
        const s = Math.min(steps - 1, Math.floor(p * steps));
        if (s !== lastStep) { lastStep = s; setStep(s); }
      }
    };
    const measure = () => {
      top = el.getBoundingClientRect().top + window.scrollY;
      // Use the pinned box's own height, not innerHeight, so browser toolbars can't skew progress.
      total = Math.max(1, el.offsetHeight - el.firstElementChild.offsetHeight);
      lastP = -1;
      apply(window.scrollY);
    };

    measure();
    const unsub = subscribe(apply);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(document.body);
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
    return () => {
      unsub();
      ro.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('load', measure);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, steps, flow, ...deps]);
  return step;
}

export const pad = (n) => String(n).padStart(2, '0');
