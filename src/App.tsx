import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import SearchBar from './components/SearchBar';
import MovieGrid from './components/MovieGrid';
import MovieRow from './components/MovieRow';
import RatingFilter, { RATING_BANDS } from './components/RatingFilter';
import type { RatingBand } from './components/RatingFilter';
import type { Movie } from './types/movie';
import {
  fetchPopularMovies,
  fetchTopRatedMovies,
  fetchNowPlayingMovies,
  fetchUpcomingMovies,
  searchMovies,
} from './services/tmdb';
import './App.css';

const App: React.FC = () => {
  // ── Search state ──────────────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [searchPage, setSearchPage] = useState(1);
  const [searchTotalPages, setSearchTotalPages] = useState(1);
  const [searchLoadingMore, setSearchLoadingMore] = useState(false);
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Top Rated state ───────────────────────────────────────────────
  const [topRatedAll, setTopRatedAll] = useState<Movie[]>([]);
  const [topRatedLoading, setTopRatedLoading] = useState(true);
  const [topRatedError, setTopRatedError] = useState<string | null>(null);
  const [topRatedPage, setTopRatedPage] = useState(1);
  const [topRatedTotalPages, setTopRatedTotalPages] = useState(1);
  const [topRatedLoadingMore, setTopRatedLoadingMore] = useState(false);
  const [ratingBand, setRatingBand] = useState<RatingBand>('all');

  // ── Now Playing state ─────────────────────────────────────────────
  const [nowPlaying, setNowPlaying] = useState<Movie[]>([]);
  const [nowPlayingLoading, setNowPlayingLoading] = useState(true);

  // ── Upcoming state ────────────────────────────────────────────────
  const [upcoming, setUpcoming] = useState<Movie[]>([]);
  const [upcomingLoading, setUpcomingLoading] = useState(true);

  const isSearching = Boolean(searchQuery.trim());

  // ── Initial data loads ────────────────────────────────────────────
  useEffect(() => {
    (async () => {
      try {
        const data = await fetchTopRatedMovies(1);
        setTopRatedAll(data.results);
        setTopRatedTotalPages(data.total_pages);
      } catch {
        setTopRatedError('Failed to load top rated movies.');
      } finally {
        setTopRatedLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const [np, up] = await Promise.all([
          fetchNowPlayingMovies(1),
          fetchUpcomingMovies(1),
        ]);
        setNowPlaying(np.results);
        setUpcoming(up.results);
      } finally {
        setNowPlayingLoading(false);
        setUpcomingLoading(false);
      }
    })();
  }, []);

  // ── Search ────────────────────────────────────────────────────────
  const runSearch = useCallback(async (query: string, pg: number, append = false) => {
    try {
      if (pg === 1) setSearchLoading(true);
      else setSearchLoadingMore(true);
      setSearchError(null);

      const data = query.trim()
        ? await searchMovies(query, pg)
        : await fetchPopularMovies(pg);

      setSearchResults((prev) => append ? [...prev, ...data.results] : data.results);
      setSearchTotalPages(data.total_pages);
    } catch {
      setSearchError('Something went wrong. Please try again.');
    } finally {
      setSearchLoading(false);
      setSearchLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    const q = searchQuery.trim();
    if (!q) {
      setActiveQuery('');
      setSearchResults([]);
      return;
    }
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      setActiveQuery(q);
      setSearchPage(1);
      runSearch(q, 1);
    }, 400);
    return () => { if (debounceTimer.current) clearTimeout(debounceTimer.current); };
  }, [searchQuery, runSearch]);

  const handleSearch = () => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    const q = searchQuery.trim();
    setActiveQuery(q);
    setSearchPage(1);
    runSearch(q, 1);
  };

  const handleSearchLoadMore = () => {
    const next = searchPage + 1;
    setSearchPage(next);
    runSearch(activeQuery, next, true);
  };

  // ── Top Rated load more ───────────────────────────────────────────
  const handleTopRatedLoadMore = async () => {
    const next = topRatedPage + 1;
    setTopRatedPage(next);
    setTopRatedLoadingMore(true);
    try {
      const data = await fetchTopRatedMovies(next);
      setTopRatedAll((prev) => [...prev, ...data.results]);
    } finally {
      setTopRatedLoadingMore(false);
    }
  };

  // ── Rating filter computation ─────────────────────────────────────
  const filteredTopRated = useMemo(() => {
    if (ratingBand === 'all') return topRatedAll;
    const band = RATING_BANDS.find((b) => b.value === ratingBand);
    if (!band) return topRatedAll;
    return topRatedAll.filter(
      (m) => m.vote_average >= band.min && m.vote_average <= band.max
    );
  }, [topRatedAll, ratingBand]);

  const ratingCounts = useMemo<Record<RatingBand, number>>(() => {
    const counts = {} as Record<RatingBand, number>;
    for (const band of RATING_BANDS) {
      counts[band.value] =
        band.value === 'all'
          ? topRatedAll.length
          : topRatedAll.filter((m) => m.vote_average >= band.min && m.vote_average <= band.max).length;
    }
    return counts;
  }, [topRatedAll]);

  return (
    <div className="app">
      <div className="bg-blob blob-1" />
      <div className="bg-blob blob-2" />
      <div className="bg-blob blob-3" />

      {/* ── Header ─────────────────────────────────────── */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">🎬</span>
            <span className="logo-text">Surbhi-Watchlist</span>
          </div>
          <p className="tagline">Discover your next favorite film</p>
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onSearch={handleSearch}
          />
        </div>
      </header>

      <main className="app-main">
        {/* ── Search Results ──────────────────────────── */}
        {isSearching ? (
          <section className="search-results-section">
            <div className="results-header">
              <h2 className="results-label">
                {activeQuery ? `Results for "${activeQuery}"` : 'Searching…'}
              </h2>
              {!searchLoading && searchResults.length > 0 && (
                <span className="results-count">{searchResults.length} movies</span>
              )}
            </div>
            <MovieGrid
              movies={searchResults}
              loading={searchLoading}
              error={searchError}
              searchQuery={activeQuery}
            />
            {!searchLoading && !searchError && searchPage < searchTotalPages && searchResults.length > 0 && (
              <div className="load-more-wrapper">
                <button
                  className="load-more-btn"
                  onClick={handleSearchLoadMore}
                  disabled={searchLoadingMore}
                >
                  {searchLoadingMore ? <span className="spinner" /> : 'Load More'}
                </button>
              </div>
            )}
          </section>
        ) : (
          <>
            {/* ── Now Playing ─────────────────────────── */}
            <MovieRow
              title="Recently Launched"
              subtitle="Currently in theatres"
              icon="🎭"
              movies={nowPlaying}
              loading={nowPlayingLoading}
              accentColor="#fb923c"
            />

            <div className="section-divider" />

            {/* ── Top Rated with Rating Filter ────────── */}
            <section className="top-rated-section">
              <div className="section-header-row">
                <div className="movie-row-title-group">
                  <span className="movie-row-icon">⭐</span>
                  <div>
                    <h2 className="movie-row-title" style={{ color: '#facc15' }}>Top Rated</h2>
                    <p className="movie-row-subtitle">Highest audience ratings</p>
                  </div>
                </div>
              </div>

              <RatingFilter
                active={ratingBand}
                onChange={setRatingBand}
                counts={ratingCounts}
              />

              <MovieGrid
                movies={filteredTopRated}
                loading={topRatedLoading}
                error={topRatedError}
              />

              {!topRatedLoading && !topRatedError && topRatedPage < topRatedTotalPages && (
                <div className="load-more-wrapper">
                  <button
                    className="load-more-btn"
                    onClick={handleTopRatedLoadMore}
                    disabled={topRatedLoadingMore}
                  >
                    {topRatedLoadingMore ? <span className="spinner" /> : 'Load More'}
                  </button>
                </div>
              )}
            </section>

            <div className="section-divider" />

            {/* ── Upcoming ────────────────────────────── */}
            <MovieRow
              title="Upcoming Movies"
              subtitle="Coming soon to theatres"
              icon="🚀"
              movies={upcoming}
              loading={upcomingLoading}
              accentColor="#38bdf8"
            />
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>Powered by <a href="https://www.themoviedb.org" target="_blank" rel="noreferrer">TMDB</a></p>
      </footer>
    </div>
  );
};

export default App;
