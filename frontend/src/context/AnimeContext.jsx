// src/context/AnimeContext.jsx
import { createContext, useState, useContext, useEffect } from "react";
import { searchAnime, filterAnime } from "../services/api";

export const AnimeContext = createContext();
export const useAnimeContext = () => useContext(AnimeContext);

export const AnimeProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  // ✅ Catalog state
  const [filters, setFilters] = useState({});
  const [catalogResults, setCatalogResults] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const storedFavs = localStorage.getItem("animeFavorites");
    if (storedFavs) setFavorites(JSON.parse(storedFavs));

    const storedWatch = localStorage.getItem("animeWatchlist");
    if (storedWatch) setWatchlist(JSON.parse(storedWatch));
  }, []);

  // Save favorites + watchlist
  useEffect(() => {
    localStorage.setItem("animeFavorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("animeWatchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  // Favorites
  const addToFavorites = (anime) =>
    setFavorites((prev) =>
      prev.some((a) => a.mal_id === anime.mal_id) ? prev : [...prev, anime]
    );
  const removeFromFavorites = (animeId) =>
    setFavorites((prev) => prev.filter((a) => a.mal_id !== animeId));
  const isFavorite = (animeId) =>
    favorites.some((a) => a.mal_id === animeId);

  // Watchlist
  const addToWatchlist = (anime) =>
    setWatchlist((prev) =>
      prev.some((a) => a.mal_id === anime.mal_id) ? prev : [...prev, anime]
    );
  const removeFromWatchlist = (animeId) =>
    setWatchlist((prev) => prev.filter((a) => a.mal_id !== animeId));
  const isInWatchlist = (animeId) =>
    watchlist.some((a) => a.mal_id === animeId);

  // 🔎 Search
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const delayDebounce = setTimeout(async () => {
      try {
        const results = await searchAnime(searchQuery);
        setSearchResults(results);
      } catch (err) {
        console.error("Search error:", err);
        setSearchResults([]);
      }
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  // 🗂️ Catalog filtering
  useEffect(() => {
    const fetchFiltered = async () => {
      if (Object.keys(filters).length === 0) {
        setCatalogResults([]);
        return;
      }
      try {
        const results = await filterAnime(filters);
        setCatalogResults(results);
      } catch (err) {
        console.error("Filter error:", err);
        setCatalogResults([]);
      }
    };
    fetchFiltered();
  }, [filters]);

  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,

    watchlist,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,

    searchQuery,
    setSearchQuery,
    searchResults,

    // ✅ Catalog
    filters,
    setFilters,
    catalogResults,
  };

  return (
    <AnimeContext.Provider value={value}>
      {children}
    </AnimeContext.Provider>
  );
};
