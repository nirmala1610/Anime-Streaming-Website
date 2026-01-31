import { useAnimeContext } from "../context/AnimeContext";
import AnimeCard from "../components/AnimeCard";
import "../css/Page.css"; // 👈 same shared styles as Home/Favorites

function SearchPage() {
  const { searchResults, searchQuery, loading } = useAnimeContext();

  return (
    <div className="page-container">
      <h2 className="page-title">Search Results</h2>
      {loading ? (
        <p>Loading...</p>
      ) : searchQuery && searchResults.length === 0 ? (
        <p>No results found for "{searchQuery}"</p>
      ) : (
        <div className="anime-grid">
          {searchResults.map((anime) => (
            <AnimeCard key={anime.mal_id} anime={anime} />
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchPage;
