import { useEffect, useState } from "react";
import { getTopAnime, getSeasonNow, getPopularAnime } from "../services/api";
import AnimeCard from "../components/AnimeCard";
import "../css/Home.css";

function Home() {
  const [special, setSpecial] = useState([]);
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const top = await getTopAnime(10);
        setSpecial(top);

        const season = await getSeasonNow(10);
        setTrending(season);

        const pop = await getPopularAnime(12);
        setPopular(pop);
      } catch (err) {
        console.error("Error fetching anime:", err.message);
        setError("⚠️ API limit reached. Please wait and refresh.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div className="home">
      {/* 🎬 Hero Section */}
      <div className="hero">
        <video className="hero-video" autoPlay loop muted>
          <source src="/assets/OnePiece-Banner.mp4" type="video/mp4" />
        </video>
        <div className="hero-content">
          <h1>One Piece</h1>
          <p>
            Monkey D. Luffy sets sail to become King of the Pirates, chasing the legendary treasure — the One Piece. 
            Along the way, he builds a crew and faces powerful foes across the Grand Line.
          </p>
          <button className="watchlist-btn">+ Add to Watchlist</button>
        </div>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      {/* 🎥 Sections */}
      <div className="anime-row">
        <h2>Special For You</h2>
        <div className="anime-row-cards">
          {special.map((anime) => (
            <AnimeCard key={anime.mal_id} anime={anime} />
          ))}
        </div>
      </div>

      <div className="anime-row">
        <h2>Trending Now</h2>
        <div className="anime-row-cards">
          {trending.map((anime) => (
            <AnimeCard key={anime.mal_id} anime={anime} />
          ))}
        </div>
      </div>

      <div className="anime-row">
        <h2>Most Popular</h2>
        <div className="anime-row-cards">
          {popular.map((anime) => (
            <AnimeCard key={anime.mal_id} anime={anime} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
