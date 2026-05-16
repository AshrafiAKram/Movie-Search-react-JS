import React from "react";

export default function MovieModal({ movie, close }) {
  return (
    <div className="modal-bg">
      <div className="modal-box">

        <button onClick={close}>
          Close
        </button>

        <img
          src={movie.Poster}
          alt={movie.Title}
        />

        <h2>{movie.Title}</h2>

        <p>
          <b>Year:</b> {movie.Year}
        </p>

        <p>
          <b>Genre:</b> {movie.Genre}
        </p>

        <p>
          <b>Actors:</b> {movie.Actors}
        </p>

        <p>
          <b>Plot:</b> {movie.Plot}
        </p>

        <p>
          <b>IMDb Rating:</b> {movie.imdbRating}
        </p>

      </div>
    </div>
  );
}