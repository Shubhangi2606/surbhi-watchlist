import React from 'react';
import './NoPoster.css';

interface NoPosterProps {
  title?: string;
  size?: 'normal' | 'small';
}

const NoPoster: React.FC<NoPosterProps> = ({ title = '', size = 'normal' }) => {
  const initials = title
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

  return (
    <div className={`no-poster no-poster--${size}`}>
      {/* Animated background grid */}
      <div className="np-grid" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="np-grid-cell" />
        ))}
      </div>

      {/* Floating orbs */}
      <div className="np-orb np-orb--1" aria-hidden="true" />
      <div className="np-orb np-orb--2" aria-hidden="true" />

      {/* Film reel SVG icon */}
      <div className="np-icon-wrap" aria-hidden="true">
        <svg className="np-reel" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="40" r="36" stroke="url(#reel-ring)" strokeWidth="2.5" strokeDasharray="6 4" />
          <circle cx="40" cy="40" r="22" stroke="url(#reel-ring2)" strokeWidth="1.5" />
          <circle cx="40" cy="40" r="8" fill="url(#reel-core)" />
          {/* Sprocket holes */}
          {[0, 60, 120, 180, 240, 300].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 40 + 28 * Math.cos(rad);
            const cy = 40 + 28 * Math.sin(rad);
            return <circle key={i} cx={cx} cy={cy} r="3.5" fill="url(#reel-hole)" />;
          })}
          <defs>
            <linearGradient id="reel-ring" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop stopColor="#9b5de5" />
              <stop offset="1" stopColor="#c084fc" />
            </linearGradient>
            <linearGradient id="reel-ring2" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop stopColor="#c084fc" stopOpacity="0.5" />
              <stop offset="1" stopColor="#e9d5ff" stopOpacity="0.2" />
            </linearGradient>
            <radialGradient id="reel-core" cx="50%" cy="50%" r="50%">
              <stop stopColor="#7c3aed" />
              <stop offset="1" stopColor="#4c1d95" />
            </radialGradient>
            <radialGradient id="reel-hole" cx="50%" cy="50%" r="50%">
              <stop stopColor="#c084fc" stopOpacity="0.7" />
              <stop offset="1" stopColor="#9b5de5" stopOpacity="0.3" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      {/* Initials or fallback */}
      {initials ? (
        <div className="np-initials">{initials}</div>
      ) : (
        <div className="np-no-title">?</div>
      )}

      {/* Label */}
      <div className="np-label">No Poster</div>
    </div>
  );
};

export default NoPoster;
