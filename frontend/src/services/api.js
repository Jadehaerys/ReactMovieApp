const API_KEY = "8144208125e386881490eb1535ccef9a";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export async function fetchMovies(query) {
    const url = query 
        ? `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
        : `${BASE_URL}/movie/popular?api_key=${API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    return data.results.map(movie => ({
        id: movie.id,
        title: movie.title,
        release_date: movie.release_date,
        url: movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image'
    }));
}