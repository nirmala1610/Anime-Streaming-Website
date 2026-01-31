// src/pages/Catalog.jsx
import { useAnimeContext } from "../context/AnimeContext";
import "../css/Catalog.css";
import { useEffect } from "react";
import { getTopAnime } from "../services/api"; // make sure this exists in api.js

export default function Catalog() {
  const { filters, setFilters, catalogResults, setCatalogResults } = useAnimeContext();

  const handleChange = (e) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Load some default anime (Top Anime) when page first loads
  useEffect(() => {
    const loadDefault = async () => {
      try {
        const data = await getTopAnime();
        setCatalogResults(data); // show top anime initially
      } catch (err) {
        console.error("Error loading top anime:", err);
      }
    };
    loadDefault();
  }, [setCatalogResults]);

  return (
    <div className="catalog-container">
      <h1>Anime Catalog</h1>

      {/* Filter options */}
      <div className="filters">
        <select name="genres" onChange={handleChange}>
          <option value="">Genre</option>
          <option value="1">Action</option>
          <option value="4">Comedy</option>
          <option value="8">Drama</option>
          <option value="14">Horror</option>
          <option value="36">Slice of Life</option>
        </select>

        {/* Change Year dropdown -> text input */}
        <input
          type="number"
          name="year"
          placeholder="Enter Year"
          onChange={handleChange}
          className="year-input"
        />

        <select name="status" onChange={handleChange}>
          <option value="">Airing Status</option>
          <option value="airing">Airing</option>
          <option value="complete">Completed</option>
          <option value="upcoming">Upcoming</option>
        </select>

        <select name="type" onChange={handleChange}>
          <option value="">Format</option>
          <option value="tv">TV</option>
          <option value="movie">Movie</option>
          <option value="ova">OVA</option>
          <option value="special">Special</option>
        </select>
      </div>

      {/* Results */}
      <div className="catalog-grid">
        {catalogResults.map((anime) => (
          <div key={anime.mal_id} className="catalog-card">
            <img src={anime.images.jpg.image_url} alt={anime.title} />
            <h3>{anime.title}</h3>
            <p>{anime.year || "N/A"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
