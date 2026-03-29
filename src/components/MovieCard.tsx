import React, { useState } from 'react';
import type { Movie } from '../types/movie';
import { IMAGE_BASE_URL } from '../services/tmdb';
import NoPoster from './NoPoster';
import './MovieCard.css';

interface MovieCardProps {
  movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  const [imgError, setImgError] = useState(false);

  const hasPoster = Boolean(movie.poster_path) && !imgError;
  const year = movie.release_date ? movie.release_date.slice(0, 4) : 'N/A';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
  const ratingColor =
    movie.vote_average >= 7 ? '#a3e635' : movie.vote_average >= 5 ? '#facc15' : '#f87171';

  return (
    <div className="movie-card">
      <div className="movie-poster-wrapper">
        {hasPoster ? (
          <img
            src={`${IMAGE_BASE_URL}${movie.poster_path}`}
            alt={movie.title}
            className="movie-poster"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <NoPoster title={movie.title} size="normal" />
        )}
        <div className="movie-overlay">
          <p className="movie-overview">
            {movie.overview || 'No description available.'}
          </p>
        </div>
        <span className="movie-rating" style={{ color: ratingColor }}>
          ★ {rating}
        </span>
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <span className="movie-year">{year}</span>
      </div>
    </div>
  );
};

export default MovieCard;
