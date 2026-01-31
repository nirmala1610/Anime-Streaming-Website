import { useState } from "react";
import { Star, Plus } from "lucide-react";
import { useAnimeContext } from "../context/AnimeContext";
import "../css/AnimeCard.css";

function AnimeCard({ anime }) {
  const [hovered, setHovered] = useState(false);

  const {
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
  } = useAnimeContext();

  const handleFavorite = () => {
    isFavorite(anime.mal_id)
      ? removeFromFavorites(anime.mal_id)
      : addToFavorites(anime);
  };

  const handleWatchlist = () => {
    isInWatchlist(anime.mal_id)
      ? removeFromWatchlist(anime.mal_id)
      : addToWatchlist(anime);
  };

  return (
    <div
      className="anime-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Poster */}
      <img src={anime.images?.jpg?.image_url} alt={anime.title} />

      {/* Overlay */}
      <div className={`anime-overlay ${hovered ? "show" : ""}`}>
        <h4>{anime.title}</h4>
        <p>
          {anime.year || "N/A"} • {anime.genres?.[0]?.name || "Genre"}
        </p>

        <div className="anime-actions">
          {/* ⭐ Favorites Button */}
          <button
            className={`icon-btn star-btn ${
              isFavorite(anime.mal_id) ? "active" : ""
            }`}
            onClick={handleFavorite}
          >
            <Star />
          </button>

          {/* ➕ Watchlist Button */}
          <button
            className={`icon-btn plus-btn ${
              isInWatchlist(anime.mal_id) ? "active" : ""
            }`}
            onClick={handleWatchlist}
          >
            <Plus />
          </button>
        </div>
      </div>
    </div>
  );
}

export default AnimeCard;
