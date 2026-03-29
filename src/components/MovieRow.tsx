import React, { useRef } from 'react';
import type { Movie } from '../types/movie';
import { IMAGE_BASE_URL } from '../services/tmdb';
import NoPoster from './NoPoster';
import './MovieRow.css';

interface MovieRowProps {
  title: string;
  subtitle?: string;
  icon: string;
  movies: Movie[];
  loading: boolean;
  accentColor?: string;
}

const RowCard: React.FC<{ movie: Movie }> = ({ movie }) => {
  const [imgError, setImgError] = React.useState(false);
  const hasPoster = Boolean(movie.poster_path) && !imgError;

  const year = movie.release_date ? movie.release_date.slice(0, 4) : 'N/A';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
  const ratingColor =
    movie.vote_average >= 7 ? '#a3e635' : movie.vote_average >= 5 ? '#facc15' : '#f87171';

  return (
    <div className="row-card">
      <div className="row-card-poster-wrap">
        {hasPoster ? (
          <img
            src={`${IMAGE_BASE_URL}${movie.poster_path}`}
            alt={movie.title}
            className="row-card-poster"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <NoPoster title={movie.title} size="small" />
        )}
        <div className="row-card-hover-overlay">
          <p className="row-card-overview">
            {movie.overview || 'No description available.'}
          </p>
        </div>
        <span className="row-card-rating" style={{ color: ratingColor }}>
          ★ {rating}
        </span>
      </div>
      <div className="row-card-info">
        <p className="row-card-title">{movie.title}</p>
        <span className="row-card-year">{year}</span>
      </div>
    </div>
  );
};

const SkeletonRowCard: React.FC = () => (
  <div className="row-card skeleton-row-card">
    <div className="row-card-poster-wrap">
      <div className="skeleton-poster-row shimmer" />
    </div>
    <div className="row-card-info">
      <div className="skeleton-line shimmer" style={{ width: '85%', height: 12 }} />
      <div className="skeleton-line shimmer" style={{ width: '45%', height: 10, marginTop: 6 }} />
    </div>
  </div>
);

const MovieRow: React.FC<MovieRowProps> = ({
  title, subtitle, icon, movies, loading, accentColor = '#c084fc',
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = 600;
    scrollRef.current.scrollBy({ left: dir === 'right' ? amount : -amount, behavior: 'smooth' });
  };

  return (
    <section className="movie-row-section">
      <div className="movie-row-header">
        <div className="movie-row-title-group">
          <span className="movie-row-icon">{icon}</span>
          <div>
            <h2 className="movie-row-title" style={{ color: accentColor }}>{title}</h2>
            {subtitle && <p className="movie-row-subtitle">{subtitle}</p>}
          </div>
        </div>
        <div className="row-nav-btns">
          <button className="row-nav-btn" onClick={() => scroll('left')} aria-label="Scroll left">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button className="row-nav-btn" onClick={() => scroll('right')} aria-label="Scroll right">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="movie-row-track-wrapper">
        <div className="row-fade-left" />
        <div className="movie-row-track" ref={scrollRef}>
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <SkeletonRowCard key={i} />)
            : movies.map((m) => <RowCard key={m.id} movie={m} />)
          }
        </div>
        <div className="row-fade-right" />
      </div>
    </section>
  );
};

export default MovieRow;
