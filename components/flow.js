import { useEffect, useState } from 'react';

// Phones and touch tablets get the "flow" story: native scrolling with sticky cards and
// reveal-on-enter, instead of pinned scenes scrubbed by JavaScript (which lags behind a finger).
const QUERY = '(max-width: 900px), (hover: none) and (pointer: coarse)';

export const isFlow = () => window.matchMedia(QUERY).matches;

export function useFlow() {
  const [flow, setFlow] = useState(isFlow);
  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const on = () => setFlow(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return flow;
}

const REVEAL = [
  '.story__text', '.stack', '.about__photo', '.about__text .h2', '.about .beat', '.exp__side',
  '.exp__jobs .beat', '.tk__names li', '.tk__chips .beat', '.panel--intro', '.contact__intro',
].join(',');

// Marks the page as flow and fades each block in as it enters the screen.
export function useFlowPage() {
  const flow = useFlow();
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('flow', flow);
    if (!flow || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.dataset.seen = '1';
        io.unobserve(e.target);
      }),
      { rootMargin: '0px 0px -8% 0px' }
    );
    document.querySelectorAll(REVEAL).forEach((el) => { el.dataset.r = '1'; io.observe(el); });
    return () => io.disconnect();
  }, [flow]);
}
