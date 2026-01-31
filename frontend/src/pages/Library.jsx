// src/pages/Library.jsx
import { useState } from "react";
import { useAnimeContext } from "../context/AnimeContext";
import AnimeCard from "../components/AnimeCard";
import "../css/Page.css";

function Library() {
  const { favorites, watchlist } = useAnimeContext();
  const [activeTab, setActiveTab] = useState("favorites");

  const renderAnimeList = (list, emptyMessage) => {
    return list.length === 0 ? (
      <p>{emptyMessage}</p>
    ) : (
      <div className="anime-grid">
        {list.map((anime) => (
          <AnimeCard key={anime.mal_id} anime={anime} />
        ))}
      </div>
    );
  };

  return (
    <div className="page-container">
      <h2 className="page-title">My Library</h2>

      {/* Tabs */}
      <div className="tabs">
        <button
          className={`tab-btn ${activeTab === "favorites" ? "active" : ""}`}
          onClick={() => setActiveTab("favorites")}
        >
          Favorites
        </button>
        <button
          className={`tab-btn ${activeTab === "watchlist" ? "active" : ""}`}
          onClick={() => setActiveTab("watchlist")}
        >
          Watchlist
        </button>
      </div>

      {/* Content */}
      <div className="tab-content">
        {activeTab === "favorites" &&
          renderAnimeList(favorites, "No favorites yet...")}
        {activeTab === "watchlist" &&
          renderAnimeList(watchlist, "Your watchlist is empty...")}
      </div>
    </div>
  );
}

export default Library;
