import type { MovieResponse } from '../types/movie';

const BASE_URL = 'https://api.themoviedb.org/3';
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
export const FALLBACK_IMAGE = 'https://via.placeholder.com/500x750?text=No+Image';

const API_READ_ACCESS_TOKEN =
  'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4NmE3M2VkZGE1NTI3YjMxNDRjZjVkYThkOGExYjc0ZCIsIm5iZiI6MTc3NDc4MDg3Ny42MTY5OTk5LCJzdWIiOiI2OWM5MDFjZGI2OTcxMjc4ZjNhNTljOTQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.CyjSurrX7doz10APqBDJTIS7c19nhOtEJhhbuDg49Gg';

const headers = {
  Authorization: `Bearer ${API_READ_ACCESS_TOKEN}`,
  'Content-Type': 'application/json',
};

export async function fetchPopularMovies(page = 1): Promise<MovieResponse> {
  const res = await fetch(`${BASE_URL}/movie/popular?language=en-US&page=${page}`, { headers });
  if (!res.ok) throw new Error('Failed to fetch popular movies');
  return res.json();
}

export async function fetchTopRatedMovies(page = 1): Promise<MovieResponse> {
  const res = await fetch(`${BASE_URL}/movie/top_rated?language=en-US&page=${page}`, { headers });
  if (!res.ok) throw new Error('Failed to fetch top rated movies');
  return res.json();
}

export async function fetchNowPlayingMovies(page = 1): Promise<MovieResponse> {
  const res = await fetch(`${BASE_URL}/movie/now_playing?language=en-US&page=${page}`, { headers });
  if (!res.ok) throw new Error('Failed to fetch now playing movies');
  return res.json();
}

export async function fetchUpcomingMovies(page = 1): Promise<MovieResponse> {
  const res = await fetch(`${BASE_URL}/movie/upcoming?language=en-US&page=${page}`, { headers });
  if (!res.ok) throw new Error('Failed to fetch upcoming movies');
  return res.json();
}

export async function searchMovies(query: string, page = 1): Promise<MovieResponse> {
  const encoded = encodeURIComponent(query);
  const res = await fetch(
    `${BASE_URL}/search/movie?query=${encoded}&language=en-US&page=${page}`,
    { headers }
  );
  if (!res.ok) throw new Error('Failed to search movies');
  return res.json();
}
