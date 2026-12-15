import React from 'react';
import { profile } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p>&copy; {new Date().getFullYear()} {profile.name}. Built with React and Vite.</p>
        <p className="footer__links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href="#top">Back to top &uarr;</a>
        </p>
      </div>
    </footer>
  );
}
