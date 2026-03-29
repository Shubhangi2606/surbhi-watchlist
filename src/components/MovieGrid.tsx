import React from 'react';
import type { Movie } from '../types/movie';
import MovieCard from './MovieCard';
import EmptyState from './EmptyState';
import './MovieGrid.css';

interface MovieGridProps {
  movies: Movie[];
  loading: boolean;
  error: string | null;
  searchQuery?: string;
}

const SkeletonCard: React.FC = () => (
  <div className="skeleton-card">
    <div className="skeleton-poster shimmer" />
    <div className="skeleton-info">
      <div className="skeleton-line shimmer" style={{ width: '80%' }} />
      <div className="skeleton-line shimmer" style={{ width: '40%' }} />
    </div>
  </div>
);

const MovieGrid: React.FC<MovieGridProps> = ({ movies, loading, error, searchQuery }) => {
  if (error) {
    return (
      <div className="status-container">
        <span className="status-icon error-icon">⚠️</span>
        <p className="status-message">{error}</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="movie-grid">
        {Array.from({ length: 12 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (movies.length === 0) {
    return <EmptyState query={searchQuery} />;
  }

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default MovieGrid;
