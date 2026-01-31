import React, { useState, useEffect } from "react";
import "../css/News.css";
import { getAnimeNews } from "../services/api";

export default function News() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    async function fetchNews() {
      try {
        const data = await getAnimeNews();
        setNews(data);
      } catch (err) {
        console.error("Error fetching news:", err);
      }
    }
    fetchNews();
  }, []);

  if (news.length === 0) {
    return <p className="loading">Loading news...</p>;
  }

  // First news = Big banner
  const mainNews = news[0];
  // Remaining news = Grid
  const otherNews = news.slice(1, 20);

  return (
    <div className="news-page">
      {/* 🔥 Big Banner */}
      <div
        className="big-banner"
        style={{
          backgroundImage: `url(${mainNews.images?.jpg?.image_url})`,
        }}
      >
        <div className="banner-overlay">
          <h2>{mainNews.title}</h2>
          <p>{mainNews.excerpt || "No description available."}</p>
          <a
            href={mainNews.url}
            target="_blank"
            rel="noreferrer"
            className="read-btn"
          >
            Read More →
          </a>
        </div>
      </div>

      {/* 🔥 Other News */}
      <div className="news-grid">
        {otherNews.map((item) => (
          <div key={item.mal_id} className="news-card">
            <img
              src={item.images?.jpg?.image_url}
              alt={item.title}
              loading="lazy"
            />
            <h3>{item.title}</h3>
            <p>{item.excerpt || "No description available."}</p>
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="read-small"
            >
              Read More →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
