import React, { useEffect, useState } from 'react';

const chapters = [
  { id: 'top', label: 'Prologue' },
  { id: 'story', label: 'The idea' },
  { id: 'about', label: 'The builder' },
  { id: 'experience', label: 'The journey' },
  { id: 'projects', label: 'The work' },
  { id: 'skills', label: 'The toolkit' },
  { id: 'contact', label: 'Epilogue' },
];

// Fixed side rail: shows where you are in the story and shifts the backdrop's mood per chapter.
export default function ChapterRail() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = chapters.map((c) => document.getElementById(c.id));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(els.indexOf(e.target));
        });
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );
    els.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.ch = String(active);
  }, [active]);

  return (
    <nav className="rail-nav" aria-label="Story chapters">
      {chapters.map((c, i) => (
        <a key={c.id} href={`#${c.id}`} className={i === active ? 'is-on' : ''} aria-label={c.label} aria-current={i === active ? 'true' : undefined}>
          <span>{c.label}</span><i />
        </a>
      ))}
    </nav>
  );
}
