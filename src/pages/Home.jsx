import MovieGrid from '../components/MovieGrid';

function Home({ movies }) {
  return (
    <main className="main-content">
      <div className="content-header">
        <h2>Movies</h2>
        <p>Discover and save your favorite films</p>
      </div>

      <MovieGrid movies={movies} />
    </main>
  );
}

export default Home;

