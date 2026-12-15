import React from 'react';

// Small chapter label pinned to the top-left of each scene.
export default function Chap({ n, title }) {
  return (
    <p className="chap" aria-hidden="true">
      <b>{n}</b><span>{title}</span>
    </p>
  );
}
