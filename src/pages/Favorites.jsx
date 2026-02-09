import { useEffect, useState } from "react";
import MovieGrid from "../components/MovieGrid";
import { getFavorites } from "../utils/favorites";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  return (
    <main className="main-content">
      <div className="content-header">
        <h2>Favorites</h2>
        <p>Your saved movies</p>
      </div>

      {favorites.length === 0 ? (
        <p style={{ padding: "1rem" }}>No favorites yet. Add some from Home.</p>
      ) : (
        <MovieGrid movies={favorites} />
      )}
    </main>
  );
}

export default Favorites;
