import React, { useState } from "react";
import "../index.css";
import "../styles/MovieList.css";
import MovieCard from "../components/MovieCard";
import filterIcon from "../assets/filter.png";

function MovieList() {
  const genres = ["Sci-Fi", "Action", "Thriller", "Drama", "Adventure"];
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState(""); // kereső állapot

  const allMovies = [
    {
      id: 1,
      title: "Inception",
      year: "2010",
      director: "Christopher Nolan",
      description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
      poster: "https://i.ebayimg.com/images/g/rJUAAOSw~e5ZW6ol/s-l1600.webp",
      genres: ["Sci-Fi", "Action", "Thriller"]
    },
    {
      id: 2,
      title: "The Matrix",
      year: "1999",
      director: "The Wachowskis",
      description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
      poster: "https://m.media-amazon.com/images/I/51EG732BV3L._AC_.jpg",
      genres: ["Sci-Fi", "Action"]
    },
    {
      id: 3,
      title: "Interstellar",
      year: "2014",
      director: "Christopher Nolan",
      description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      poster: "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      genres: ["Sci-Fi", "Adventure", "Drama"]
    }
  ];

  const handleGenreToggle = (genre) => {
    setSelectedGenres((prev) =>
      prev.includes(genre)
        ? prev.filter((g) => g !== genre)
        : [...prev, genre]
    );
  };

  const query = searchQuery.trim().toLowerCase();
  const filteredMovies = allMovies.filter((movie) => {
    const matchesGenres =
      selectedGenres.length === 0 ||
      movie.genres.some((genre) => selectedGenres.includes(genre));

    const matchesSearch =
      !query ||
      movie.title.toLowerCase().includes(query) ||
      (movie.director && movie.director.toLowerCase().includes(query));

    return matchesGenres && matchesSearch;
  });

  return (
    <div className="movie-list-container">
      <div className="header-row">
        <h2>Filmek ({filteredMovies.length})</h2>

        {/* Keresőmező a szűrő mellett */}
        <div className="search-wrapper">
          <input
            type="text"
            className="movie-search"
            placeholder="Filmek keresése..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Film keresése"
          />
        </div>

        <button 
          className="filter-toggle-btn"
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          aria-label="Szűrő megjelenítése"
        >
          <img src={filterIcon} alt="Szűrő" className="filter-icon" />
          <span>Szűrő</span>
          {selectedGenres.length > 0 && (
            <span className="filter-badge">{selectedGenres.length}</span>
          )}
        </button>
      </div>
      
      {isFilterOpen && (
        <div className="genre-filters">
          {genres.map((genre) => (
            <label key={genre} className="genre-checkbox">
              <input
                type="checkbox"
                checked={selectedGenres.includes(genre)}
                onChange={() => handleGenreToggle(genre)}
              />
              <span>{genre}</span>
            </label>
          ))}
        </div>
      )}

      <div className="movie-list">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              id={movie.id}
              title={movie.title}
              year={movie.year}
              director={movie.director}
              description={movie.description}
              poster={movie.poster}
            />
          ))
        ) : (
          <p className="no-movies">Nincs film a kiválasztott műfajokkal vagy keresési találat.</p>
        )}
      </div>
    </div>
  );
}

export default MovieList;