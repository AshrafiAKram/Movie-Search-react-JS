import React, { useState } from "react";
import { searchMovies, getMovieDetails } from "../api";
import MovieModal from "./MovieModal";

export default function SearchMovie() {
  const [text, setText] = useState("");
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  async function handleSearch() {
    const result = await searchMovies(text);
    setMovies(result); // MUST be array
  }

  async function openMovie(id) {
    const details = await getMovieDetails(id);
    setSelectedMovie(details);
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Movie Search App</h1>

      <input
        type="text"
        placeholder="Search movie..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSearch();
        }}
      />

      <button onClick={handleSearch}>
        Search
      </button>

      {/* MOVIE GRID */}
      <div className="movie-grid">
        {movies.length === 0 ? (
          <p style={{ color: "gray", marginTop: 20 }}>
            No movies found
          </p>
        ) : (
          movies.map((movie) => (
            <div
              key={movie.imdbID}
              className="movie-card"
              onClick={() => openMovie(movie.imdbID)}
            >
              <img src={movie.Poster} alt={movie.Title} />
              <h3>{movie.Title}</h3>
              <p>{movie.Year}</p>
            </div>
          ))
        )}
      </div>

      {/* MODAL */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          close={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}