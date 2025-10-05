import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import { fetchMovies } from "../services/api";
import "../css/Home.css";
function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
  const data = await fetchMovies();
  setMovies(data);
      } catch (error) {
        console.error("Error fetching movies:", error);
        setError("Failed to load movies. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = await fetchMovies(searchQuery);
      setMovies(data);
      setError(null);
    } catch (error) {
      console.error("Error searching movies:", error);
      setError("Failed to search movies. Please try again later.");
    } finally {
      setLoading(false);
    }
    
  };

  return (
    <div className="home">
      <h1 style={{ color: '#fff', textAlign: 'center', margin: '2rem 0 1rem 0' }}>Welcome to AynMovies</h1>
      {loading && <p style={{ color: '#fff', textAlign: 'center' }}>Loading movies...</p>}
      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

      {loading ? (<p style={{ color: '#fff', textAlign: 'center' }}>Loading movies...</p>) : <div className="movies-grid">
        {movies.length === 0 && !loading && !error && (
          <p style={{ color: '#fff', textAlign: 'center', width: '100%' }}>No movies found.</p>
        )}
        {movies.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div> }

      
    </div>
  );
}

export default Home;
