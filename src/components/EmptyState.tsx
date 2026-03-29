import React from 'react';
import './EmptyState.css';

interface EmptyStateProps {
  query?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ query }) => {
  return (
    <div className="empty-state">
      {/* Stars scattered in background */}
      <div className="es-stars" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="es-star" style={{
            left: `${(i * 37 + 11) % 98}%`,
            top: `${(i * 53 + 7) % 88}%`,
            animationDelay: `${(i * 0.37).toFixed(2)}s`,
            width: i % 3 === 0 ? '3px' : i % 3 === 1 ? '2px' : '1.5px',
            height: i % 3 === 0 ? '3px' : i % 3 === 1 ? '2px' : '1.5px',
          }} />
        ))}
      </div>

      {/* Central illustration */}
      <div className="es-illustration" aria-hidden="true">
        {/* Glowing ring */}
        <div className="es-ring es-ring--outer" />
        <div className="es-ring es-ring--inner" />

        {/* Film slate icon */}
        <div className="es-slate">
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Slate body */}
            <rect x="6" y="20" width="52" height="36" rx="5" fill="url(#slate-body)" opacity="0.9" />
            {/* Slate top bar */}
            <rect x="6" y="12" width="52" height="11" rx="4" fill="url(#slate-top)" />
            {/* Clapper stripes */}
            {[0, 1, 2, 3, 4].map((i) => (
              <line
                key={i}
                x1={10 + i * 10}
                y1="12"
                x2={6 + i * 10}
                y2="23"
                stroke="rgba(240,230,255,0.35)"
                strokeWidth="3"
              />
            ))}
            {/* Play button */}
            <circle cx="32" cy="38" r="11" fill="url(#play-circle)" />
            <polygon points="29,33 29,43 40,38" fill="white" opacity="0.9" />
            {/* Sparkle dots */}
            <circle cx="16" cy="38" r="2.5" fill="url(#dot-grad)" opacity="0.7" />
            <circle cx="16" cy="46" r="1.5" fill="url(#dot-grad)" opacity="0.5" />
            <circle cx="48" cy="38" r="2.5" fill="url(#dot-grad)" opacity="0.7" />
            <circle cx="48" cy="46" r="1.5" fill="url(#dot-grad)" opacity="0.5" />
            <defs>
              <linearGradient id="slate-body" x1="6" y1="20" x2="58" y2="56" gradientUnits="userSpaceOnUse">
                <stop stopColor="#2d1054" />
                <stop offset="1" stopColor="#1a0838" />
              </linearGradient>
              <linearGradient id="slate-top" x1="6" y1="12" x2="58" y2="23" gradientUnits="userSpaceOnUse">
                <stop stopColor="#7c3aed" />
                <stop offset="1" stopColor="#9b5de5" />
              </linearGradient>
              <radialGradient id="play-circle" cx="50%" cy="50%" r="50%">
                <stop stopColor="#a855f7" />
                <stop offset="1" stopColor="#6d28d9" />
              </radialGradient>
              <radialGradient id="dot-grad" cx="50%" cy="50%" r="50%">
                <stop stopColor="#c084fc" />
                <stop offset="1" stopColor="#9b5de5" />
              </radialGradient>
            </defs>
          </svg>
        </div>

        {/* Floating sparkles */}
        <span className="es-sparkle es-sparkle--1">✦</span>
        <span className="es-sparkle es-sparkle--2">✦</span>
        <span className="es-sparkle es-sparkle--3">✧</span>
      </div>

      {/* Text */}
      <div className="es-text">
        <h3 className="es-title">
          {query ? 'No results found' : 'Nothing here yet'}
        </h3>
        {query ? (
          <p className="es-desc">
            We couldn't find any movies matching <span className="es-query">"{query}"</span>.<br />
            Try a different title or check your spelling.
          </p>
        ) : (
          <p className="es-desc">
            There are no movies to display right now.<br />
            Try searching for something!
          </p>
        )}
      </div>

      {/* Suggestion chips */}
      {query && (
        <div className="es-tips">
          <span className="es-tip-label">Try:</span>
          <span className="es-chip">Broader keywords</span>
          <span className="es-chip">Check spelling</span>
          <span className="es-chip">English title</span>
        </div>
      )}
    </div>
  );
};

export default EmptyState;
