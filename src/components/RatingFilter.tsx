import React from 'react';
import './RatingFilter.css';

export type RatingBand = 'all' | '9+' | '8+' | '7+' | '6+' | 'below6';

export const RATING_BANDS: { label: string; value: RatingBand; min: number; max: number; color: string }[] = [
  { label: 'All',     value: 'all',    min: 0,   max: 10,  color: '#c084fc' },
  { label: '9+ ★',   value: '9+',     min: 9,   max: 10,  color: '#a3e635' },
  { label: '8+ ★',   value: '8+',     min: 8,   max: 10,  color: '#86efac' },
  { label: '7+ ★',   value: '7+',     min: 7,   max: 10,  color: '#facc15' },
  { label: '6+ ★',   value: '6+',     min: 6,   max: 10,  color: '#fb923c' },
  { label: '< 6 ★',  value: 'below6', min: 0,   max: 5.9, color: '#f87171' },
];

interface RatingFilterProps {
  active: RatingBand;
  onChange: (band: RatingBand) => void;
  counts: Record<RatingBand, number>;
}

const RatingFilter: React.FC<RatingFilterProps> = ({ active, onChange, counts }) => {
  return (
    <div className="rating-filter">
      <span className="rating-filter-label">Filter by Rating</span>
      <div className="rating-filter-pills">
        {RATING_BANDS.map((band) => (
          <button
            key={band.value}
            className={`rating-pill ${active === band.value ? 'active' : ''}`}
            style={
              active === band.value
                ? ({ '--pill-color': band.color } as React.CSSProperties)
                : ({ '--pill-color': band.color } as React.CSSProperties)
            }
            onClick={() => onChange(band.value)}
            aria-pressed={active === band.value}
          >
            <span className="pill-label">{band.label}</span>
            {counts[band.value] > 0 && (
              <span className="pill-count">{counts[band.value]}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RatingFilter;
