import { useEffect, useState } from "react";
import { isFavorite, toggleFavorite } from "../utils/favorites";

function MovieCard({ movie }) {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "/placeholder-poster.jpg";
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    setFavorite(isFavorite(movie.id));
  }, [movie.id]);

  function handleFavoriteClick() {
    toggleFavorite(movie);
    setFavorite(isFavorite(movie.id));
  }

  return (
    <div className="movie-card">
      <img
        src={posterUrl}
        alt={movie.title}
        className="movie-poster"
      />
      <button onClick={handleFavoriteClick} className="favorite-button">
        {favorite ? "Remove Favorite" : "Add to Favorites"}
      </button>

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>Rating: {movie.vote_average}</p>
        <p>Release: {movie.release_date}</p>
      </div>
    </div>
  );
}

export default MovieCard;
